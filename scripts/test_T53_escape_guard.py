#!/usr/bin/env python3
"""T53 L1 check: every Escape key handler that resets or clears a form must ignore the key inside a form field.

Scans the inline scripts of src/*.html. For each Escape decision (`.key === "Escape"` / `.key !== "Escape"` /
`isPlainEscape(`), it looks at the next 5 lines. If they contain a destructive action (reset/clear/sample) and no
guard (activeElement, isContentEditable, INPUT/TEXTAREA/SELECT tag check, or an explicit field check), it fails.

Run: python -I scripts/test_T53_escape_guard.py [--root DIR]
Exit 0 = every Escape reset is guarded.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
KEY_RE = re.compile(r"""\.key\s*[!=]==?\s*["']Escape["']|\bisPlainEscape\s*\(""")
GUARD_RE = re.compile(
    r"""activeElement|isContentEditable|\^\(INPUT\|TEXTAREA\|SELECT\)\$"""
    r"""|tagName\s*===\s*["'](?:INPUT|TEXTAREA|SELECT)["']"""
    r"""|tag\s*===\s*["'](?:input|textarea|select)["']"""
    r"""|tag\s*!==\s*["'](?:input|textarea|select)["']"""
    r"""|t === el\.""",
    re.I,
)
DESTRUCTIVE_RE = re.compile(
    r"""\b(?:reset\w*|clearAll\w*|handleClear|clearRows|clearWorkspace|applySample|applyDefaults"""
    r"""|handleReset\w*|loadSample)\b"""
    r"""|\$\("reset-btn"\)\.click\(\)|els\["reset-btn"\]\.click\(\)"""
)
SCRIPT_RE = re.compile(r"<script([^>]*)>(.*?)</script>", re.S | re.I)


def js_scripts(html):
    for attrs, body in SCRIPT_RE.findall(html):
        if re.search(r'type\s*=\s*["\'](?!text/javascript|module)', attrs, re.I):
            continue
        if not body.strip():
            continue
        yield body


def violations(text):
    bad = []
    lines = text.splitlines()
    for i, line in enumerate(lines):
        s = line.strip()
        if s.startswith("//") or s.startswith("*") or "function isPlainEscape" in line:
            continue
        if not KEY_RE.search(line):
            continue
        if any("isPlainEscape" in lines[j] and ("function" in lines[j] or "=" in lines[j]) for j in range(max(0, i - 5), i)):
            continue
        if s.startswith('return e.key === "Escape"'):
            continue
        window_lines = [l for l in lines[i:i + 5] if not l.strip().startswith(("*", "//", "/*"))]
        prev = lines[i - 1].strip() if i > 0 else ""
        if prev.startswith("if (") and prev.endswith("return;"):
            window_lines.insert(0, prev)
        window = "\n".join(window_lines)
        if GUARD_RE.search(window):
            continue
        if DESTRUCTIVE_RE.search(window):
            bad.append((i + 1, s[:140]))
    return bad


def main(argv):
    root = ROOT
    if "--root" in argv:
        root = Path(argv[argv.index("--root") + 1])
    src = root / "src"
    if not src.is_dir():
        print("no src directory:", src)
        return 2
    total = 0
    failed = 0
    for path in sorted(src.glob("*.html")):
        problems = []
        for body in js_scripts(path.read_text(encoding="utf-8")):
            problems.extend(violations(body))
        total += 1
        if problems:
            failed += 1
            print("FAIL", path.name)
            for ln, s in problems:
                print(f"  line {ln}: {s}")
    print(f"T53 escape guard: {total} pages checked, {failed} failing")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
