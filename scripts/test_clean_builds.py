#!/usr/bin/env python3
"""T25 tests: clean builds.

Run: python -I scripts/test_clean_builds.py
  - prune_dist() removes files with no source (pages, stray model files, empty folders) and keeps the rest
  - build_deploy.py refuses a non-empty --out, empties it only with --clean and a release.json marker
  - gzip size is pinned (level 9, mtime 0)
"""
import gzip
import importlib.util
import json
import os
import shutil
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, "scripts", name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


bas = load("build_and_stamp")
gate = load("test_build_deploy_gate")


class Prune(unittest.TestCase):
    def test_removes_only_files_without_source(self):
        with tempfile.TemporaryDirectory() as d:
            for rel in ("a.html", "old-tool.html", "models/m1/keep.bin", "models/m1/stray.bin", "models/gone/x.bin"):
                os.makedirs(os.path.dirname(os.path.join(d, rel)), exist_ok=True)
                open(os.path.join(d, rel), "w").write("x")
            removed = bas.prune_dist(d, {"a.html", "models/m1/keep.bin"})
            print("\n[prune] removed:", removed)
            self.assertEqual(removed, ["models/gone/x.bin", "models/m1/stray.bin", "old-tool.html"])
            self.assertTrue(os.path.isfile(os.path.join(d, "a.html")))
            self.assertTrue(os.path.isfile(os.path.join(d, "models", "m1", "keep.bin")))
            self.assertFalse(os.path.exists(os.path.join(d, "models", "gone")), "empty folder must go too")


class Gzip(unittest.TestCase):
    def test_gzip_size_is_pinned(self):
        raw = (b"<html>" + bytes(range(256)) * 50 + b"hello hello hello</html>") * 3
        self.assertEqual(bas.GZIP_LEVEL, 9)
        self.assertEqual(bas.gzip_size(raw), len(gzip.compress(raw, compresslevel=9, mtime=0)))


class OutFolder(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        t = self.tmp.name
        self.repo, self.out, self.reports = (os.path.join(t, n) for n in ("dl", "out", "reports"))
        os.makedirs(os.path.join(self.repo, "dist")); os.makedirs(os.path.join(self.repo, "manifests")); os.makedirs(self.reports)
        with open(os.path.join(ROOT, "reports", "age-calculator.json"), encoding="utf-8") as fh:
            template = json.load(fh)
        for n in gate.SITE + ["index"]:
            self.write(n, gate.page(n))
        html, digest = gate.sealed("signed-one")
        self.write("signed-one", html)
        tool = {"slug": "signed-one", "csp_profile": "P0", "size_raw_bytes": len(html), "sha256_dist": digest, "status": "PASSING"}
        with open(os.path.join(self.repo, "manifests", "tools.json"), "w", encoding="utf-8") as fh:
            json.dump({"tools": [tool]}, fh)
        with open(os.path.join(self.reports, "signed-one.json"), "w", encoding="utf-8") as fh:
            json.dump(dict(template, slug="signed-one", sha256_dist=digest, final_signoff="PASS"), fh)

    def tearDown(self):
        self.tmp.cleanup()

    def write(self, name, html):
        with open(os.path.join(self.repo, "dist", name + ".html"), "w", encoding="utf-8", newline="") as fh:
            fh.write(html)

    def test_empty_existing_out_is_fine(self):
        os.makedirs(self.out)
        r = gate.run(self.repo, self.out, self.reports)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)

    def test_non_empty_out_is_refused_and_untouched(self):
        os.makedirs(self.out)
        stale = os.path.join(self.out, "removed-tool.html")
        open(stale, "w").write("old")
        r = gate.run(self.repo, self.out, self.reports)
        print("\n[non-empty]", r.stdout.strip(), r.stderr.strip())
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("--out is not empty", r.stderr + r.stdout)
        self.assertTrue(os.path.isfile(stale))
        self.assertEqual(os.listdir(self.out), ["removed-tool.html"])

    def test_clean_without_marker_is_refused(self):
        os.makedirs(self.out)
        keep = os.path.join(self.out, "precious.txt")
        open(keep, "w").write("mine")
        r = gate.run(self.repo, self.out, self.reports, "--clean")
        print("\n[no marker]", r.stdout.strip(), r.stderr.strip())
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("no release.json", r.stderr + r.stdout)
        self.assertTrue(os.path.isfile(keep))

    def test_clean_rebuilds_over_previous_build_and_drops_leftovers(self):
        r = gate.run(self.repo, self.out, self.reports)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        old = os.path.join(self.out, "dist", "removed-tool.html")
        open(old, "w").write("old"); open(os.path.join(self.out, "removed-tool.html"), "w").write("old")
        r = gate.run(self.repo, self.out, self.reports, "--clean")
        print("\n[clean]", r.stdout.strip().splitlines()[0], "...", r.stdout.strip().splitlines()[-1])
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertFalse(os.path.exists(old))
        self.assertFalse(os.path.exists(os.path.join(self.out, "removed-tool.html")))
        self.assertTrue(os.path.isfile(os.path.join(self.out, "release.json")))

    def test_clean_refuses_the_dist_repo_itself(self):
        shutil.copyfile(os.path.join(self.repo, "dist", "about.html"), os.path.join(self.repo, "release.json"))
        r = gate.run(self.repo, self.repo, self.reports, "--clean")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("--clean refused", r.stderr + r.stdout)
        self.assertTrue(os.path.isfile(os.path.join(self.repo, "dist", "about.html")))


if __name__ == "__main__":
    unittest.main(verbosity=2)
