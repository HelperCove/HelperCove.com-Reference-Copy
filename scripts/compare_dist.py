#!/usr/bin/env python3
"""T27: compare a freshly built dist repo with the published Download Copy. Exit 1 on drift.

  python -I scripts/compare_dist.py BUILT_DIST_REPO DOWNLOAD_COPY_REPO

Compared: every file under dist/ (byte for byte) and manifests/tools.json (all fields).
dist/status.html must exist in both and is compared byte for byte after only its date fields are normalized
(the "Generated on DATE" text, the per-row build-date cells, and the stamp, which changes with those dates).
Left out on purpose in tools.json: built_at / updated_at (they change with the day of the build, not the sources),
and size_gzip_bytes (the gzip byte count differs a little between zlib and zlib-ng, so between Python builds;
build_and_stamp.py --verify already allows 3% on it). The gzip size cell on the status page is masked for the same reason.
"""
import re
import json
import os
import sys

NORMALIZED_FILES = {"dist/status.html"}
SKIP_FIELDS = {"built_at", "updated_at", "size_gzip_bytes"}


def files(repo):
    out = {}
    root = os.path.join(repo, "dist")
    for d, _, names in os.walk(root):
        for n in names:
            p = os.path.join(d, n)
            rel = "dist/" + os.path.relpath(p, root).replace("\\", "/")
            out[rel] = p
    return out


DATE = r"\d{4}-\d{2}-\d{2}"


def normalized(path):
    """status page bytes with only the build date text and the stamp replaced by fixed markers."""
    with open(path, "rb") as fh:
        b = fh.read()
    b = re.sub(rb"(Generated on )" + DATE.encode() + rb"( \(UTC\))", rb"\1@DATE@\2", b)
    b = re.sub(rb"(<td>)" + DATE.encode() + rb"(</td></tr>)", rb"\1@DATE@\2", b)
    b = re.sub(rb"(SHA-256 \(dist\):\s*)[0-9a-f]{64}", rb"\1@STAMP@", b)
    # gzip size cell (the size cell right before the SHA-256 cell): zlib vs zlib-ng differ a little, see the docstring
    b = re.sub(rb'(<td class="num">)[\d,]+(</td><td><code class="sha">)', rb"\1@GZIP@\2", b)
    return b


def content(rel, path):
    if rel in NORMALIZED_FILES:
        return normalized(path)
    with open(path, "rb") as fh:
        return fh.read()


def strip(o):
    if isinstance(o, dict):
        return {k: strip(v) for k, v in o.items() if k not in SKIP_FIELDS}
    if isinstance(o, list):
        return [strip(v) for v in o]
    return o


def compare(built, published):
    bad = []
    a, b = files(built), files(published)
    for rel in sorted(NORMALIZED_FILES):
        for label, d in (("built", a), ("published", b)):
            if rel not in d:
                bad.append(f"{rel}: missing in the {label} copy (required)")
    for rel in sorted(set(a) | set(b)):
        if rel in NORMALIZED_FILES and (rel not in a or rel not in b):
            continue  # already reported as required
        if rel not in b:
            bad.append(f"{rel}: built, but not in the Download Copy")
        elif rel not in a:
            bad.append(f"{rel}: in the Download Copy, but the sources no longer build it")
        elif content(rel, a[rel]) != content(rel, b[rel]):
            bad.append(f"{rel}: differs from the Download Copy")
    try:
        ta = {t["slug"]: strip(t) for t in json.load(open(os.path.join(built, "manifests", "tools.json"), encoding="utf-8"))["tools"]}
        tb = {t["slug"]: strip(t) for t in json.load(open(os.path.join(published, "manifests", "tools.json"), encoding="utf-8"))["tools"]}
    except (OSError, ValueError, KeyError) as exc:
        return bad + [f"tools.json unreadable: {exc}"]
    for slug in sorted(set(ta) | set(tb)):
        if ta.get(slug) != tb.get(slug):
            bad.append(f"manifests/tools.json: '{slug}' differs from the Download Copy")
    return bad


def main(argv):
    if len(argv) != 2:
        print(__doc__)
        return 2
    bad = compare(argv[0], argv[1])
    for line in bad[:60]:
        print("[FAIL] " + line)
    if bad:
        print(f"[FAIL] drift: {len(bad)} difference(s) between the fresh build and the Download Copy")
        return 1
    print("[OK] no drift: the fresh build matches the Download Copy dist and tools.json")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
