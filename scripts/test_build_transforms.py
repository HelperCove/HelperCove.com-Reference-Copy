#!/usr/bin/env python3
"""T23 tests: build transforms in scripts/build_and_stamp.py do not rewrite content.

Run: python -I scripts/test_build_transforms.py
"""
import importlib.util
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_spec = importlib.util.spec_from_file_location("bas", os.path.join(ROOT, "scripts", "build_and_stamp.py"))
bas = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(bas)


def mini(body):
    return bas.minify_html("<!-- r -->\n<html><body>\n" + body + "\n</body></html>")


class Transforms(unittest.TestCase):
    def test_template_literal_indent_and_blank_lines_kept(self):
        out = mini("<script>\n  const t = `a\n    b\n\n    c`;\n</script>")
        self.assertIn("`a\n    b\n\n    c`", out)

    def test_comment_with_line_break_keeps_line_break(self):
        out = mini("<script>\nfunction f(){return/*\n*/42;}\n</script>")
        self.assertNotIn("return 42", out)  # return + newline + 42 is `return;` in JS; must not become `return 42`
        self.assertRegex(out, r"return\s*\n42")

    def test_string_with_tag_gap_inside_script_kept(self):
        out = mini("<script>\nvar s = '</td> <td>';\nvar r = /a  b/;\n</script>")
        self.assertIn("'</td> <td>'", out)
        self.assertIn("/a  b/", out)

    def test_pre_and_textarea_kept(self):
        out = mini("<pre>  a\n\n    b  </pre>\n<textarea>\n   x\n\n   y</textarea>")
        self.assertIn("<pre>  a\n\n    b  </pre>", out)
        self.assertIn("<textarea>\n   x\n\n   y</textarea>", out)

    def test_text_plain_script_kept(self):
        out = mini('<script type="text/plain" id="w">\n  line1\n\n    line2\n</script>')
        self.assertIn('>\n  line1\n\n    line2\n</script>', out)

    def test_markup_gaps_and_code_indent_still_removed(self):
        out = mini("<div>\n   <p>x</p>\n   <p>y</p>\n</div>\n<script>\n    var a = 1;\n\n\n    var b = 2;\n</script>")
        self.assertIn("<div><p>x</p><p>y</p></div>", out)
        self.assertIn("var a = 1;\nvar b = 2;", out)

    def test_only_the_stamp_field_is_replaced(self):
        out = ("<!--\nSHA-256 (dist):   PENDING_STAMP\n-->\n<script>var mark = 'PENDING_STAMP';</script>")
        digest = bas.stamp_of(out)
        final = bas.apply_stamp(out, digest)
        self.assertIn("var mark = 'PENDING_STAMP';", final)
        self.assertIn("SHA-256 (dist):   " + digest, final)
        stamp, pending = bas.unstamp(final)  # the rule --verify uses
        self.assertEqual(stamp, digest)
        self.assertEqual(bas.stamp_of(pending), digest)

    def test_missing_stamp_field_fails(self):
        with self.assertRaises(SystemExit):
            bas.apply_stamp("<html>no field</html>", "0" * 64)


class RegexLiteralAfterParen(unittest.TestCase):
    def test_regex_after_if_paren_stays_intact(self):
        line = "if (true) /[/*]/.test('x'); next();"
        self.assertEqual(bas.strip_js_comments(line), line)

    def test_regex_after_while_for_with_paren(self):
        for kw in ("while", "for", "with"):
            line = kw + " (a) /[/*]/.test('x'); next();"
            self.assertEqual(bas.strip_js_comments(line), line)

    def test_slash_after_other_paren_is_division_and_comment_still_stripped(self):
        self.assertEqual(bas.strip_js_comments("var x = (a + b) / 2; // c\nnext();"), "var x = (a + b) / 2;\nnext();")
        self.assertEqual(bas.strip_js_comments("var y = f(a) / 2 /* c */ / 3;"), "var y = f(a) / 2   / 3;")


if __name__ == "__main__":
    unittest.main(verbosity=2)
