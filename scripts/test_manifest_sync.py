#!/usr/bin/env python3
"""T05 tests: scripts/check_manifest_sync.py fails when Reference and Download Copy disagree.

Run: python -I scripts/test_manifest_sync.py
Uses small in-memory/temp fixtures plus read-only copies of the real manifest; never edits the repos.
"""
import copy
import importlib.util
import json
import os
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("check_manifest_sync", os.path.join(ROOT, "scripts", "check_manifest_sync.py"))
cms = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cms)

SHA_A, SHA_B = "a" * 63 + "1", "b" * 63 + "2"


def tool(slug, status="PASSING", sha=SHA_A):
    return {"slug": slug, "status": status, "sha256_dist": sha, "csp_profile": "P0", "models": []}


def page(rows):
    body = "".join(f'<tr><td class="tool"><strong><a href="{s}.html">{s}</a></strong></td>'
                   f'<td class="{"ok" if st == "PASSING" else "bad"}">{st}</td><td>P0</td>'
                   f'<td><code class="sha">{sha}</code></td></tr>' for s, st, sha in rows)
    return "<table>" + body + "</table>"


class Pure(unittest.TestCase):
    def setUp(self):
        self.ref = {"tools": [tool("one"), tool("two", "BUILT-NOT-SIGNED", SHA_B)]}

    def test_identical_manifests_agree(self):
        self.assertEqual(cms.compare_manifests(self.ref, copy.deepcopy(self.ref)), [])

    def test_status_differs(self):
        dl = copy.deepcopy(self.ref); dl["tools"][1]["status"] = "PASSING"
        out = cms.compare_manifests(self.ref, dl)
        self.assertEqual(len(out), 1); self.assertIn("two: status differs", out[0])

    def test_sha_differs(self):
        dl = copy.deepcopy(self.ref); dl["tools"][0]["sha256_dist"] = SHA_B
        self.assertTrue(any("sha256_dist differs" in m for m in cms.compare_manifests(self.ref, dl)))

    def test_tool_list_differs_both_ways(self):
        dl = {"tools": [tool("one"), tool("three")]}
        out = cms.compare_manifests(self.ref, dl)
        self.assertTrue(any("two: in Reference manifest, missing" in m for m in out))
        self.assertTrue(any("three: in Download manifest, missing" in m for m in out))

    def test_status_page_matches(self):
        p = page([("one", "PASSING", SHA_A), ("two", "BUILT-NOT-SIGNED", SHA_B)])
        self.assertEqual(cms.compare_status_page(self.ref, p), [])

    def test_status_page_stale_status_and_sha(self):
        p = page([("one", "BUILT-NOT-SIGNED", SHA_A), ("two", "BUILT-NOT-SIGNED", SHA_A)])
        out = cms.compare_status_page(self.ref, p)
        self.assertTrue(any("one shows BUILT-NOT-SIGNED" in m for m in out))
        self.assertTrue(any("two sha" in m for m in out))

    def test_status_page_missing_and_extra_rows(self):
        out = cms.compare_status_page(self.ref, page([("one", "PASSING", SHA_A), ("ghost", "PASSING", SHA_A)]))
        self.assertTrue(any("no row for two" in m for m in out))
        self.assertTrue(any("ghost" in m and "not in the manifest" in m for m in out))

    def test_dist_stamp_must_match_manifest(self):
        with tempfile.TemporaryDirectory() as d:
            for s, sha in (("one", SHA_A), ("two", SHA_A)):  # "two" carries the wrong stamp
                with open(os.path.join(d, s + ".html"), "w", encoding="utf-8") as fh:
                    fh.write(f"<!-- SHA-256 (dist):   {sha} -->")
            out = cms.compare_dist(self.ref, d)
            self.assertEqual(len(out), 1); self.assertIn("two: dist stamp", out[0])
            os.remove(os.path.join(d, "one.html"))
            self.assertTrue(any("one: dist/one.html missing" in m for m in cms.compare_dist(self.ref, d)))


class RealRepo(unittest.TestCase):
    """The receipt rule, run on the real receipts: a hand-flipped status is caught."""
    @classmethod
    def setUpClass(cls):
        with open(os.path.join(ROOT, "manifests", "tools.json"), encoding="utf-8") as fh:
            cls.manifest = json.load(fh)

    def test_current_manifest_status_comes_from_receipts(self):
        self.assertEqual(cms.check_receipts(self.manifest, ROOT), [])

    def test_hand_flipped_status_is_caught(self):
        m = copy.deepcopy(self.manifest)
        t = next(x for x in m["tools"] if x["status"] == "PASSING")
        t["status"] = "BUILT-NOT-SIGNED"  # signed tool shown as unsigned: receipts say PASSING
        # T05c follow-up: every tool is signed now, so make the opposite case here: the manifest says PASSING but the
        # receipt no longer signs this build (sha256_dist changed), so the receipts say BUILT-NOT-SIGNED.
        u = next(x for x in m["tools"] if x["status"] == "PASSING" and x["slug"] != t["slug"])
        u["sha256_dist"] = "0" * 64
        out = cms.check_receipts(m, ROOT)
        self.assertEqual(len(out), 2)
        self.assertTrue(any(t["slug"] in o and "receipts say PASSING" in o for o in out))
        self.assertTrue(any(u["slug"] in o and "receipts say BUILT-NOT-SIGNED" in o for o in out))


class Resignoff(unittest.TestCase):
    """The receipt's resignoffs rows (T05) must describe the exact current build and cite a real report."""
    @classmethod
    def setUpClass(cls):
        sp = importlib.util.spec_from_file_location("validate_receipt", os.path.join(ROOT, "scripts", "validate_receipt.py"))
        cls.vr = importlib.util.module_from_spec(sp); sp.loader.exec_module(cls.vr)
        with open(os.path.join(ROOT, "reports", "barcode-generator.json"), encoding="utf-8") as fh:
            cls.rec = json.load(fh)

    def problems(self, rec):
        return self.vr.release_problems(rec, "barcode-generator", rec["sha256_dist"], "P0", [], ROOT)

    def test_signed_receipt_with_resignoff_is_clean(self):
        self.assertTrue(self.rec.get("resignoffs"))
        self.assertEqual(self.problems(self.rec), [])

    def test_resignoff_sha_must_match_receipt(self):
        r = copy.deepcopy(self.rec); r["resignoffs"][-1]["sha256_dist"] = SHA_B
        self.assertTrue(any("resignoffs: newest row sha256_dist" in m for m in self.problems(r)))

    def test_resignoff_report_must_exist(self):
        r = copy.deepcopy(self.rec); r["resignoffs"][-1]["report"] = "reports/review/does-not-exist.md"
        self.assertTrue(any("resignoffs: newest row report" in m for m in self.problems(r)))

    def test_stale_receipt_hash_still_blocks(self):
        r = copy.deepcopy(self.rec)
        self.assertTrue(any("stale receipt" in m for m in self.vr.release_problems(r, "barcode-generator", SHA_B, "P0", [], ROOT)))


if __name__ == "__main__":
    unittest.main(verbosity=2)
