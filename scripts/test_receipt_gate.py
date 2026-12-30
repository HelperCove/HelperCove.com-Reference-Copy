#!/usr/bin/env python3
"""T20 tests: stricter receipts (HC-007). Mutation tests for validate_receipt.release_problems and
build_and_stamp.receipt_signed.

Run: python -I scripts/test_receipt_gate.py
Starts from real, currently PASSING receipts, changes one thing at a time, and checks the
receipt can no longer make a tool PASSING. Works on temp copies; never edits reports/.
"""
import copy
import importlib.util
import json
import os
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.join(ROOT, "scripts")


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


vr = load("validate_receipt")
bas = load("build_and_stamp")
with open(os.path.join(ROOT, "manifests", "tools.json"), encoding="utf-8") as fh:
    TOOLS = {t["slug"]: t for t in json.load(fh)["tools"]}


def real(slug):
    with open(os.path.join(ROOT, "reports", slug + ".json"), encoding="utf-8") as fh:
        return json.load(fh)


class Base(unittest.TestCase):
    SLUG = "age-calculator"  # P0, no models

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.rec = real(self.SLUG)
        self.tool = TOOLS[self.SLUG]

    def tearDown(self):
        self.tmp.cleanup()

    def signed(self, rec=None, digest=None, profile=None, models=None):
        """receipt_signed() on a temp copy (the real reports/ file is never touched)."""
        path = os.path.join(self.tmp.name, self.SLUG + ".json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump(rec if rec is not None else self.rec, fh)
        return bas.receipt_signed(path, self.SLUG, digest or self.tool["sha256_dist"],
                                  profile or self.tool["csp_profile"],
                                  self.tool["models"] if models is None else models)

    def blocked(self, why, rec=None, **kw):
        """The mutated receipt must not be signed, and the reasons must mention `why`."""
        rec = rec if rec is not None else self.rec
        self.assertFalse(self.signed(rec, **kw), f"mutation {why!r} still signed")
        path = os.path.join(self.tmp.name, "reasons.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump(rec, fh)
        reasons = bas.receipt_problems(path, self.SLUG, kw.get("digest") or self.tool["sha256_dist"],
                                       kw.get("profile") or self.tool["csp_profile"],
                                       self.tool["models"] if kw.get("models") is None else kw["models"])
        print(f"\n  [{why}] blocked: {reasons[:2]}")
        self.assertTrue(any(why in r for r in reasons), f"{why!r} not in {reasons}")


class Mutations(Base):
    def test_00_baseline_real_receipt_is_signed(self):
        self.assertTrue(self.signed())

    def test_big5_fail_blocks(self):
        self.rec["big_5_tests"] = "FAIL"
        self.blocked("big_5_tests")

    def test_big5_pending_blocks(self):
        self.rec["big_5_tests"] = "PENDING"
        self.blocked("big_5_tests")

    def test_big5_na_blocks_for_a_tool(self):
        self.rec["big_5_tests"] = "n/a"
        self.blocked("big_5_tests")

    def test_fallback_pending_and_fail_block(self):
        for v in ("PENDING", "FAIL"):
            self.rec["fallback_tests"] = v
            self.blocked("fallback_tests")

    def test_negative_counts_block(self):
        for key in ("total", "fixed", "accepted", "fix_rounds"):
            rec = copy.deepcopy(self.rec)
            rec["findings"][key] = -1
            self.blocked("findings", rec)

    def test_counts_must_reconcile(self):
        self.rec["findings"]["total"] += 1
        self.blocked("do not reconcile")

    def test_profile_mismatch_blocks(self):
        self.rec["csp_profile"] = "P2"
        self.blocked("csp_profile")

    def test_build_profile_mismatch_blocks(self):
        self.blocked("csp_profile", profile="P2")

    def test_models_mismatch_blocks(self):
        self.rec["models_used"] = ["some-model"]
        self.blocked("models_used")
        self.rec["models_used"] = []
        self.blocked("models_used", models=["some-model"])

    def test_stale_hash_blocks(self):
        self.rec["sha256_dist"] = "0" * 64
        self.blocked("stale")
        self.rec["sha256_dist"] = "a1" * 32
        self.blocked("stale")

    def test_build_hash_changed_blocks(self):
        self.blocked("stale", digest="b2" * 32)

    def test_unresolved_reopened_blocks(self):
        row = dict(self.rec["fix_log"][0], fix_id="99", status="Reopened")
        self.rec["fix_log"].append(row)
        self.blocked("unresolved Reopened")

    def test_resolved_reopened_is_allowed_and_history_kept(self):
        row = dict(self.rec["fix_log"][0], fix_id="98", status="Reopened")
        self.rec["fix_log"].append(row)
        self.assertFalse(self.signed())
        self.rec["fix_log"].append(dict(row, fix_id="99", status="Fixed"))
        self.assertTrue(self.signed(), "a later Fixed row for the same id resolves the reopen")
        self.assertEqual(sum(1 for r in self.rec["fix_log"] if r["status"] == "Reopened"), 1)

    def test_nonexistent_evidence_blocks(self):
        self.rec["signers"]["qa"]["report"] = "reports/review/does-not-exist.md"
        self.blocked("does not exist")

    def test_evidence_outside_repo_blocks(self):
        for ref in ("../outside.md", "C:/Windows/win.ini", "/etc/passwd"):
            self.rec["signers"]["lead"]["report"] = ref
            self.blocked("lead.report")

    def test_final_step_not_pass_blocks(self):
        self.rec["steps"]["9_final"] = "pending"
        self.blocked("9_final")
        self.rec["final_signoff"] = "PENDING"
        self.blocked("final_signoff")

    def test_unresolved_qa_fail_step_blocks(self):
        self.rec["steps"]["5_qa"] = "FAIL 3"
        self.blocked("5_qa")

    def test_pending_step_blocks(self):
        self.rec["steps"]["4_gate"] = "pending"
        self.blocked("4_gate")

    def test_placeholder_blocks(self):
        self.rec["signers"]["final"]["model"] = "TBD"
        self.blocked("placeholder")
        self.rec["signers"]["final"]["model"] = "Claude Opus"
        self.rec["version"] = "TODO"
        self.blocked("version")

    def test_missing_signer_blocks(self):
        del self.rec["signers"]["security"]
        self.assertFalse(self.signed())

    def test_hc007_original_mutation_blocks(self):
        """The exact mutation from the audit: FAIL, PENDING, 5_qa FAIL 3, total -1."""
        self.rec.update(big_5_tests="FAIL", fallback_tests="PENDING")
        self.rec["steps"]["5_qa"] = "FAIL 3"
        self.rec["findings"]["total"] = -1
        self.assertFalse(self.signed())
        self.assertTrue(vr.validate(os.path.join(self.tmp.name, self.SLUG + ".json"), json.load(open(vr.SCHEMA))))


class ModelTool(Base):
    SLUG = "audio-to-text"  # P1: model tool, fallback tested

    def test_model_tool_baseline_and_fallback_rule(self):
        if self.tool["csp_profile"] != "P1":  # pick any P1 tool instead
            self.skipTest("no P1 tool")
        self.assertTrue(self.signed())
        self.rec["fallback_tests"] = "n/a"
        self.blocked("fallback_tests")


class RealReceipts(unittest.TestCase):
    def test_every_passing_tool_has_a_receipt_that_passes_the_rules(self):
        bad = []
        for slug, t in TOOLS.items():
            if t.get("status") != "PASSING":
                continue
            path = os.path.join(ROOT, "reports", slug + ".json")
            if not bas.receipt_signed(path, slug, t["sha256_dist"], t["csp_profile"], t.get("models", [])):
                bad.append(slug)
        self.assertEqual(bad, [], "PASSING tools whose receipt fails the release rules")

    def test_reopened_history_tools_are_resolved_not_faked(self):
        """The 6 tools whose fix_log has a Reopened row as the latest row of its exact finding_id string."""
        six = ["image-format-converter", "images-to-pdf", "pdf-image-extractor", "pdf-to-excel", "protect-pdf", "trim-video"]
        for slug in six:
            rec = real(slug)
            exact = {}
            for r in rec["fix_log"]:
                exact[r["finding_id"]] = r["status"]
            self.assertIn("Reopened", exact.values(), slug)
            self.assertEqual([k for k, v in vr.latest_findings(rec["fix_log"]).items() if v == "Reopened"], [], slug)

    def test_shape_validation_still_accepts_a_pending_draft(self):
        rec = real("age-calculator")
        rec["final_signoff"] = "PENDING"
        del rec["signers"]["pr_reviewer"], rec["signers"]["final"]
        with open(vr.SCHEMA, encoding="utf-8") as fh:
            schema = json.load(fh)
        errs = []
        vr.check(schema, rec, schema, "draft", errs)
        self.assertEqual(errs, [])
        self.assertTrue(vr.release_problems(rec, "age-calculator", rec["sha256_dist"], "P0", []))


if __name__ == "__main__":
    unittest.main(verbosity=2)
