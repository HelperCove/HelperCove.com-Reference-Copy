#!/usr/bin/env python3
"""T26: one check that the generated files agree with manifests/tools.json and the home page (counts and statuses).

Run: python -I scripts/check_build_consistency.py [--dist-repo PATH] [--strict-home]
Exit 0 = everything agrees. Exit 1 = a mismatch (every one is printed).
Checks
  1. src/status.html: same tool list, status and SHA-256 per tool as manifests/tools.json (scripts/check_manifest_sync.py,
     which also compares Reference and Download manifests and the dist stamps).
  2. Category pages: each page's tool list equals its group on the home page; the pages together hold every tool the home page lists.
  3. src/index.html count text ("N tools") equals the number of tools it lists.
  4. README.md counts equal generate_readme_counts.py (--check).
  5. Home page vs manifest: a PASSING tool the home page does not list is a WARNING (it is built but not reachable from the menu);
     --strict-home turns that into a failure.
"""
import argparse
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HERE = Path(__file__).resolve().parent
LI_RE = re.compile(r'<li data-name="[^"]*"><a href="([a-z0-9-]+)[.]html">')


def load(name):
    spec = importlib.util.spec_from_file_location(name, HERE / (name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist-repo", default=str(ROOT.parent / ROOT.name.replace("Reference", "Download")))
    ap.add_argument("--strict-home", action="store_true")
    a = ap.parse_args()
    bad, warn = [], []
    index = (ROOT / "src" / "index.html").read_text(encoding="utf-8")
    listed = LI_RE.findall(index)
    tools = {t["slug"]: t for t in json.loads((ROOT / "manifests" / "tools.json").read_text(encoding="utf-8"))["tools"]}

    # 1. status page + manifests + dist stamps
    r = subprocess.run([sys.executable, "-I", str(HERE / "check_manifest_sync.py"), "--dist-repo", a.dist_repo], capture_output=True, text=True)
    if r.returncode:
        bad += ["status/manifest sync: " + ln for ln in (r.stdout + r.stderr).splitlines() if ln.strip()][:12]

    # 2. category pages
    cat = load("generate_category_pages")
    seen = []
    for slug, sid, *_ in cat.CATS:
        page = ROOT / "src" / f"{slug}.html"
        if not page.is_file():
            bad.append(f"category page missing: src/{slug}.html"); continue
        mine = re.findall(r'<li><a href="([a-z0-9-]+)[.]html">[^<]*</a> <span class="sz">', page.read_text(encoding="utf-8"))
        home = [re.search(r'href="([a-z0-9-]+)\.html"', i).group(1) for i in cat.section_tools(index, sid)]
        if mine != home:
            bad.append(f"{slug}: lists {len(mine)} tools, the home page group lists {len(home)} (run scripts/generate_category_pages.py)")
        seen += mine
    if sorted(seen) != sorted(listed):
        bad.append(f"category pages hold {len(seen)} tools, home page lists {len(listed)}")

    # 3. home page count text
    m = re.search(r'id="count"[^>]*>(\d+) tools', index)
    if not m or int(m.group(1)) != len(listed):
        bad.append(f"index.html count text says {m.group(1) if m else 'nothing'}, it lists {len(listed)} tools")

    # 4. README counts
    r = subprocess.run([sys.executable, "-I", str(HERE / "generate_readme_counts.py"), "--check"], capture_output=True, text=True)
    if r.returncode:
        bad.append("README counts: " + r.stdout.strip())

    # 5. home page vs manifest
    hidden = sorted(s for s, t in tools.items() if t.get("status") == "PASSING" and s not in set(listed))
    gone = sorted(set(listed) - set(tools))
    if gone:
        bad.append(f"home page lists tools that are not in tools.json: {', '.join(gone)}")
    if hidden:
        (bad if a.strict_home else warn).append(f"{len(hidden)} PASSING tool(s) are built but not listed on the home page: {', '.join(hidden)}")

    for w in warn:
        print("[WARN] " + w)
    for b in bad:
        print("[FAIL] " + b)
    if bad:
        print(f"[FAIL] consistency: {len(bad)} problem(s)")
        return 1
    print(f"[OK] consistency: status page, {len(cat.CATS)} category pages, home count, README and manifests agree "
          f"({len(tools)} in manifest, {len(listed)} listed, {sum(1 for t in tools.values() if t.get('status') == 'PASSING')} PASSING)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
