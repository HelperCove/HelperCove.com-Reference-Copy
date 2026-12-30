#!/usr/bin/env python3
"""T26: the one command that builds everything in the right order.

  python -I scripts/build_all.py [--dist-repo PATH] [--strict-home]

Order (each step reads what the step before wrote):
  1. build_and_stamp.py            builds dist/, writes both tools.json files (statuses come from receipts)  -> final manifest
  2. generate_status_report.py     src/status.html from that manifest
  3. generate_category_pages.py    9 category pages from the home page groups
  4. generate_readme_counts.py     README.md numbers from the manifest and the home page
  5. build_and_stamp.py (again)    stamps the pages steps 2-3 changed into dist/ ; repeats until no src file changes (max 3 passes)
  6. build_and_stamp.py --verify   strict check of dist/ against tools.json and models.json
  7. check_build_consistency.py    status page, category pages, README, home count and manifests agree
Stops at the first failing step (exit 1). Deploy build and release manifest are separate: build_deploy.py (see README "Release and rollback").
"""
import argparse
import hashlib
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HERE = Path(__file__).resolve().parent


def src_digest():
    h = hashlib.sha256()
    for p in sorted((ROOT / "src").rglob("*")):
        if p.is_file():
            h.update(p.relative_to(ROOT).as_posix().encode() + p.read_bytes())
    h.update((ROOT / "README.md").read_bytes())
    return h.hexdigest()


def step(label, script, *args):
    print(f"\n=== {label} ===", flush=True)
    r = subprocess.run([sys.executable, "-I", str(HERE / script), *args], cwd=ROOT)
    if r.returncode:
        print(f"[FAIL] build_all stopped at: {label} (exit {r.returncode})")
        sys.exit(1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist-repo", default=str(ROOT.parent / ROOT.name.replace("Reference", "Download")))
    ap.add_argument("--strict-home", action="store_true", help="fail when a PASSING tool is not listed on the home page")
    a = ap.parse_args()
    d = ["--dist-repo", a.dist_repo]
    step("1 build and stamp (final manifest)", "build_and_stamp.py", *d)
    for n in range(1, 4):
        before = src_digest()
        step("2 status page", "generate_status_report.py")
        step("3 category pages", "generate_category_pages.py")
        step("4 README counts", "generate_readme_counts.py")
        if src_digest() == before:
            break
        step(f"5 build and stamp again (pass {n}: generated pages changed)", "build_and_stamp.py", *d)
    else:
        print("[FAIL] build_all: generated files still change after 3 passes")
        return 1
    step("6 verify dist", "build_and_stamp.py", *d, "--verify")
    step("7 consistency", "check_build_consistency.py", *d, *(["--strict-home"] if a.strict_home else []))
    print("\n[OK] build_all: manifest, status page, category pages, README and dist agree")
    return 0


if __name__ == "__main__":
    sys.exit(main())
