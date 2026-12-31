#!/usr/bin/env python3
"""T04 tests: release gate of scripts/build_deploy.py (HC-008).

Run: python -I scripts/test_build_deploy_gate.py
Builds a tiny fake dist repo in a temp folder (never touches the real Download Copy):
  (a) production deploy with one unsigned tool fails and writes nothing
  (b) staging deploy of the same set succeeds and is marked NOT FOR PRODUCTION
  (c) production deploy of a fully signed set passes and is marked production
  (d) production fails when a receipt says PASS but the sha does not match the build
"""
import hashlib
import json
import os
import subprocess
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = os.path.join(ROOT, "scripts", "build_deploy.py")
SITE = ["about", "privacy", "contact", "terms", "status", "sponsors", "pdf-tools", "image-tools",
        "audio-video-tools", "writing-tools", "code-tools", "study-tools", "money-tools",
        "math-time-tools", "home-health-tools"]
CSP = ("default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
       "img-src 'self' data: blob:; font-src 'none'; connect-src 'none'")


def page(name, stamp="PENDING_STAMP"):
    return (f'<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="{CSP}">'
            f'<title>{name}</title></head><body><a class="brand" href="/"><svg></svg></a>'
            f'<p>SHA-256 (dist): {stamp}</p></body></html>')


def sealed(name):
    digest = hashlib.sha256(page(name).encode("utf-8")).hexdigest()
    return page(name, digest), digest


def run(dist_repo, out, reports, *flags):
    return subprocess.run([sys.executable, "-I", SCRIPT, "--dist-repo", dist_repo, "--out", out,
                           "--reports", reports, *flags], cwd=ROOT, capture_output=True, text=True)


class Gate(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        t = self.tmp.name
        self.repo, self.out, self.reports = (os.path.join(t, n) for n in ("dl", "out", "reports"))
        os.makedirs(os.path.join(self.repo, "dist"))
        os.makedirs(os.path.join(self.repo, "manifests"))
        os.makedirs(self.reports)
        with open(os.path.join(ROOT, "reports", "age-calculator.json"), encoding="utf-8") as fh:
            self.template = json.load(fh)
        # A synthetic tool has no re-sign history: a copied resignoffs row would point at the template's hash.
        self.template.pop("resignoffs", None)
        self.tools = []
        for n in SITE + ["index"]:
            self.write(n, page(n))
        self.add_tool("signed-one", signed=True)

    def tearDown(self):
        self.tmp.cleanup()

    def write(self, name, html):
        with open(os.path.join(self.repo, "dist", name + ".html"), "w", encoding="utf-8", newline="") as fh:
            fh.write(html)

    def add_tool(self, slug, signed, receipt_sha=None):
        html, digest = sealed(slug)
        self.write(slug, html)
        self.tools.append({"slug": slug, "csp_profile": "P0", "size_raw_bytes": len(html), "sha256_dist": digest,
                           "status": "PASSING" if signed else "BUILT-NOT-SIGNED"})
        if signed or receipt_sha:
            rec = dict(self.template, slug=slug, sha256_dist=receipt_sha or digest, final_signoff="PASS")
            with open(os.path.join(self.reports, slug + ".json"), "w", encoding="utf-8") as fh:
                json.dump(rec, fh)
        with open(os.path.join(self.repo, "manifests", "tools.json"), "w", encoding="utf-8") as fh:
            json.dump({"tools": self.tools}, fh)

    def test_a_production_with_unsigned_tool_fails_and_writes_nothing(self):
        self.add_tool("unsigned-one", signed=False)
        r = run(self.repo, self.out, self.reports)
        print("\n[a]", r.stdout.strip(), r.stderr.strip())
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("unsigned-one", r.stdout)
        self.assertFalse(os.path.exists(self.out), "publish folder must not be created")

    def test_b_staging_succeeds_and_is_marked(self):
        self.add_tool("unsigned-one", signed=False)
        r = run(self.repo, self.out, self.reports, "--staging")
        print("\n[b]", r.stdout.strip(), r.stderr.strip())
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertIn("NOT FOR PRODUCTION", r.stdout)
        rel = json.load(open(os.path.join(self.out, "release.json"), encoding="utf-8"))
        self.assertEqual(rel["mode"], "staging")
        self.assertFalse(rel["production_ok"])
        self.assertTrue(os.path.isfile(os.path.join(self.out, "dist", "unsigned-one.html")))

    def test_c_production_signed_set_passes(self):
        r = run(self.repo, self.out, self.reports)
        print("\n[c]", r.stdout.strip(), r.stderr.strip())
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        rel = json.load(open(os.path.join(self.out, "release.json"), encoding="utf-8"))
        self.assertEqual(rel["mode"], "production")
        self.assertTrue(rel["production_ok"])

    def test_d_stale_receipt_fails_even_if_status_says_passing(self):
        self.add_tool("stale-one", signed=True)
        self.tools[-1]["status"] = "PASSING"
        rec_path = os.path.join(self.reports, "stale-one.json")
        rec = json.load(open(rec_path, encoding="utf-8"))
        rec["sha256_dist"] = "0" * 64
        json.dump(rec, open(rec_path, "w", encoding="utf-8"))
        r = run(self.repo, self.out, self.reports)
        print("\n[d]", r.stdout.strip(), r.stderr.strip())
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("stale-one", r.stdout)
        self.assertFalse(os.path.exists(self.out))


if __name__ == "__main__":
    unittest.main(verbosity=2)
