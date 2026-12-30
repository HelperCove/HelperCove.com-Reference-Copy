#!/usr/bin/env python3
"""T26 tests: the orchestrator and the consistency check.

Run: python -I scripts/test_build_all.py
  1. stale files are caught: a wrong README count, a status page row that disagrees with tools.json, and a category page
     that lost a tool each make check_build_consistency.py fail (the real file is restored afterwards).
  2. clean state: scripts/build_all.py into an EMPTY temp dist repo (no dist/, no manifest there) exits 0, and the result passes
     build_and_stamp --verify and the consistency check.
It rewrites generated files in this repo (src status/category pages, manifests/tools.json, README counts); that is the point of the orchestrator.
"""
import os
import re
import subprocess
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def py(script, *args):
    r = subprocess.run([sys.executable, "-I", os.path.join(ROOT, "scripts", script), *args], cwd=ROOT, capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


class Stale(unittest.TestCase):
    dist = None

    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.dist = os.path.join(cls.tmp.name, "HelperCove.com-Download-Copy")
        os.makedirs(cls.dist)
        code, out = py("build_all.py", "--dist-repo", cls.dist)
        cls.build_code, cls.build_out = code, out

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def mutate(self, rel, fn):
        p = os.path.join(ROOT, rel)
        raw = open(p, "rb").read()
        self.addCleanup(lambda: open(p, "wb").write(raw))
        new = fn(raw.decode("utf-8"))
        self.assertNotEqual(new, raw.decode("utf-8"), "mutation changed nothing")
        open(p, "wb").write(new.encode("utf-8"))

    def test_0_clean_state_orchestrator_agrees(self):
        print("\n[clean state build_all]", self.build_out[-600:])
        self.assertEqual(self.build_code, 0, self.build_out[-2000:])
        self.assertIn("[OK] build_all", self.build_out)
        code, out = py("build_and_stamp.py", "--dist-repo", self.dist, "--verify")
        self.assertEqual(code, 0, out)
        code, out = py("check_build_consistency.py", "--dist-repo", self.dist)
        print("[consistency]", out.strip()[-400:])
        self.assertEqual(code, 0, out)

    def test_wrong_readme_count_is_caught(self):
        self.mutate("README.md", lambda t: re.sub(r"<!--hc:passing-->\d+<!--/hc-->", "<!--hc:passing-->999<!--/hc-->", t, 1))
        code, out = py("check_build_consistency.py", "--dist-repo", self.dist)
        print("\n[stale README]", out.strip()[:300])
        self.assertEqual(code, 1)
        self.assertIn("README counts", out)

    def test_status_page_disagreeing_with_manifest_is_caught(self):
        self.mutate("src/status.html", lambda t: t.replace('<td class="ok">PASSING</td>', '<td class="bad">BUILT-NOT-SIGNED</td>', 1))
        code, out = py("check_build_consistency.py", "--dist-repo", self.dist)
        print("\n[stale status page]", out.strip()[:300])
        self.assertEqual(code, 1)
        self.assertIn("status/manifest sync", out)

    def test_category_page_missing_a_tool_is_caught(self):
        self.mutate("src/pdf-tools.html", lambda t: re.sub(r'        <li><a href="[a-z0-9-]+\.html">[^<]*</a> <span class="sz">[^<]*</span></li>\n', "", t, 1))
        code, out = py("check_build_consistency.py", "--dist-repo", self.dist)
        print("\n[stale category page]", out.strip()[:300])
        self.assertEqual(code, 1)
        self.assertIn("pdf-tools", out)

    def test_wrong_home_count_text_is_caught(self):
        self.mutate("src/index.html", lambda t: t.replace('id="count" role="status">', 'id="count" role="status">1', 1))
        code, out = py("check_build_consistency.py", "--dist-repo", self.dist)
        self.assertEqual(code, 1)
        self.assertIn("count text", out)


if __name__ == "__main__":
    unittest.main(verbosity=2)
