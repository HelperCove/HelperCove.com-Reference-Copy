#!/usr/bin/env python3
"""T29-E tests: compare_dist.py compares dist/status.html (date fields normalized) instead of skipping it.

Run: python -I scripts/test_compare_dist.py
"""
import importlib.util
import json
import os
import shutil
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_spec = importlib.util.spec_from_file_location("cd", os.path.join(ROOT, "scripts", "compare_dist.py"))
cd = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cd)

STATUS = ('<!--\nSHA-256 (dist):   %s\n-->\n<p>Generated on %s (UTC).</p>\n<table><tr><td>tool</td><td>%s</td></tr></table>\n')
H1, H2 = "a" * 64, "b" * 64


def make(root, status_text=None, with_status=True):
    os.makedirs(os.path.join(root, "dist")); os.makedirs(os.path.join(root, "manifests"))
    with open(os.path.join(root, "dist", "age.html"), "w") as fh:
        fh.write("<p>age</p>")
    if with_status:
        with open(os.path.join(root, "dist", "status.html"), "w") as fh:
            fh.write(status_text)
    with open(os.path.join(root, "manifests", "tools.json"), "w") as fh:
        json.dump({"tools": [{"slug": "age", "built_at": "2026-01-01"}]}, fh)


class Compare(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.a, self.b = os.path.join(self.tmp, "a"), os.path.join(self.tmp, "b")

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_same_page_passes(self):
        make(self.a, STATUS % (H1, "2026-12-01", "2026-12-01")); make(self.b, STATUS % (H1, "2026-12-01", "2026-12-01"))
        self.assertEqual(cd.compare(self.a, self.b), [])

    def test_only_build_date_and_stamp_differ_passes(self):
        make(self.a, STATUS % (H1, "2026-12-01", "2026-12-01")); make(self.b, STATUS % (H2, "2026-12-30", "2026-12-30"))
        self.assertEqual(cd.compare(self.a, self.b), [])

    def test_changed_body_fails(self):
        make(self.a, STATUS % (H1, "2026-12-01", "2026-12-01"))
        make(self.b, (STATUS % (H1, "2026-12-01", "2026-12-01")).replace("<td>tool</td>", "<td>other</td>"))
        bad = cd.compare(self.a, self.b)
        print("\n[changed body]", bad)
        self.assertEqual(bad, ["dist/status.html: differs from the Download Copy"])

    def test_missing_status_in_published_fails(self):
        make(self.a, STATUS % (H1, "2026-12-01", "2026-12-01")); make(self.b, with_status=False)
        bad = cd.compare(self.a, self.b)
        print("\n[missing published]", bad)
        self.assertTrue(any("dist/status.html" in x and "missing" in x for x in bad))

    def test_missing_status_in_built_fails(self):
        make(self.a, with_status=False); make(self.b, STATUS % (H1, "2026-12-01", "2026-12-01"))
        self.assertTrue(any("dist/status.html" in x and "missing" in x for x in cd.compare(self.a, self.b)))

    def test_other_files_still_byte_exact(self):
        make(self.a, STATUS % (H1, "2026-12-01", "2026-12-01")); make(self.b, STATUS % (H1, "2026-12-01", "2026-12-01"))
        with open(os.path.join(self.b, "dist", "age.html"), "w") as fh:
            fh.write("<p>age!</p>")
        self.assertEqual(cd.compare(self.a, self.b), ["dist/age.html: differs from the Download Copy"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
