#!/usr/bin/env python3
"""T26/T51: fill the numbers in README.md from manifests/tools.json and src/index.html, so no count is typed by hand.

README holds markers like  <!--hc:listed-->122<!--/hc-->  . This script rewrites the text between each marker pair.
Run  : python -I scripts/generate_readme_counts.py          (rewrite README.md)
Check: python -I scripts/generate_readme_counts.py --check  (exit 1 if README.md is stale; writes nothing)
Keys : listed   tools listed on the home page (src/index.html)
       total    tools in manifests/tools.json
       passing / unsigned   tools with status PASSING / not PASSING
       p0 p1 p2 listed tools per CSP profile;  nonet = listed tools with connect-src 'none' (P0 + P2)
Order: run it AFTER build_and_stamp.py (scripts/build_all.py does this).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
README = ROOT / "README.md"
LI_RE = re.compile(r'<li data-name="[^"]*"><a href="([a-z0-9-]+)[.]html">')
MARK_RE = re.compile(r"<!--hc:([a-z0-9_]+)-->(.*?)<!--/hc-->", re.S)


def facts():
    tools = json.loads((ROOT / "manifests" / "tools.json").read_text(encoding="utf-8"))["tools"]
    listed = set(LI_RE.findall((ROOT / "src" / "index.html").read_text(encoding="utf-8")))
    by = {t["slug"]: t for t in tools}
    prof = {p: sum(1 for s in listed if by.get(s, {}).get("csp_profile") == p) for p in ("P0", "P1", "P2")}
    passing = sum(1 for t in tools if t.get("status") == "PASSING")
    return {"listed": len(listed), "total": len(tools), "passing": passing, "unsigned": len(tools) - passing,
            "p0": prof["P0"], "p1": prof["P1"], "p2": prof["P2"], "nonet": prof["P0"] + prof["P2"]}


def render(text, f):
    unknown = [k for k, _ in MARK_RE.findall(text) if k not in f]
    if unknown:
        raise SystemExit("[FAIL] README has unknown count marker(s): " + ", ".join(sorted(set(unknown))))
    return MARK_RE.sub(lambda m: f"<!--hc:{m.group(1)}-->{f[m.group(1)]}<!--/hc-->", text)


def main(argv):
    f = facts()
    raw = README.read_bytes().decode("utf-8")
    nl = "\r\n" if "\r\n" in raw else "\n"
    new = render(raw, f)
    if "--check" in argv:
        if new != raw:
            print("[FAIL] README.md counts are stale; run python -I scripts/generate_readme_counts.py")
            return 1
        print("[OK] README.md counts match manifests/tools.json and src/index.html", f)
        return 0
    if new != raw:
        README.write_bytes(new.encode("utf-8"))
    print(f"[OK] README.md counts {'updated' if new != raw else 'already current'}: {f}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
