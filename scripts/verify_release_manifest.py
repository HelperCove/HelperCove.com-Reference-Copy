#!/usr/bin/env python3
"""T22: verify a signed release manifest (release-manifest.json + release-manifest.sig).

Full check of a deploy folder (hosted pages, dist downloads, models, sw.js, _headers, icons):
  python -I scripts/verify_release_manifest.py DEPLOY_DIR --pubkey manifests/release-signing.pub
Downloads only (the Download Copy repo; its dist/ against a manifest published next to it):
  python -I scripts/verify_release_manifest.py --dist-repo ../HelperCove.com-Download-Copy --manifest release/release-manifest.json

Exit 0 = every check passed. Exit 1 = at least one problem (all are printed).
Trust rules:
  - alg "ed25519": the signature must verify AND the key must be the one you pin with --pubkey (file or 64-hex text).
    Without --pubkey the run fails, unless --trust-embedded-key is given (then it only proves the file was not changed after signing).
  - alg "none" (hash-only): fails unless --allow-unsigned is given. Hash-only does not prove who published.
"""
import argparse
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def _load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


rm = _load("release_manifest")


def read_pubkey(arg):
    if os.path.isfile(arg):
        arg = open(arg, "r", encoding="ascii").read()
    arg = arg.strip().lower()
    try:
        key = bytes.fromhex(arg)
    except ValueError:
        return None
    return key if len(key) == 32 else None


def check_signature(manifest_bytes, sig, pubkey_arg, allow_unsigned, trust_embedded):
    bad = []
    if hashes_differ := (sig.get("manifest_sha256") != rm.sha256_bytes(manifest_bytes)):
        bad.append("release-manifest.json does not match the SHA-256 in release-manifest.sig (manifest changed after it was written)")
    alg = sig.get("alg")
    if alg == "none":
        if not allow_unsigned:
            bad.append("manifest is UNSIGNED (hash-only mode); this check needs a signed release (or pass --allow-unsigned)")
        else:
            print("[WARN] unsigned (hash-only) manifest accepted: this proves files match the manifest, NOT who published it")
        return bad
    if alg != "ed25519":
        return bad + [f"unknown signature algorithm {alg!r}"]
    try:
        embedded, signature = bytes.fromhex(sig.get("public_key", "")), bytes.fromhex(sig.get("signature", ""))
    except ValueError:
        return bad + ["signature or public key is not hex"]
    if pubkey_arg:
        pinned = read_pubkey(pubkey_arg)
        if pinned is None:
            return bad + ["--pubkey is not a 64-hex Ed25519 public key (or a file holding one)"]
        if pinned != embedded:
            bad.append("manifest was signed by a different key than the pinned --pubkey")
    elif not trust_embedded:
        bad.append("no --pubkey given: refusing to trust the key inside the signature file (use --pubkey, or --trust-embedded-key to only check integrity)")
    elif not hashes_differ:
        print("[WARN] --trust-embedded-key: signature checked against the key in the file itself, NOT a pinned publisher key")
    if not rm.verify(embedded, manifest_bytes, signature):
        bad.append("Ed25519 signature does NOT verify for release-manifest.json")
    return bad


def stamp_problem(bas, path, entry):
    """A sealed download must carry its stamp, the stamp must match the body and tools.json's sha256_dist."""
    txt = open(path, "r", encoding="utf-8").read()
    stamp, pending = bas.unstamp(txt)
    if stamp is None:
        return f"{entry['path']}: download has no stamp"
    if rm.sha256_bytes(pending.encode("utf-8")) != stamp:
        return f"{entry['path']}: stamp does not match the file body"
    want = entry.get("stamp_sha256_dist")
    if want is not None and stamp != want:
        return f"{entry['path']}: stamp {stamp[:12]} differs from tools.json {str(want)[:12]}"
    return None


def verify_files(root, entries, prefix_filter=None, strip=""):
    bad = []
    bas = None
    for e in entries:
        rel = e["path"]
        if prefix_filter and not rel.startswith(prefix_filter):
            continue
        p = os.path.join(root, rel[len(strip):] if strip and rel.startswith(strip) else rel)
        if not os.path.isfile(p):
            bad.append(f"missing file: {rel}")
            continue
        if os.path.getsize(p) != e["size"]:
            bad.append(f"{rel}: size {os.path.getsize(p)} differs from manifest {e['size']}")
        elif rm.sha256_file(p) != e["sha256"]:
            bad.append(f"{rel}: SHA-256 differs from manifest (file changed after release)")
        elif e.get("role") == "download" and e.get("stamp_sha256_dist"):  # tools only; site pages are covered by the hash
            bas = bas or _load("build_and_stamp")
            msg = stamp_problem(bas, p, e)
            if msg:
                bad.append(msg)
    return bad


def verify_deploy(out, pubkey, allow_unsigned, trust_embedded):
    bad = []
    mp, sp = os.path.join(out, rm.MANIFEST_NAME), os.path.join(out, rm.SIG_NAME)
    if not os.path.isfile(mp) or not os.path.isfile(sp):
        return [f"{rm.MANIFEST_NAME} or {rm.SIG_NAME} is missing in {out}"]
    data = open(mp, "rb").read()
    try:
        man, sig = json.loads(data.decode("utf-8")), json.load(open(sp, encoding="utf-8"))
    except ValueError as exc:
        return [f"manifest or signature is not valid JSON: {exc}"]
    bad += check_signature(data, sig, pubkey, allow_unsigned, trust_embedded)
    entries = man.get("files", [])
    bad += verify_files(out, entries)
    listed = {e["path"] for e in entries}
    for e in man.get("not_deployed", []):
        if e["path"] in listed or os.path.exists(os.path.join(out, e["path"])):
            bad.append(f"{e['path']}: listed as not deployed but present in the deploy folder")
    for rel in rm.list_files(out):
        if rel not in listed:
            bad.append(f"extra file not in the manifest: {rel}")
    rj = os.path.join(out, "release.json")
    if os.path.isfile(rj):
        rid = json.load(open(rj, encoding="utf-8")).get("release_id")
        if rid != man.get("release_id"):
            bad.append(f"release.json release_id {rid!r} differs from manifest {man.get('release_id')!r}")
    if man.get("release_id") and man.get("release_id") == rm.release_id_for(entries):
        pass  # id is derived from the file list; a hand-picked id (--release-id) is allowed
    return bad


def verify_downloads(dist_repo, manifest_path, pubkey, allow_unsigned, trust_embedded):
    sp = os.path.join(os.path.dirname(manifest_path), rm.SIG_NAME)
    if not os.path.isfile(manifest_path) or not os.path.isfile(sp):
        return [f"{manifest_path} or {sp} is missing"]
    data = open(manifest_path, "rb").read()
    man, sig = json.loads(data.decode("utf-8")), json.load(open(sp, encoding="utf-8"))
    bad = check_signature(data, sig, pubkey, allow_unsigned, trust_embedded)
    entries = [e for e in man.get("files", []) + man.get("not_deployed", []) if e["path"].startswith("dist/")]
    bad += verify_files(dist_repo, entries)
    dist_dir = os.path.join(dist_repo, "dist")
    listed = {e["path"] for e in entries}
    for d, _, files in os.walk(dist_dir):
        for fn in files:
            rel = "dist/" + os.path.relpath(os.path.join(d, fn), dist_dir).replace("\\", "/")
            if rel not in listed:
                bad.append(f"extra file not in the release manifest: {rel}")
    return bad


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("deploy_dir", nargs="?", help="deploy output folder (full check)")
    ap.add_argument("--dist-repo", help="Download Copy repo: check only its dist/ against --manifest")
    ap.add_argument("--manifest", help="release-manifest.json to use with --dist-repo (release-manifest.sig must sit next to it)")
    ap.add_argument("--pubkey", help="pinned publisher public key: 64 hex characters, or a file holding them")
    ap.add_argument("--allow-unsigned", action="store_true", help="accept a hash-only manifest (no proof of publisher)")
    ap.add_argument("--trust-embedded-key", action="store_true", help="accept the key stored in the .sig file (integrity only)")
    a = ap.parse_args()
    if a.dist_repo:
        if not a.manifest:
            ap.error("--dist-repo needs --manifest")
        bad = verify_downloads(a.dist_repo, a.manifest, a.pubkey, a.allow_unsigned, a.trust_embedded_key)
    elif a.deploy_dir:
        bad = verify_deploy(a.deploy_dir, a.pubkey, a.allow_unsigned, a.trust_embedded_key)
    else:
        ap.error("give a deploy folder, or --dist-repo with --manifest")
    for line in bad:
        print("[FAIL] " + line)
    if bad:
        print(f"[FAIL] release manifest: {len(bad)} problem(s)")
        return 1
    print("[OK] release manifest: signature and every listed file match")
    return 0


if __name__ == "__main__":
    sys.exit(main())
