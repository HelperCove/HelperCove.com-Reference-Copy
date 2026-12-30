#!/usr/bin/env python3
"""T22 + T28 tests: signed release manifest and the local rollback rehearsal. No network.

Run: python -I scripts/test_release_manifest.py
Uses a tiny fake Download Copy in a temp folder (like test_build_deploy_gate.py); never touches the real repos or any real key.
"""
import importlib.util
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


gate = load("test_build_deploy_gate")
rm = load("release_manifest")
VERIFY = os.path.join(HERE, "verify_release_manifest.py")


def run_verify(*args):
    r = subprocess.run([sys.executable, "-I", VERIFY, *args], capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


class Rel(unittest.TestCase):
    setUp = gate.Gate.setUp
    write = gate.Gate.write
    add_tool = gate.Gate.add_tool

    def tearDown(self):
        self.tmp.cleanup()

    def key(self, name="release.key"):
        p = os.path.join(self.tmp.name, name)  # outside the repo (system temp)
        rm.main(["keygen", "--out", p]) if not os.path.exists(p) else None
        return p

    def pub(self, keyfile):
        return rm.public_key(rm.read_seed(keyfile)).hex()

    def build(self, *flags):
        r = gate.run(self.repo, self.out, self.reports, *flags)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        return r

    # --- crypto ---------------------------------------------------------------------------------------------------
    def test_ed25519_rfc8032_vector_1(self):
        seed = bytes.fromhex("9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60")
        self.assertEqual(rm.public_key(seed).hex(), "d75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a")
        sig = rm.sign(seed, b"")
        self.assertEqual(sig.hex(), "e5564300c360ac729086e2cc806e828a84877f1eb8e5d974d873e065224901555fb8821590a33bacc61e39701cf9b46bd25bf5f0595bbe24655141438e7a100b")
        self.assertTrue(rm.verify(rm.public_key(seed), b"", sig))
        self.assertFalse(rm.verify(rm.public_key(seed), b"x", sig))

    # --- valid release --------------------------------------------------------------------------------------------
    def test_valid_signed_release_passes_and_lists_everything(self):
        k = self.key()
        self.build("--sign-key", k)
        code, out = run_verify(self.out, "--pubkey", self.pub(k))
        print("\n[valid signed]", out.strip())
        self.assertEqual(code, 0, out)
        man = json.load(open(os.path.join(self.out, "release-manifest.json"), encoding="utf-8"))
        paths = {e["path"] for e in man["files"]}
        for need in ("sw.js", "_headers", "_redirects", "icon-192.png", "manifest.json", "release.json", "signed-one.html", "dist/signed-one.html", "about.html"):
            self.assertIn(need, paths)
        by = {e["path"]: e for e in man["files"]}
        self.assertEqual(by["signed-one.html"]["role"], "hosted-page")
        self.assertEqual(by["dist/signed-one.html"]["role"], "download")
        self.assertNotEqual(by["signed-one.html"]["sha256"], by["dist/signed-one.html"]["sha256"], "hosted bytes and sealed download are hashed separately")
        self.assertEqual(by["signed-one.html"]["tool_status"], "PASSING")
        rel = json.load(open(os.path.join(self.out, "release.json"), encoding="utf-8"))
        self.assertEqual(rel["release_id"], man["release_id"])

    # --- tampering ------------------------------------------------------------------------------------------------
    def test_tampered_hosted_page_fails(self):
        k = self.key()
        self.build("--sign-key", k)
        with open(os.path.join(self.out, "signed-one.html"), "a", encoding="utf-8") as fh:
            fh.write("<!-- injected -->")
        code, out = run_verify(self.out, "--pubkey", self.pub(k))
        print("\n[tampered hosted page]", out.strip())
        self.assertEqual(code, 1)
        self.assertIn("signed-one.html: size", out)

    def test_tampered_dist_file_same_size_fails(self):
        k = self.key()
        self.build("--sign-key", k)
        p = os.path.join(self.out, "dist", "signed-one.html")
        data = open(p, "rb").read()
        open(p, "wb").write(data.replace(b"signed-one", b"signed-two", 1))  # same length, different bytes
        code, out = run_verify(self.out, "--pubkey", self.pub(k))
        print("\n[tampered dist file]", out.strip())
        self.assertEqual(code, 1)
        self.assertIn("dist/signed-one.html: SHA-256 differs", out)

    def test_extra_and_missing_files_fail(self):
        k = self.key()
        self.build("--sign-key", k)
        open(os.path.join(self.out, "evil.js"), "w").write("x")
        os.remove(os.path.join(self.out, "icon-512.png"))
        code, out = run_verify(self.out, "--pubkey", self.pub(k))
        print("\n[extra and missing]", out.strip())
        self.assertEqual(code, 1)
        self.assertIn("extra file not in the manifest: evil.js", out)
        self.assertIn("missing file: icon-512.png", out)

    def test_rewritten_manifest_without_the_key_fails(self):
        k = self.key()
        self.build("--sign-key", k)
        hp = os.path.join(self.out, "signed-one.html")
        open(hp, "a", encoding="utf-8").write("<!-- injected -->")
        mp = os.path.join(self.out, "release-manifest.json")
        man = json.load(open(mp, encoding="utf-8"))
        for e in man["files"]:  # attacker updates the manifest to match the tampered page
            if e["path"] == "signed-one.html":
                e["sha256"], e["size"] = rm.sha256_file(hp), os.path.getsize(hp)
        data = rm.canonical(man)
        open(mp, "wb").write(data)
        sp = os.path.join(self.out, "release-manifest.sig")
        sig = json.load(open(sp, encoding="utf-8"))
        sig["manifest_sha256"] = rm.sha256_bytes(data)
        json.dump(sig, open(sp, "w", encoding="utf-8"))
        code, out = run_verify(self.out, "--pubkey", self.pub(k))
        print("\n[rewritten manifest]", out.strip())
        self.assertEqual(code, 1)
        self.assertIn("signature does NOT verify", out)

    def test_wrong_or_missing_pinned_key_fails(self):
        k = self.key()
        self.build("--sign-key", k)
        other = self.pub(self.key("other.key"))
        code, out = run_verify(self.out, "--pubkey", other)
        self.assertEqual(code, 1)
        self.assertIn("different key", out)
        code, out = run_verify(self.out)
        self.assertEqual(code, 1)
        self.assertIn("no --pubkey given", out)
        code, out = run_verify(self.out, "--trust-embedded-key")
        self.assertEqual(code, 0, out)

    # --- hash-only mode -------------------------------------------------------------------------------------------
    def test_hash_only_mode_warns_and_needs_allow_unsigned(self):
        r = self.build()
        self.assertIn("UNSIGNED (hash-only mode)", r.stdout)
        code, out = run_verify(self.out)
        self.assertEqual(code, 1)
        self.assertIn("UNSIGNED", out)
        code, out = run_verify(self.out, "--allow-unsigned")
        self.assertEqual(code, 0, out)
        self.assertIn("NOT who published", out)
        with open(os.path.join(self.out, "sw.js"), "a") as fh:
            fh.write("//x")
        code, out = run_verify(self.out, "--allow-unsigned")
        self.assertEqual(code, 1, "hash-only mode still catches a changed file")

    def test_require_signature_fails_without_key(self):
        r = gate.run(self.repo, self.out, self.reports, "--require-signature")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("no signing key", r.stdout + r.stderr)

    def test_key_inside_repo_is_refused(self):
        bad = os.path.join(ROOT, "scripts", "_should_not_exist.key")
        try:
            with self.assertRaises(SystemExit):
                rm.main(["keygen", "--out", bad])
            self.assertFalse(os.path.exists(bad))
        finally:
            if os.path.exists(bad):
                os.remove(bad)

    # --- T28: rollback rehearsal (local git, no network) ----------------------------------------------------------
    def git(self, cwd, *args):
        r = subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "commit.gpgsign=false", *args],
                           cwd=cwd, capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        return r.stdout.strip()

    def publish(self, repo, tag):
        """Copy the sealed downloads and the signed manifest of the current deploy build into the fake Download Copy, commit, tag."""
        shutil.rmtree(os.path.join(repo, "dist"), ignore_errors=True)
        shutil.copytree(os.path.join(self.out, "dist"), os.path.join(repo, "dist"))
        os.makedirs(os.path.join(repo, "release"), exist_ok=True)
        for n in (rm.MANIFEST_NAME, rm.SIG_NAME):
            shutil.copyfile(os.path.join(self.out, n), os.path.join(repo, "release", n))
        self.git(repo, "add", "-A")
        self.git(repo, "commit", "-m", "release " + tag)
        self.git(repo, "tag", tag)

    def test_rollback_rehearsal(self):
        k = self.key()
        pub = self.pub(k)
        dl = os.path.join(self.tmp.name, "download-copy")
        os.makedirs(dl)
        self.git(dl, "init", "-q")
        # Same rule as the real repos' .gitattributes ("* -text"): git must never rewrite line endings, or every hash changes.
        open(os.path.join(dl, ".gitattributes"), "w").write("* -text\n")
        # release 1
        self.build("--sign-key", k, "--release-id", "rel-1")
        self.publish(dl, "rel-1")
        # release 2: one more tool
        shutil.rmtree(self.out)
        self.add_tool("second-one", signed=True)
        self.build("--sign-key", k, "--release-id", "rel-2")
        self.publish(dl, "rel-2")
        args = ("--dist-repo", dl, "--manifest", os.path.join(dl, "release", rm.MANIFEST_NAME), "--pubkey", pub)
        code, out = run_verify(*args)
        print("\n[rehearsal] rel-2 published, verify:", out.strip())
        self.assertEqual(code, 0, out)
        # bad publish: a download is edited by hand and committed without a new manifest
        p = os.path.join(dl, "dist", "signed-one.html")
        open(p, "ab").write(b"<!-- hand edit -->")
        self.git(dl, "commit", "-am", "hand edit (bad publish)")
        code, out = run_verify(*args)
        print("[rehearsal] after the bad publish, verify:", out.strip())
        self.assertEqual(code, 1)
        self.assertIn("dist/signed-one.html", out)
        # rollback: re-publish the previous good tag (detached checkout of rel-1), then verify again
        self.git(dl, "checkout", "-q", "--detach", "rel-1")
        self.assertFalse(os.path.exists(os.path.join(dl, "dist", "second-one.html")))
        code, out = run_verify(*args)
        print("[rehearsal] rolled back to rel-1, verify:", out.strip())
        self.assertEqual(code, 0, out)
        man = json.load(open(os.path.join(dl, "release", rm.MANIFEST_NAME), encoding="utf-8"))
        self.assertEqual(man["release_id"], "rel-1")


class Drift(unittest.TestCase):
    """T27: compare_dist.py fails on drift between a fresh build and the Download Copy."""

    def make(self, root, extra=None):
        os.makedirs(os.path.join(root, "dist"))
        os.makedirs(os.path.join(root, "manifests"))
        for n, body in {"a.html": "A", "status.html": "<p>Generated on 2026-12-30 (UTC)</p>", **(extra or {})}.items():
            with open(os.path.join(root, "dist", n), "w") as fh:
                fh.write(body)
        with open(os.path.join(root, "manifests", "tools.json"), "w") as fh:
            json.dump({"tools": [{"slug": "a", "sha256_dist": "1", "built_at": "2026-12-30"}]}, fh)

    def test_drift(self):
        cmp = load("compare_dist")
        with tempfile.TemporaryDirectory() as t:
            b, d = os.path.join(t, "b"), os.path.join(t, "d")
            self.make(b)
            self.make(d)
            open(os.path.join(d, "dist", "status.html"), "w").write("<p>Generated on 2026-12-01 (UTC)</p>")  # only the build date differs: ignored (T29-E; other changes fail, see test_compare_dist.py)
            json.dump({"tools": [{"slug": "a", "sha256_dist": "1", "built_at": "2026-12-01"}]}, open(os.path.join(d, "manifests", "tools.json"), "w"))
            self.assertEqual(cmp.compare(b, d), [])
            open(os.path.join(d, "dist", "a.html"), "w").write("B")
            self.assertEqual(cmp.compare(b, d), ["dist/a.html: differs from the Download Copy"])
            open(os.path.join(d, "dist", "a.html"), "w").write("A")
            open(os.path.join(d, "dist", "stale.html"), "w").write("x")
            self.assertIn("dist/stale.html: in the Download Copy, but the sources no longer build it", cmp.compare(b, d))
            os.remove(os.path.join(d, "dist", "stale.html"))
            json.dump({"tools": [{"slug": "a", "sha256_dist": "2"}]}, open(os.path.join(d, "manifests", "tools.json"), "w"))
            self.assertIn("manifests/tools.json: 'a' differs from the Download Copy", cmp.compare(b, d))


if __name__ == "__main__":
    unittest.main(verbosity=2)
