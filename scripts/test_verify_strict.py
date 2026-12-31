#!/usr/bin/env python3
"""T21 tests: strict `build_and_stamp.py --verify`.

Run: python -I scripts/test_verify_strict.py
Each case copies the real Download Copy (dist + manifests) into a temp folder, breaks one thing, runs --verify
against the temp copy and expects exit 1 plus the matching message. The untouched copy must pass.
Never changes the real Download Copy.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
import hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = os.path.join(ROOT, "scripts", "build_and_stamp.py")
REAL_DL = os.environ.get("DL_REPO") or os.path.join(os.path.dirname(ROOT), "HelperCove.com-Download-Copy")
if not os.path.isdir(REAL_DL):
    REAL_DL = os.path.join(ROOT, "published-download-copy")  # CI checks the Download Copy out here
TOOL = "age-calculator"
MODEL_TOOL = "image-to-text"
MODEL = "tesseract-eng-fast-v1"


def run_verify(repo):
    return subprocess.run([sys.executable, "-I", SCRIPT, "--dist-repo", repo, "--verify"],
                          cwd=ROOT, capture_output=True, text=True)


def rewrite(path, data):
    """Replace a file by unlinking first: files in the per-test copy are hard links to one shared template."""
    os.remove(path)
    with open(path, "wb") as fh:
        fh.write(data)


class Strict(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.template = tempfile.mkdtemp(prefix="hc-verify-template-")
        shutil.copytree(os.path.join(REAL_DL, "dist"), os.path.join(cls.template, "dist"))
        shutil.copytree(os.path.join(REAL_DL, "manifests"), os.path.join(cls.template, "manifests"))

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.template, ignore_errors=True)

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = os.path.join(self.tmp.name, "dl")
        os.makedirs(self.repo)
        try:  # hard links keep each case fast; mutations always replace the file (see rewrite)
            shutil.copytree(os.path.join(self.template, "dist"), os.path.join(self.repo, "dist"), copy_function=os.link)
        except OSError:
            shutil.rmtree(os.path.join(self.repo, "dist"), ignore_errors=True)
            shutil.copytree(os.path.join(self.template, "dist"), os.path.join(self.repo, "dist"))
        shutil.copytree(os.path.join(self.template, "manifests"), os.path.join(self.repo, "manifests"))
        self.dist = os.path.join(self.repo, "dist")
        self.man_path = os.path.join(self.repo, "manifests", "tools.json")

    def tearDown(self):
        self.tmp.cleanup()

    # helpers
    def manifest(self):
        with open(self.man_path, encoding="utf-8") as fh:
            return json.load(fh)

    def save_manifest(self, m):
        with open(self.man_path, "w", encoding="utf-8") as fh:
            json.dump(m, fh, indent=2)

    def tool(self, m, slug=TOOL):
        return next(t for t in m["tools"] if t["slug"] == slug)

    def expect_fail(self, needle):
        r = run_verify(self.repo)
        print(f"\n[{self._testMethodName}] exit={r.returncode} " + " | ".join(l for l in r.stdout.splitlines() if needle in l)[:300])
        self.assertEqual(r.returncode, 1, r.stdout + r.stderr)
        self.assertIn(needle, r.stdout)

    # cases
    def test_valid_copy_passes(self):
        r = run_verify(self.repo)
        print("\n[valid]", r.stdout.strip().splitlines()[-1])
        self.assertEqual(r.returncode, 0, r.stdout[-2000:] + r.stderr)

    def test_missing_dist_folder_fails(self):
        shutil.rmtree(self.dist)
        self.expect_fail("dist folder missing")

    def test_empty_dist_folder_fails(self):
        shutil.rmtree(self.dist); os.makedirs(self.dist)
        self.expect_fail("dist folder is empty")

    def test_empty_folder_without_manifests_fails(self):
        empty = os.path.join(self.tmp.name, "empty"); os.makedirs(os.path.join(empty, "dist"))
        self.repo = empty
        self.expect_fail("dist folder is empty")

    def test_missing_tool_file_fails(self):
        os.remove(os.path.join(self.dist, TOOL + ".html"))
        self.expect_fail(f"missing file: dist/{TOOL}.html")

    def test_extra_html_file_fails(self):
        shutil.copyfile(os.path.join(self.dist, TOOL + ".html"), os.path.join(self.dist, "orphan-tool.html"))
        self.expect_fail("extra file not a tool, site page or model file: dist/orphan-tool.html")

    def test_extra_non_html_file_fails(self):
        rewrite_new = os.path.join(self.dist, "notes.txt")
        with open(rewrite_new, "w") as fh:
            fh.write("x")
        self.expect_fail("dist/notes.txt")

    def test_extra_model_file_fails(self):
        with open(os.path.join(self.dist, "models", MODEL, "stray.bin"), "wb") as fh:
            fh.write(b"x")
        self.expect_fail(f"dist/models/{MODEL}/stray.bin")

    def test_body_changed_without_restamp_fails(self):
        p = os.path.join(self.dist, TOOL + ".html")
        txt = open(p, encoding="utf-8").read()
        rewrite(p, txt.replace("<body", "<body data-x=1", 1).encode("utf-8"))
        self.expect_fail(f"{TOOL}: stamp does not match the file body")

    def test_restamped_page_with_other_hash_than_manifest_fails(self):
        p = os.path.join(self.dist, TOOL + ".html")
        txt = open(p, encoding="utf-8").read()
        old = re.search(r"SHA-256 \(dist\):\s*([0-9a-f]{64})", txt).group(1)
        txt = txt.replace("<body", "<body data-x=1", 1)  # self-consistent stamp, but not what tools.json says
        new = hashlib.sha256(txt.replace(old, "PENDING_STAMP").encode("utf-8")).hexdigest()
        rewrite(p, txt.replace(old, new).encode("utf-8"))
        self.expect_fail(f"{TOOL}: dist hash")

    def test_raw_size_mismatch_fails(self):
        m = self.manifest(); self.tool(m)["size_raw_bytes"] += 1; self.save_manifest(m)
        self.expect_fail(f"{TOOL}: size_raw_bytes")

    def test_gzip_size_mismatch_fails(self):
        m = self.manifest(); self.tool(m)["size_gzip_bytes"] *= 2; self.save_manifest(m)
        self.expect_fail(f"{TOOL}: size_gzip_bytes")

    def test_csp_profile_mismatch_fails(self):
        m = self.manifest(); self.tool(m)["csp_profile"] = "P2"; self.save_manifest(m)
        self.expect_fail(f"{TOOL}: csp_profile is P0 in the file but P2")

    def test_models_mismatch_fails(self):
        m = self.manifest(); self.tool(m, MODEL_TOOL)["models"] = []; self.save_manifest(m)
        self.expect_fail(f"{MODEL_TOOL}: models")

    def test_model_file_hash_mismatch_fails(self):
        p = os.path.join(self.dist, "models", MODEL, "worker.min.js")
        b = bytearray(open(p, "rb").read()); b[0] ^= 1  # same size, one bit flipped
        rewrite(p, bytes(b))
        self.expect_fail(f"model {MODEL}: worker.min.js SHA-256 differs")

    def test_model_file_size_mismatch_fails(self):
        p = os.path.join(self.dist, "models", MODEL, "worker.min.js")
        rewrite(p, open(p, "rb").read() + b"x")
        self.expect_fail(f"model {MODEL}: worker.min.js size")

    def test_missing_licence_file_fails(self):
        os.remove(os.path.join(self.dist, "models", MODEL, "LICENSE.txt"))
        self.expect_fail(f"model {MODEL}: licence file missing")

    def test_manifest_drift_fails(self):
        m = self.manifest(); self.tool(m)["built_at"] = "1999-01-01"; self.save_manifest(m)
        self.expect_fail("manifest drift")

    # T29-A: status must be derived from the receipts
    def test_unknown_status_fails(self):
        m = self.manifest(); self.tool(m)["status"] = "INVALID-STATUS"; self.save_manifest(m)
        self.expect_fail(f"{TOOL}: unknown status 'INVALID-STATUS'")

    def test_all_statuses_invalid_in_both_manifests_fails(self):
        m = self.manifest()
        for t in m["tools"]:
            t["status"] = "INVALID-STATUS"
        self.save_manifest(m)  # Reference manifest is left as it is; the check must not depend on the drift message
        r = run_verify(self.repo)
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("unknown status", r.stdout)

    def test_passing_claimed_without_signed_receipt_fails(self):
        # T05c follow-up: every tool in the real manifest is signed now, so make the case here: the manifest says
        # PASSING, but the receipt no longer signs this build (its sha256_dist is not the one in the manifest).
        m = self.manifest()
        t = next(t for t in m["tools"] if t["status"] == "PASSING")
        t["sha256_dist"] = "0" * 64
        self.save_manifest(m)
        self.expect_fail(f"status not backed by receipt: {t['slug']}: manifest says PASSING but receipts say BUILT-NOT-SIGNED")

    def test_signed_tool_shown_as_built_not_signed_fails(self):
        m = self.manifest()
        t = next(t for t in m["tools"] if t["status"] == "PASSING")
        t["status"] = "BUILT-NOT-SIGNED"; self.save_manifest(m)
        self.expect_fail(f"status not backed by receipt: {t['slug']}: manifest says BUILT-NOT-SIGNED but receipts say PASSING")


if __name__ == "__main__":
    unittest.main(verbosity=2)
