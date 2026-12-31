#!/usr/bin/env python3
"""Write the "Audit Receipt" lines at the top of each src page from the real sign-off records.

Tools      : names, dates and verdicts come from reports/<slug>.json ("signers" and "findings").
Site pages : no receipt covers their current build, and the header says so.
Templates  : left alone (they are meant to hold placeholders).

The header is part of the stamped file and the receipt holds that stamp, so the header can only show the full review.
Later re-sign-offs are in reports/<slug>.json and audit/<slug>/AUDIT.md, and the header says that.

Run  : python -I scripts/fill_receipt_headers.py
Check: python -I scripts/fill_receipt_headers.py --check   (exit 1 if a header is out of date; writes nothing)
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOCK_RE = re.compile(r"Audit Receipt:.*?(?=\n *SHA-256 \(dist\):)", re.S)
ROLES = [("builder_annotator", "Builder+Annotator:"), ("lead", "Lead:"), ("security", "Security:"), ("qa", "QA:"),
         ("final", "Final sign-off:")]
SITE_BLOCK = ("Audit Receipt:    none. This is a site page, not a tool, so it has no signed receipt for this build.\n"
              "  Checked by the build gate (stamp, security policy, accessibility, links and content).")


def tool_block(slug, rec):
    lines = [f"Audit Receipt:    from reports/{slug}.json (full review). Later re-sign-offs are listed there."]
    for key, label in ROLES:
        s = rec["signers"].get(key) or {}
        parts = [str(s.get(k) or "not recorded") for k in ("model", "date", "verdict", "report")]
        lines.append("  " + label.ljust(19) + "  ".join(parts).replace("--", "- -"))
    f = rec.get("findings") or {}
    lines.append(f"  Findings: {f.get('total', 'not recorded')} / fixed {f.get('fixed', 'not recorded')} / "
                 f"accepted {f.get('accepted', 'not recorded')}    Fix rounds: {f.get('fix_rounds', 'not recorded')}    "
                 f"Big 5: {rec.get('big_5_tests', 'not recorded')}    Fallback: {rec.get('fallback_tests', 'not recorded')}")
    return "\n".join(lines)


def main():
    check = "--check" in sys.argv
    stale = []
    tools = {t["slug"] for t in json.loads((ROOT / "manifests" / "tools.json").read_text(encoding="utf-8"))["tools"]}
    for page in sorted((ROOT / "src").glob("*.html")):
        slug = page.stem
        if slug.startswith("template-"):
            continue
        raw = page.read_bytes().decode("utf-8")
        eol = "\r\n" if "\r\n" in raw else "\n"
        text = raw.replace("\r\n", "\n")
        end = text.lower().index("<!doctype")
        rep = ROOT / "reports" / f"{slug}.json"
        if slug in tools and not rep.is_file():
            raise SystemExit(f"[FAIL] {slug}: tool has no receipt reports/{slug}.json")
        block = tool_block(slug, json.loads(rep.read_text(encoding="utf-8"))) if slug in tools else SITE_BLOCK
        head, n = BLOCK_RE.subn(lambda _m: block, text[:end], count=1)
        if n != 1:
            raise SystemExit(f"[FAIL] {page.name}: no Audit Receipt block in the header")
        if head != text[:end]:
            stale.append(slug)
            if not check:
                page.write_bytes((head + text[end:]).replace("\n", eol).encode("utf-8"))
    if check and stale:
        print(f"[FAIL] {len(stale)} header(s) do not match the receipts: {', '.join(stale[:8])}")
        return 1
    print(f"[OK] receipt headers: {len(stale)} updated" if not check else "[OK] receipt headers match reports/*.json")
    return 0


if __name__ == "__main__":
    sys.exit(main())
