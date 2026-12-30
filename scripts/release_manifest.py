#!/usr/bin/env python3
"""T22 signed release manifest: library plus a small CLI.

One release-manifest.json per deploy folder lists EVERY published file with SHA-256 and size. Hosted pages carry the
hash of the hosted bytes (PWA hooks, hosted CSP); the sealed download in dist/ carries its own hash and its stamp
(tools.json sha256_dist). The two are never mixed up (HC-009).

Signature model (no pip packages, so Ed25519 is implemented here from RFC 8032; pure Python, fine for one small file):
  - keygen   : python -I scripts/release_manifest.py keygen --out PATH   writes a 32-byte seed as hex. Keep PATH OUTSIDE the repo.
               The public key is printed; commit only the public key (manifests/release-signing.pub) after the owner picks the key.
  - signing  : build_deploy.py --sign-key PATH (or env HC_RELEASE_SIGNING_KEY=PATH) writes release-manifest.sig with alg ed25519.
  - hash-only: with no key the .sig file says alg "none" and holds only the manifest SHA-256. That catches accidental damage and
               tampering with a file, but NOT a rewritten manifest, and it does not prove who published. build_deploy.py logs a warning.
The private key is never read from, or written to, this repo.
"""
import hashlib
import json
import os
import sys

MANIFEST_NAME = "release-manifest.json"
SIG_NAME = "release-manifest.sig"
FORMAT = 1

# ---------------------------------------------------------------------------------------------------------------------
# Ed25519 (RFC 8032 reference algorithm)
# ---------------------------------------------------------------------------------------------------------------------
_P = 2 ** 255 - 19
_Q = 2 ** 252 + 27742317777372353535851937790883648493


def _sha512(s):
    return hashlib.sha512(s).digest()


def _inv(x):
    return pow(x, _P - 2, _P)


_D = -121665 * _inv(121666) % _P
_SQRT_M1 = pow(2, (_P - 1) // 4, _P)


def _recover_x(y, sign):
    if y >= _P:
        return None
    x2 = (y * y - 1) * _inv(_D * y * y + 1)
    if x2 == 0:
        return None if sign else 0
    x = pow(x2, (_P + 3) // 8, _P)
    if (x * x - x2) % _P != 0:
        x = x * _SQRT_M1 % _P
    if (x * x - x2) % _P != 0:
        return None
    if (x & 1) != sign:
        x = _P - x
    return x


_GY = 4 * _inv(5) % _P
_GX = _recover_x(_GY, 0)
_G = (_GX, _GY, 1, _GX * _GY % _P)


def _add(P, Q):
    A, B = (P[1] - P[0]) * (Q[1] - Q[0]) % _P, (P[1] + P[0]) * (Q[1] + Q[0]) % _P
    C, D = 2 * P[3] * Q[3] * _D % _P, 2 * P[2] * Q[2] % _P
    E, F, G, H = B - A, D - C, D + C, B + A
    return (E * F % _P, G * H % _P, F * G % _P, E * H % _P)


def _mul(s, P):
    Q = (0, 1, 1, 0)
    while s > 0:
        if s & 1:
            Q = _add(Q, P)
        P = _add(P, P)
        s >>= 1
    return Q


def _eq(P, Q):
    return (P[0] * Q[2] - Q[0] * P[2]) % _P == 0 and (P[1] * Q[2] - Q[1] * P[2]) % _P == 0


def _compress(P):
    zinv = _inv(P[2])
    x, y = P[0] * zinv % _P, P[1] * zinv % _P
    return int.to_bytes(y | ((x & 1) << 255), 32, "little")


def _decompress(s):
    if len(s) != 32:
        return None
    y = int.from_bytes(s, "little")
    sign = y >> 255
    y &= (1 << 255) - 1
    x = _recover_x(y, sign)
    return None if x is None else (x, y, 1, x * y % _P)


def _expand(seed):
    h = _sha512(seed)
    a = int.from_bytes(h[:32], "little")
    a &= (1 << 254) - 8
    a |= 1 << 254
    return a, h[32:]


def public_key(seed):
    return _compress(_mul(_expand(seed)[0], _G))


def sign(seed, msg):
    a, prefix = _expand(seed)
    A = _compress(_mul(a, _G))
    r = int.from_bytes(_sha512(prefix + msg), "little") % _Q
    Rs = _compress(_mul(r, _G))
    h = int.from_bytes(_sha512(Rs + A + msg), "little") % _Q
    return Rs + int.to_bytes((r + h * a) % _Q, 32, "little")


def verify(pub, msg, sig):
    if len(pub) != 32 or len(sig) != 64:
        return False
    A, R = _decompress(pub), _decompress(sig[:32])
    if A is None or R is None:
        return False
    s = int.from_bytes(sig[32:], "little")
    if s >= _Q:
        return False
    h = int.from_bytes(_sha512(sig[:32] + pub + msg), "little") % _Q
    return _eq(_mul(s, _G), _add(R, _mul(h, A)))


def read_seed(path):
    with open(path, "r", encoding="ascii") as fh:
        txt = fh.read().strip()
    seed = bytes.fromhex(txt)
    if len(seed) != 32:
        raise ValueError("signing key file must hold 64 hex characters (a 32-byte Ed25519 seed)")
    return seed


def inside_repo(path):
    root = os.path.realpath(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    rp = os.path.realpath(path)
    return rp == root or rp.startswith(root + os.sep)


# ---------------------------------------------------------------------------------------------------------------------
# Manifest
# ---------------------------------------------------------------------------------------------------------------------
def sha256_bytes(b):
    return hashlib.sha256(b).hexdigest()


def sha256_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def role_of(rel, tools):
    """(role, slug) of a published file from its relative path."""
    if rel.startswith("dist/models/") or rel.startswith("models/"):
        return "model", None
    if rel.startswith("dist/") and rel.endswith(".html"):
        return "download", rel[5:-5]
    if rel.endswith(".html") and "/" not in rel:
        return ("hosted-page" if rel != "404.html" else "error-page"), rel[:-5]
    if rel == "sw.js":
        return "service-worker", None
    if rel in ("_headers", "_redirects"):
        return "headers", None
    if rel.endswith(".png"):
        return "icon", None
    if rel == "manifest.json":
        return "pwa-manifest", None
    return "other", None


def list_files(out):
    found = []
    for d, _, files in os.walk(out):
        for fn in files:
            rel = os.path.relpath(os.path.join(d, fn), out).replace("\\", "/")
            if rel not in (MANIFEST_NAME, SIG_NAME):
                found.append(rel)
    return sorted(found)


def release_id_for(entries):
    """Deterministic release ID: first 12 hex of the SHA-256 over the sorted 'path sha256' lines of every file except release.json."""
    lines = "".join(f"{e['path']} {e['sha256']}\n" for e in entries if e["path"] != "release.json")
    return "rel-" + sha256_bytes(lines.encode("utf-8"))[:12]


def build_manifest(out, tools, release_id=None, mode=None, not_deployed=None):
    """Hash every file under `out` (except the manifest and its signature). tools = {slug: tools.json entry}."""
    entries = []
    for rel in list_files(out):
        role, slug = role_of(rel, tools)
        e = {"path": rel, "role": role, "sha256": sha256_file(os.path.join(out, rel)), "size": os.path.getsize(os.path.join(out, rel))}
        t = tools.get(slug) if slug else None
        if slug and role in ("hosted-page", "download"):
            e["slug"] = slug
        if t is not None:
            e["tool_status"] = t.get("status")
            e["csp_profile"] = t.get("csp_profile")
            if role == "download":
                e["stamp_sha256_dist"] = t.get("sha256_dist")  # the sealed-download stamp from tools.json
        entries.append(e)
    rid = release_id or release_id_for(entries)
    return {"format": FORMAT, "release_id": rid, "mode": mode, "tools": len(tools),
            "note": "hosted-page sha256 is the hash of the hosted bytes; download sha256 is the hash of the sealed file as published, stamp_sha256_dist is its stamp from tools.json",
            "not_deployed": sorted(not_deployed or [], key=lambda e: e["path"]),
            "files": entries}


def canonical(manifest):
    return (json.dumps(manifest, indent=2, sort_keys=True) + "\n").encode("utf-8")


def write_release_manifest(out, tools, key_path=None, release_id=None, mode=None, not_deployed=None, log=print):
    """not_deployed: [{"path","sha256","size","reason"}] for sealed files that are part of the release but not in `out`
    (a model file over the 25 MiB Pages limit is served from R2). They are checked against the Download Copy, not the deploy folder.
    Write release-manifest.json and release-manifest.sig into `out`. Returns the manifest dict."""
    man = build_manifest(out, tools, release_id, mode, not_deployed)
    data = canonical(man)
    with open(os.path.join(out, MANIFEST_NAME), "wb") as fh:
        fh.write(data)
    sig = {"format": FORMAT, "manifest": MANIFEST_NAME, "manifest_sha256": sha256_bytes(data)}
    key_path = key_path or os.environ.get("HC_RELEASE_SIGNING_KEY")
    if key_path:
        if inside_repo(key_path):
            raise SystemExit(f"[FAIL] signing key {key_path} is inside the repo. Keep the private key outside the repo.")
        seed = read_seed(key_path)
        sig.update({"alg": "ed25519", "public_key": public_key(seed).hex(), "signature": sign(seed, data).hex()})
        log(f"[SIGN] release {man['release_id']} signed with Ed25519 key {sig['public_key'][:16]}...")
    else:
        sig.update({"alg": "none"})
        log("[WARN] release manifest is UNSIGNED (hash-only mode): it detects damaged or changed files, "
            "but it does not prove who published the release. Set --sign-key or HC_RELEASE_SIGNING_KEY for a signed release.")
    with open(os.path.join(out, SIG_NAME), "w", encoding="utf-8", newline="\n") as fh:
        json.dump(sig, fh, indent=2, sort_keys=True)
        fh.write("\n")
    return man


def main(argv):
    if len(argv) >= 2 and argv[0] == "keygen" and argv[1] == "--out" and len(argv) == 3:
        if inside_repo(argv[2]):
            raise SystemExit("[FAIL] refusing to write a private key inside the repo")
        if os.path.exists(argv[2]):
            raise SystemExit("[FAIL] key file already exists: " + argv[2])
        seed = os.urandom(32)
        with open(argv[2], "w", encoding="ascii", newline="\n") as fh:
            fh.write(seed.hex() + "\n")
        print("[OK] private key written to", argv[2], "(keep it secret and outside the repo)")
        print("public key:", public_key(seed).hex())
        return 0
    print("usage: python -I scripts/release_manifest.py keygen --out PATH_OUTSIDE_REPO")
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
