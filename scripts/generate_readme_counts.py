#!/usr/bin/env python3
"""T26/T51: fill the numbers in README.md from manifests/tools.json and src/index.html, so no count is typed by hand.

README holds markers like  <!--hc:listed-->138<!--/hc-->  . This script rewrites the text between each marker pair.
Run  : python -I scripts/generate_readme_counts.py          (rewrite README.md, and the Download Copy README when present)
Check: python -I scripts/generate_readme_counts.py --check  (exit 1 if either README is stale; writes nothing)
Keys : listed   tools listed on the home page (src/index.html)
       total    tools in manifests/tools.json
       passing / unsigned   tools with status PASSING / not PASSING
       p0 p1 p2 listed tools per CSP profile;  nonet = listed tools with connect-src 'none' (P0 + P2)
       site_pages  site pages in src/ (not tools, not templates);  pages = total + site_pages
Download Copy README (T51): it has no markers, so its sentences are rewritten by pattern ("122 tool pages", the badge
count, the security-profile counts and the PASSING sentence). It is written only when the sibling Download Copy repo is
present (or HC_DL_README gives another path); the Reference Copy's own CI has no sibling, so it is skipped there.
Order: run it AFTER build_and_stamp.py (scripts/build_all.py does this).
"""
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
README = ROOT / "README.md"
LI_RE = re.compile(r'<li data-name="[^"]*"><a href="([a-z0-9-]+)[.]html">')
MARK_RE = re.compile(r"<!--hc:([a-z0-9_]+)-->(.*?)<!--/hc-->", re.S)


def dl_readme_path():
    p = os.environ.get("HC_DL_README")
    if p:
        return Path(p) if Path(p).is_file() else None
    p = ROOT.parent / "HelperCove.com-Download-Copy" / "README.md"
    return p if p.is_file() else None


def facts():
    tools = json.loads((ROOT / "manifests" / "tools.json").read_text(encoding="utf-8"))["tools"]
    listed = set(LI_RE.findall((ROOT / "src" / "index.html").read_text(encoding="utf-8")))
    by = {t["slug"]: t for t in tools}
    prof = {p: sum(1 for s in listed if by.get(s, {}).get("csp_profile") == p) for p in ("P0", "P1", "P2")}
    passing = sum(1 for t in tools if t.get("status") == "PASSING")
    site_pages = sum(1 for f in (ROOT / "src").glob("*.html")
                     if f.stem not in by and not f.name.startswith("template-"))
    return {"listed": len(listed), "total": len(tools), "passing": passing, "unsigned": len(tools) - passing,
            "p0": prof["P0"], "p1": prof["P1"], "p2": prof["P2"], "nonet": prof["P0"] + prof["P2"],
            "site_pages": site_pages, "pages": len(tools) + site_pages}


def render(text, f):
    unknown = [k for k, _ in MARK_RE.findall(text) if k not in f]
    if unknown:
        raise SystemExit("[FAIL] README has unknown count marker(s): " + ", ".join(sorted(set(unknown))))
    new = MARK_RE.sub(lambda m: f"<!--hc:{m.group(1)}-->{f[m.group(1)]}<!--/hc-->", text)
    missing = [k for k in ("listed", "total", "passing", "unsigned", "p0", "p1", "p2", "nonet") if f"<!--hc:{k}-->" not in text]
    return new, missing


def render_dl(text, f):
    """T51: rewrite the typed counts in the Download Copy README from the same facts."""
    status = (f"All {f['total']} tools show `PASSING` status." if f["unsigned"] == 0 else
              f"{f['passing']} tools show `PASSING` status and {f['unsigned']} are `BUILT-NOT-SIGNED` (not yet signed).")
    new = text
    new, n1 = re.subn(r"\*\*\d+ tool pages and \d+ site pages\*\*", f"**{f['total']} tool pages and {f['site_pages']} site pages**", new)
    new, n2 = re.subn(r"tools-\d+%20published", f"tools-{f['total']}%20published", new)
    new, n3 = re.subn(r"Security profiles: \d+ pages are \*\*P0\*\*.*", 
                      f"Security profiles: {f['p0']} pages are **P0** (no AI, no network), {f['p2']} are **P2** "
                      f"(no AI; WASM or workers allowed, still no network), and {f['p1']} are **P1** (small local AI "
                      f"model; each has a no-AI twin). {status}", new)
    missing = []
    if not n1:
        missing.append("**N tool pages and M site pages**")
    if not n2:
        missing.append("tools-N%20published badge")
    if not n3:
        missing.append("Security profiles: ... sentence")
    return new, missing


def check_text(path, raw, new, missing, label):
    bad = []
    if missing:
        bad.append(f"{label}: count pattern(s) not found: {', '.join(missing)}")
    if new != raw and not missing:
        bad.append(f"{label}: counts are stale; run python -I scripts/generate_readme_counts.py")
    return bad


def main(argv):
    f = facts()
    raw = README.read_bytes().decode("utf-8")
    new, missing = render(raw, f)
    bad = check_text(README, raw, new, missing, "README.md")
    dl = dl_readme_path()
    dl_raw = dl_new = None
    dl_missing = []
    if dl is not None:
        dl_raw = dl.read_bytes().decode("utf-8")
        dl_new, dl_missing = render_dl(dl_raw, f)
        bad += check_text(dl, dl_raw, dl_new, dl_missing, str(dl))
    if "--check" in argv:
        for b in bad:
            print("[FAIL] " + b)
        if bad:
            return 1
        extra = " and the Download Copy README" if dl is not None else ""
        print("[OK] README.md counts match manifests/tools.json and src/index.html" + extra, f)
        return 0
    nl = "\r\n" if "\r\n" in raw else "\n"
    if new != raw:
        README.write_bytes(new.encode("utf-8"))
    msg = f"[OK] README.md counts {'updated' if new != raw else 'already current'}: {f}"
    if dl is not None:
        dnl = "\r\n" if "\r\n" in dl_raw else "\n"
        if dl_new != dl_raw:
            dl.write_bytes(dl_new.encode("utf-8"))
        msg += f"; Download Copy README {'updated' if dl_new != dl_raw else 'already current'}"
    print(msg)
    return 1 if missing or dl_missing else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
