#!/usr/bin/env python3
"""T50 tests: the status page download links work live AND in a saved copy, links are pinned, hash steps are clear.

Run from the repo root: python -I scripts/test_T50_status_page.py [--dist-repo PATH] [--skip-deploy]

Checks on the built status page (dist/status.html in the Download Copy):
  1. no "dist/dist" and no download link that starts with "dist/" (the saved-copy bug)
  2. every tool link (name and Download) points to a file that exists in dist/
  3. Source and Ledger links are pinned to the commit in manifests/source-commit.txt (never /blob/main/)
  4. the hash-check steps use the literal PENDING&#95;STAMP (not a stamp field) and PENDING_STAMP cannot reach dist
  5. the hosted deploy page (build_deploy.py into a temp folder) rewrites the download links to /dist/<slug>.html
     and each target exists in the deploy folder
"""
import argparse
import importlib.util
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REF_FILE = ROOT / "manifests" / "source-commit.txt"


def default_dist_repo():
    return Path(os.environ.get("DL_REPO") or (ROOT.parent / "HelperCove.com-Download-Copy"))


def checks(status_html, dist_dir, ref):
    bad = []
    if "dist/dist" in status_html:
        bad.append("status page contains dist/dist")
    hrefs = re.findall(r'href="([^"]+)"', status_html)
    for h in hrefs:
        if h.startswith("dist/") and h.endswith(".html"):
            bad.append(f"download link starts with dist/: {h}")
    dl_links = re.findall(r'<a class="pill" href="([a-z0-9-]+)\.html" download="helpercove-[a-z0-9-]+\.html">Download</a>', status_html)
    if len(dl_links) < 2:
        bad.append(f"expected Download links with class=pill and download=, found {len(dl_links)}")
    for s in dl_links:
        if not os.path.isfile(os.path.join(dist_dir, s + ".html")):
            bad.append(f"Download link target missing in dist/: {s}.html")
    rows = re.findall(r'<td class="tool"><strong><a href="([a-z0-9-]+)\.html">', status_html)
    for s in rows:
        if not os.path.isfile(os.path.join(dist_dir, s + ".html")):
            bad.append(f"tool link target missing in dist/: {s}.html")
    if not rows:
        bad.append("no tool rows found on the status page")
    # pinned source and ledger links
    blob = re.findall(r'href="(https://github\.com/HelperCove/HelperCove\.com-Reference-Copy/blob/([^/"]+))/(?:src|audit)/', status_html)
    if not blob:
        bad.append("no Source/Ledger GitHub links found")
    for url, got in blob:
        if got != ref:
            bad.append(f"Source/Ledger link is pinned to {got!r}, expected {ref!r}")
    if "/blob/main/" in status_html:
        bad.append("a Source/Ledger link still points to the moving main branch")
    # hash-check steps
    if "PENDING&#95;STAMP" not in status_html:
        bad.append("the hash steps do not show the literal PENDING&#95;STAMP")
    if "PENDING_STAMP" in status_html:
        bad.append("literal PENDING_STAMP is in the built status page (the stamp field must be stamped)")
    if "SHA-256 (dist):" not in status_html:
        bad.append("hash steps do not name the SHA-256 (dist): line")
    return bad


def deploy_checks(num_tools):
    """Build the hosted deploy into a temp folder and check the hosted status page links."""
    tmp = tempfile.mkdtemp(prefix="hc_t50_")
    try:
        r = subprocess.run([sys.executable, "-I", str(ROOT / "scripts" / "build_deploy.py"),
                            "--dist-repo", str(default_dist_repo()), "--out", tmp, "--staging"],
                           cwd=str(ROOT), capture_output=True, text=True)
        if r.returncode:
            return [f"build_deploy failed: {(r.stdout + r.stderr).strip().splitlines()[-1] if (r.stdout + r.stderr).strip() else r.returncode}"], tmp
        page = Path(tmp, "status.html")
        if not page.is_file():
            return ["hosted deploy has no status.html"], tmp
        html = page.read_text(encoding="utf-8")
        bad = []
        dl = re.findall(r'<a class="pill" href="/dist/([a-z0-9-]+)\.html" download=', html)
        if len(dl) != num_tools:
            bad.append(f"hosted status page has {len(dl)} /dist/ download links, expected {num_tools}")
        for s in dl:
            if not os.path.isfile(os.path.join(tmp, "dist", s + ".html")):
                bad.append(f"hosted /dist/{s}.html target missing")
        if re.search(r'href="dist/', html):
            bad.append("hosted status page still has a relative dist/ link")
        if "/blob/main/" in html:
            bad.append("hosted status page links to main instead of the pinned commit")
        return bad, tmp
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist-repo", default=str(default_dist_repo()))
    ap.add_argument("--skip-deploy", action="store_true")
    a = ap.parse_args()
    bad = []
    ref = REF_FILE.read_text(encoding="utf-8").strip().split("\n")[0].strip() if REF_FILE.is_file() else None
    if not ref or not re.fullmatch(r"[0-9a-f]{7,64}", ref):
        bad.append("manifests/source-commit.txt is missing or does not hold a commit hash")
    dist = Path(a.dist_repo) / "dist"
    page = dist / "status.html"
    if not page.is_file():
        bad.append(f"missing built status page: {page}")
    else:
        html = page.read_text(encoding="utf-8")
        bad += checks(html, str(dist), ref or "")
        src = (ROOT / "src" / "status.html").read_text(encoding="utf-8")
        if "PENDING&#95;STAMP" not in src:
            bad.append("src/status.html hash steps do not use PENDING&#95;STAMP")
        stamp_fields = re.findall(r"SHA-256 \(dist\):\s*(PENDING_STAMP|[0-9a-f]{64})", src)
        if stamp_fields != ["PENDING_STAMP"]:
            bad.append(f"src/status.html must have exactly one stamp field, found {stamp_fields}")
        tools = re.findall(r'<td class="tool"><strong><a href="', html)
        if not a.skip_deploy:
            dbad, _ = deploy_checks(len(tools))
            bad += dbad
    for b in bad:
        print("[FAIL] " + b)
    if bad:
        print(f"[FAIL] T50 status page: {len(bad)} problem(s)")
        return 1
    print("[OK] T50 status page: saved-copy links, pinned Source/Ledger links, hash steps and hosted /dist/ links all check out")
    return 0


if __name__ == "__main__":
    sys.exit(main())
