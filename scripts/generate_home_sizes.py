#!/usr/bin/env python3
"""Write the size labels on the home page tool list from manifests/tools.json, so no size is typed by hand.

A tool with a local AI model also shows the largest model download, for example "237 KB + up to 17 MB model".
Run: python -I scripts/generate_home_sizes.py   (scripts/build_all.py runs it before the category pages, which copy the labels)
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HOME = ROOT / "src" / "index.html"
LI_RE = re.compile(r'(<li data-name="[^"]*"><a href="([a-z0-9-]+)\.html">[^<]*</a> <span class="sz">)([^<]*)(</span></li>)')


def label(n):
    return f"{n / 1048576:.1f} MB" if n >= 1_000_000 else f"{max(1, round(n / 1024))} KB"


def main():
    tools = {t["slug"]: t for t in json.loads((ROOT / "manifests" / "tools.json").read_text(encoding="utf-8"))["tools"]}
    text = HOME.read_bytes().decode("utf-8")
    changed = []

    def fix(m):
        t = tools.get(m.group(2))
        if not t:
            raise SystemExit(f"[FAIL] home page lists {m.group(2)} but manifests/tools.json does not")
        new = label(t["size_raw_bytes"])
        if t.get("model_bytes"):
            new += f" + up to {round(t['model_bytes'] / 1048576)} MB model"
        if new != m.group(3):
            changed.append(m.group(2))
        return m.group(1) + new + m.group(4)

    out = LI_RE.sub(fix, text)
    if out != text:
        HOME.write_bytes(out.encode("utf-8"))
    print(f"[OK] home page sizes: {len(changed)} updated")


if __name__ == "__main__":
    main()
