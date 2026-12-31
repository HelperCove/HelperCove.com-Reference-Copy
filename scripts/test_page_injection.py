#!/usr/bin/env python3
"""T24 tests: hosted page injection in scripts/build_deploy.py uses real tag positions, logs link rewrites, fails clearly.

Run: python -I scripts/test_page_injection.py
"""
import importlib.util
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_spec = importlib.util.spec_from_file_location("bd", os.path.join(ROOT, "scripts", "build_deploy.py"))
bd = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(bd)

CSP = ("default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
       "img-src 'self' data: blob:; font-src 'none'; connect-src 'none'")


def page(head_extra="", body_extra=""):
    return (f'<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="{CSP}">{head_extra}'
            f'<title>t</title></head><body><a class="brand" href="/"><svg></svg></a>{body_extra}</body></html>')


class Injection(unittest.TestCase):
    def test_plain_page_gets_each_piece_once_in_the_right_place(self):
        out = bd.hosted_page(page(), "x")
        self.assertEqual(out.count(bd.PWA_HEAD), 1)
        self.assertEqual(out.count(bd.PWA_SCRIPT), 1)
        self.assertTrue(out.index("<head>") + len("<head>") == out.index(bd.LIGHT_HEAD))
        self.assertIn(bd.PWA_HEAD + "</head>", out)
        self.assertIn(bd.PWA_SCRIPT + "</body>", out)
        self.assertIn("manifest-src 'self'", out)

    def test_closing_tag_text_inside_script_is_not_a_tag(self):
        body = "<script>var a = '</head>'; var b = \"</body>\"; var c = '<a class=\"pill\" href=\"q.html\" download=';</script>"
        out = bd.hosted_page(page(body_extra=body), "x")
        self.assertIn(body, out)  # script text untouched, including the fake link
        self.assertEqual(out.count(bd.PWA_HEAD), 1)
        self.assertTrue(out.index("<title>t</title>") < out.index(bd.PWA_HEAD) < out.index("<body>"))  # in the real head
        self.assertTrue(out.index(bd.PWA_SCRIPT) > out.index("</script>"))

    def test_closing_tag_text_inside_comment_is_not_a_tag(self):
        out = bd.hosted_page(page(body_extra="<!-- </body> </head> -->"), "x")
        self.assertIn("<!-- </body> </head> -->", out)
        self.assertEqual(out.count(bd.PWA_SCRIPT), 1)
        self.assertTrue(out.index(bd.PWA_SCRIPT) > out.index("-->"))

    def test_real_pin_links_rewritten_and_logged(self):
        body = ('<a class="pill" href="age-calculator.html" download="x">a</a>'
                '<a class="pill" href="zip-unzip.html" download="y">b</a>')
        log = {}
        out = bd.hosted_page(page(body_extra=body), "x", log)
        self.assertIn('href="/dist/age-calculator.html" download=', out)
        self.assertIn('href="/dist/zip-unzip.html" download=', out)
        self.assertEqual(log["pin_links"][0], 2)
        self.assertIn("age-calculator.html -> /dist/age-calculator.html", log["pin_links"][1])

    def test_index_page_links_not_rewritten(self):
        body = '<a class="pill" href="age-calculator.html" download="x">a</a>'
        out = bd.hosted_page(page(body_extra=body), "index")
        self.assertIn('href="age-calculator.html" download=', out)

    def test_missing_end_tags_fail_clearly(self):
        for broken, word in ((page().replace("</head>", ""), "</head>"), (page().replace("</body>", ""), "</body>")):
            with self.assertRaises(SystemExit) as cm:
                bd.hosted_page(broken, "x")
            self.assertIn(word, str(cm.exception))
            self.assertIn("found 0", str(cm.exception))

    def test_only_script_text_has_the_end_tag_fails(self):
        broken = page().replace("</body>", "<script>var s='</body>';</script>")
        with self.assertRaises(SystemExit) as cm:
            bd.hosted_page(broken, "x")
        self.assertIn("</body>", str(cm.exception))

    def test_two_real_body_end_tags_fail(self):
        with self.assertRaises(SystemExit) as cm:
            bd.hosted_page(page().replace("</html>", "</body></html>"), "x")
        self.assertIn("found 2", str(cm.exception))

    def test_csp_meta_inside_comment_does_not_count(self):
        broken = page().replace("<meta http-equiv", "<!-- <meta http-equiv").replace('">', '"> -->', 1)
        with self.assertRaises(SystemExit) as cm:
            bd.hosted_page(broken, "x")
        self.assertIn("CSP meta", str(cm.exception))


    def test_internal_links_are_clean_but_downloads_and_scripts_are_not_touched(self):
        body = ('<a href="tip-calculator.html">t</a><a href="index.html#pdf">p</a><a href="index.html">h</a>'
                '<a href="https://example.com/x.html">e</a><a href="zip-unzip.html" download="z.html">z</a>'
                "<script>var a = '<a href=\"tip-calculator.html\">';</script>")
        out = bd.hosted_page(page(body_extra=body), "x")
        for want in ('<a href="/tip-calculator">t</a>', '<a href="/#pdf">p</a>', '<a href="/">h</a>', 'href="https://example.com/x.html"',
                     '<a href="zip-unzip.html" download="z.html">', "'<a href=\"tip-calculator.html\">'"):
            self.assertIn(want, out)

    def test_canonical_and_preview_tags(self):
        out = bd.hosted_page(page(head_extra='<meta name="description" content="A &quot;b&quot; &amp; c">'), "tip-calculator")
        self.assertEqual(out.count('<link rel="canonical" href="https://helpercove.com/tip-calculator">'), 1)
        self.assertIn('<meta property="og:description" content="A &quot;b&quot; &amp; c">', out)
        self.assertIn('<meta property="og:title" content="t">', out)
        self.assertIn('href="https://helpercove.com/">', bd.hosted_page(page(), "index"))

    def test_email_marks_only_when_the_page_has_an_address(self):
        out = bd.hosted_page(page(body_extra="<p>hello@helpercove.com</p>"), "x")
        self.assertIn("<body>" + bd.EMAIL_OFF, out)
        self.assertIn(bd.EMAIL_ON + bd.PWA_SCRIPT + "</body>", out)
        self.assertNotIn(bd.EMAIL_OFF, bd.hosted_page(page(), "x"))

    def test_large_embedded_text_is_fast(self):
        import time
        start = time.perf_counter()
        bd.hosted_page(page(body_extra="<script>var x='" + "A" * 3_000_000 + "';</script>"), "x")
        self.assertLess(time.perf_counter() - start, 5)

    def test_sitemap_lists_clean_addresses_home_first(self):
        xml = bd.sitemap_xml(["tip-calculator", "index", "about"])
        self.assertEqual([x.split("</loc>")[0] for x in xml.split("<loc>")[1:]],
                         ["https://helpercove.com/", "https://helpercove.com/about", "https://helpercove.com/tip-calculator"])

    def test_brand_like_markup_inside_script_does_not_break_the_build(self):
        fake = "var t = '<a class=\"brand\" href=\"/\"><svg></svg></a>';"
        body = "<script>" + fake + "</script>"
        out = bd.hosted_page(page(body_extra=body), "x")
        self.assertIn(body, out)  # script text unchanged
        self.assertEqual(out.count(bd.BRAND_IMG), 1)  # the real brand mark (outside the script) is still replaced
        self.assertNotIn('<a class="brand" href="/"><svg></svg></a></body>', out)


if __name__ == "__main__":
    unittest.main(verbosity=2)
