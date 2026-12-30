#!/usr/bin/env python3
"""T05: fail when the Reference Copy and the Download Copy disagree about tool status.

Run from the repo root: python -I scripts/check_manifest_sync.py [--dist-repo PATH] [--no-receipts]
Exit 0 = in sync, 1 = at least one mismatch (every mismatch is printed).

Checks (all read-only):
  1. manifests/tools.json in Reference and Download Copy: same tool list and the same value for every field.
  2. src/status.html rows (the status page) match the manifest: status and SHA-256 per tool, and tool count.
  3. dist/<slug>.html in the Download Copy carries the manifest's sha256_dist as its stamp.
  4. status comes from receipts: PASSING only if reports/<slug>.json passes build_and_stamp.receipt_problems()
     for the manifest's own hash/profile/models, and BUILT-NOT-SIGNED otherwise (skip with --no-receipts).

Correct order (status page lags the manifest by one build if you skip step 3):
  1. python -I scripts/build_and_stamp.py          writes both manifests from the receipts
  2. python -I scripts/generate_status_report.py   writes src/status.html from that manifest
  3. python -I scripts/build_and_stamp.py          stamps the new status page into the Download Copy dist
  4. python -I scripts/build_and_stamp.py --verify
  5. python -I scripts/check_manifest_sync.py
"""
import argparse
import html
import importlib.util
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROW_RE = re.compile(r'<a href="([a-z0-9-]+)\.html">[^<]*</a></strong>.*?<td class="(?:ok|bad)">([A-Z-]+)</td>'
                    r'.*?<code class="sha">([0-9a-f]*)</code>', re.S)
STAMP_RE = re.compile(r"SHA-256 \(dist\):\s*([0-9a-f]{64})")


def read_json(path):
    with open(path, "r", encoding="utf-8") as fh:
        return json.load(fh)


def by_slug(manifest):
    return {t["slug"]: t for t in manifest.get("tools", [])}


def compare_manifests(ref, dl):
    """Differences between two parsed manifests: tool list, then every field of every tool."""
    out = []
    a, b = by_slug(ref), by_slug(dl)
    for s in sorted(set(a) - set(b)):
        out.append(f"{s}: in Reference manifest, missing from Download manifest")
    for s in sorted(set(b) - set(a)):
        out.append(f"{s}: in Download manifest, missing from Reference manifest")
    for s in sorted(set(a) & set(b)):
        for k in sorted(set(a[s]) | set(b[s])):
            if a[s].get(k) != b[s].get(k):
                out.append(f"{s}: {k} differs (Reference {a[s].get(k)!r}, Download {b[s].get(k)!r})")
    return out


def compare_status_page(manifest, page_html):
    """Differences between the manifest and the rows of the generated status page."""
    out = []
    rows = {slug: (status, sha) for slug, status, sha in ROW_RE.findall(page_html)}
    tools = by_slug(manifest)
    for s in sorted(set(tools) - set(rows)):
        out.append(f"status page: no row for {s}")
    for s in sorted(set(rows) - set(tools)):
        out.append(f"status page: row for {s}, which is not in the manifest")
    for s in sorted(set(rows) & set(tools)):
        status, sha = rows[s]
        if html.unescape(status) != tools[s].get("status"):
            out.append(f"status page: {s} shows {status}, manifest says {tools[s].get('status')}")
        if sha != tools[s].get("sha256_dist"):
            out.append(f"status page: {s} sha {sha[:12]} differs from manifest {str(tools[s].get('sha256_dist'))[:12]}")
    return out


def compare_dist(manifest, dist_dir):
    """Each tool's built page must carry the manifest's sha256_dist as its stamp."""
    out = []
    for s, t in sorted(by_slug(manifest).items()):
        p = os.path.join(dist_dir, s + ".html")
        if not os.path.isfile(p):
            out.append(f"{s}: dist/{s}.html missing in the Download Copy")
            continue
        with open(p, "r", encoding="utf-8") as fh:
            m = STAMP_RE.search(fh.read())
        if not m or m.group(1) != t.get("sha256_dist"):
            out.append(f"{s}: dist stamp {m.group(1)[:12] if m else None} differs from manifest {str(t.get('sha256_dist'))[:12]}")
    return out


def load_build_module():
    spec = importlib.util.spec_from_file_location("build_and_stamp", os.path.join(ROOT, "scripts", "build_and_stamp.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def check_receipts(manifest, root):
    """Status must equal what the receipts say: PASSING iff the strict release check passes, never by hand."""
    out = []
    bas = load_build_module()
    cwd = os.getcwd()
    os.chdir(root)  # receipt evidence paths are repo-relative
    try:
        for s, t in sorted(by_slug(manifest).items()):
            rep = os.path.join(root, "reports", s + ".json")
            problems = bas.receipt_problems(rep, s, t.get("sha256_dist"), t.get("csp_profile"), t.get("models") or []) \
                if os.path.isfile(rep) else ["no receipt file"]
            want = "BUILT-NOT-SIGNED" if problems else "PASSING"
            if t.get("status") != want:
                why = problems[0] if problems else "receipt passes the strict check"
                out.append(f"{s}: manifest says {t.get('status')} but receipts say {want} ({why})")
    finally:
        os.chdir(cwd)
    return out


def run_checks(root, dist_repo, receipts=True):
    problems = []
    ref = read_json(os.path.join(root, "manifests", "tools.json"))
    dl = read_json(os.path.join(dist_repo, "manifests", "tools.json"))
    problems += compare_manifests(ref, dl)
    with open(os.path.join(root, "src", "status.html"), "r", encoding="utf-8") as fh:
        problems += compare_status_page(ref, fh.read())
    problems += compare_dist(ref, os.path.join(dist_repo, "dist"))
    if receipts:
        problems += check_receipts(ref, root)
    return problems


def main(argv):
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist-repo", default=os.path.join(os.path.dirname(ROOT), os.path.basename(ROOT).replace("Reference", "Download")))
    ap.add_argument("--no-receipts", action="store_true", help="skip the receipt re-check (tests only)")
    a = ap.parse_args(argv)
    problems = run_checks(ROOT, a.dist_repo, receipts=not a.no_receipts)
    if problems:
        print(f"[FAIL] Reference and Download Copy are not in sync ({len(problems)} problem(s)):")
        for p in problems:
            print("  - " + p)
        return 1
    n = len(by_slug(read_json(os.path.join(ROOT, "manifests", "tools.json"))))
    print(f"[OK] manifests, status page, dist stamps and receipts agree for {n} tools")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
