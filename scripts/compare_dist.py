#!/usr/bin/env python3
"""T27: compare a freshly built dist repo with the published Download Copy. Exit 1 on drift.

  python -I scripts/compare_dist.py BUILT_DIST_REPO DOWNLOAD_COPY_REPO

Compared: every file under dist/ (byte for byte) and manifests/tools.json (all fields).
Left out on purpose, because they change with the day of the build and not with the sources:
  dist/status.html        its text holds the build date ("Generated on ...")
  built_at / updated_at   date fields in tools.json
  sha256_dist, size_raw_bytes, size_gzip_bytes of status are not tools, so they are not in tools.json anyway.
"""
import json
import os
import sys

SKIP_FILES = {"dist/status.html"}
SKIP_FIELDS = {"built_at", "updated_at"}


def files(repo):
    out = {}
    root = os.path.join(repo, "dist")
    for d, _, names in os.walk(root):
        for n in names:
            p = os.path.join(d, n)
            rel = "dist/" + os.path.relpath(p, root).replace("\\", "/")
            if rel not in SKIP_FILES:
                out[rel] = p
    return out


def strip(o):
    if isinstance(o, dict):
        return {k: strip(v) for k, v in o.items() if k not in SKIP_FIELDS}
    if isinstance(o, list):
        return [strip(v) for v in o]
    return o


def compare(built, published):
    bad = []
    a, b = files(built), files(published)
    for rel in sorted(set(a) | set(b)):
        if rel not in b:
            bad.append(f"{rel}: built, but not in the Download Copy")
        elif rel not in a:
            bad.append(f"{rel}: in the Download Copy, but the sources no longer build it")
        elif open(a[rel], "rb").read() != open(b[rel], "rb").read():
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
