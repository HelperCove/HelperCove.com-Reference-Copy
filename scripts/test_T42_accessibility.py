#!/usr/bin/env python3
"""T42 static accessibility check for src/*.html (WCAG 2.2 AA).

Checks every HTML file under src/ (no external dependencies):
  1. Exactly one <h1> per page.
  2. Heading levels never skip (e.g. h1 -> h3).
  3. No duplicate id attributes.
  4. Every label[for] and aria-labelledby target id exists on the page.
  5. Every active button, role="button", input, select, and textarea has an accessible name.
  6. WCAG 2.5.3 Label in Name: when a button or role="button" has both visible text and aria-label,
     the visible text words must appear in order as whole words inside aria-label.
  7. No visible interactive control nested inside a button or role="button".

Run: python -I scripts/test_T42_accessibility.py [--root DIR]
Exit 0 = all pages pass.
"""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
VOID_TAGS = frozenset({
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
})
HEADING_TAGS = frozenset({"h1", "h2", "h3", "h4", "h5", "h6"})
INTERACTIVE_TAGS = frozenset({"button", "a", "input", "select", "textarea"})
WORD_RE = re.compile(r"[a-z0-9]+")


def normalize_words(text):
    """Return lowercase alphanumeric words from visible or label text."""
    return WORD_RE.findall(text.lower())


def words_appear_in_order(needle, haystack):
    """True when needle words appear as a contiguous whole-word slice inside haystack."""
    if not needle:
        return True
    n = len(needle)
    for i in range(len(haystack) - n + 1):
        if haystack[i:i + n] == needle:
            return True
    return False


class PageAccessibilityParser(HTMLParser):
    """Single-pass static HTML parser collecting accessibility invariants."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = {}
        self.dup_ids = []
        self.headings = []
        self.for_refs = []
        self.labelledby_refs = []
        self.labels_by_for = set()
        self.buttons = []
        self.inputs = []
        self.nested_interactive = []

        self._raw_text_tag = None
        self._stack = []
        self._svg_depth = 0
        self._aria_hidden_depth = 0
        self._label_depth = 0
        self._btn_stack = []

    def handle_starttag(self, tag, attrs):
        self._open_tag(tag, attrs, self_closing=(tag.lower() in VOID_TAGS))

    def handle_startendtag(self, tag, attrs):
        self._open_tag(tag, attrs, self_closing=True)

    def _open_tag(self, tag, attrs, self_closing=False):
        t = tag.lower()
        if self._raw_text_tag is not None:
            return
        if t in ("script", "style"):
            if not self_closing:
                self._raw_text_tag = t
            return

        ad = dict(attrs)
        line = self.getpos()[0]
        is_aria_hidden = ad.get("aria-hidden") == "true"
        is_hidden_attr = "hidden" in ad
        hidden_from_a11y = is_aria_hidden or is_hidden_attr or self._aria_hidden_depth > 0

        if "id" in ad and ad["id"]:
            eid = ad["id"]
            if eid in self.ids:
                self.dup_ids.append((line, eid, self.ids[eid]))
            else:
                self.ids[eid] = line

        if t in HEADING_TAGS and not hidden_from_a11y:
            self.headings.append((line, int(t[1]), ad.get("id", "")))

        if t == "label" and ad.get("for"):
            self.for_refs.append((line, ad["for"]))
            self.labels_by_for.add(ad["for"])

        if ad.get("aria-labelledby"):
            for ref in ad["aria-labelledby"].split():
                self.labelledby_refs.append((line, t, ref))

        if self._btn_stack and t in INTERACTIVE_TAGS and not hidden_from_a11y:
            self.nested_interactive.append((line, t, ad.get("id", ""), self._btn_stack[-1]["id"]))

        is_button = (t == "button") or (ad.get("role") == "button")
        btn_rec = None
        if is_button and not hidden_from_a11y:
            btn_rec = {
                "line": line,
                "tag": t,
                "role": ad.get("role") or "button",
                "id": ad.get("id", ""),
                "aria_label": (ad.get("aria-label") or "").strip(),
                "aria_labelledby": (ad.get("aria-labelledby") or "").strip(),
                "title": (ad.get("title") or "").strip(),
                "text": [],
            }
            self.buttons.append(btn_rec)

        if t in ("input", "select", "textarea"):
            itype = (ad.get("type") or "text").lower() if t == "input" else t
            if itype != "hidden" and not hidden_from_a11y:
                self.inputs.append({
                    "line": line,
                    "tag": t,
                    "type": itype,
                    "id": ad.get("id", ""),
                    "aria_label": (ad.get("aria-label") or "").strip(),
                    "aria_labelledby": (ad.get("aria-labelledby") or "").strip(),
                    "title": (ad.get("title") or "").strip(),
                    "value": (ad.get("value") or "").strip(),
                    "in_label": self._label_depth > 0,
                })

        if not self_closing:
            if t == "svg":
                self._svg_depth += 1
            if is_aria_hidden:
                self._aria_hidden_depth += 1
            if t == "label":
                self._label_depth += 1
            if btn_rec is not None:
                self._btn_stack.append(btn_rec)
            self._stack.append((t, is_aria_hidden, btn_rec is not None))

    def handle_endtag(self, tag):
        t = tag.lower()
        if self._raw_text_tag is not None:
            if t == self._raw_text_tag:
                self._raw_text_tag = None
            return
        if t in VOID_TAGS:
            return
        while self._stack:
            st, was_aria_hidden, was_btn = self._stack.pop()
            if st == "svg" and self._svg_depth > 0:
                self._svg_depth -= 1
            if was_aria_hidden and self._aria_hidden_depth > 0:
                self._aria_hidden_depth -= 1
            if st == "label" and self._label_depth > 0:
                self._label_depth -= 1
            if was_btn and self._btn_stack:
                self._btn_stack.pop()
            if st == t:
                break

    def handle_data(self, data):
        if self._raw_text_tag is not None or self._svg_depth > 0 or self._aria_hidden_depth > 0:
            return
        if self._btn_stack:
            self._btn_stack[-1]["text"].append(data)


def check_html(html_text):
    """Return a list of accessibility violation strings for one HTML document."""
    parser = PageAccessibilityParser()
    parser.feed(html_text)
    parser.close()
    issues = []

    h1_count = sum(1 for _, lvl, _ in parser.headings if lvl == 1)
    if h1_count != 1:
        issues.append(f"expected exactly 1 <h1>, found {h1_count}")

    prev_lvl = 0
    for line, lvl, hid in parser.headings:
        if prev_lvl and lvl > prev_lvl + 1:
            suffix = f" (#{hid})" if hid else ""
            issues.append(f"line {line}: heading level skipped h{prev_lvl} -> h{lvl}{suffix}")
        prev_lvl = lvl

    for line, eid, first_line in parser.dup_ids:
        issues.append(f"line {line}: duplicate id #{eid} (first defined at line {first_line})")

    for line, ref in parser.for_refs:
        if ref not in parser.ids:
            issues.append(f"line {line}: label[for=\"{ref}\"] target id not found")

    for line, tag, ref in parser.labelledby_refs:
        if ref not in parser.ids:
            issues.append(f"line {line}: <{tag} aria-labelledby=\"{ref}\"> target id not found")

    for line, tag, child_id, parent_id in parser.nested_interactive:
        issues.append(
            f"line {line}: interactive <{tag}> (#{child_id}) nested inside button (#{parent_id})"
        )

    for btn in parser.buttons:
        vis_text = " ".join("".join(btn["text"]).split())
        has_name = bool(vis_text or btn["aria_label"] or btn["aria_labelledby"] or btn["title"])
        ident = f"<{btn['tag']}#{btn['id']}>" if btn["id"] else f"<{btn['tag']}>"
        if not has_name:
            issues.append(f"line {btn['line']}: unnamed button {ident}")
            continue
        if vis_text and btn["aria_label"]:
            vis_words = normalize_words(vis_text)
            al_words = normalize_words(btn["aria_label"])
            if vis_words and not words_appear_in_order(vis_words, al_words):
                issues.append(
                    f"line {btn['line']}: Label in Name mismatch on {ident}: "
                    f"visible={vis_text!r} not in aria-label={btn['aria_label']!r}"
                )

    for inp in parser.inputs:
        if inp["type"] in ("submit", "button", "reset") and inp["value"]:
            continue
        has_label = bool(
            inp["in_label"]
            or (inp["id"] and inp["id"] in parser.labels_by_for)
            or inp["aria_label"]
            or inp["aria_labelledby"]
            or inp["title"]
        )
        if not has_label:
            ident = f"<{inp['tag']}[type={inp['type']}]#{inp['id']}>"
            issues.append(f"line {inp['line']}: unnamed form control {ident}")

    return issues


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
        issues = check_html(path.read_text(encoding="utf-8"))
        total += 1
        if issues:
            failed += 1
            print("FAIL", path.name)
            for item in issues:
                print(f"  {item}")

    print(f"T42 accessibility: {total} pages checked, {failed} failing")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
