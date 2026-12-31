#!/usr/bin/env python3
"""Generate the 9 category landing pages from src/index.html tool groups.

Output : src/<slug>.html (P0 site pages, design B "Signs"; stamped by build_and_stamp.py; listed in SITE_PAGES)
Run    : python -I scripts/generate_category_pages.py
"""
import datetime as dt
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
INDEX = SRC / "index.html"

# slug, section id on the home page, hue suffix, page title, "more" label, blurb
CATS = [
    ("pdf-tools", "pdf", "pdf", "PDF and documents", "PDF and document tools",
     "Compress, merge, split, convert, sign and protect PDFs. Also convert Word, Excel and PowerPoint files, and turn images into a PDF. Every tool runs in your browser, so your files never leave your device."),
    ("image-tools", "img", "img", "Images and design", "Image and design tools",
     "Compress, resize, convert and edit images. Make logos, collages, QR codes, favicons and more. Every tool runs in your browser, so your files never leave your device."),
    ("audio-video-tools", "av", "av", "Audio and video", "Audio and video tools",
     "Convert, cut, compress and record audio and video. Turn speech into text and text into speech. Every tool runs in your browser, so your files never leave your device."),
    ("writing-tools", "writing", "text", "Writing and text", "Writing and text tools",
     "Check grammar, count words, fix line breaks, clean quotes, and build a resume or email signature. Every tool runs in your browser, so your text never leaves your device."),
    ("code-tools", "code", "code", "Code and data", "Code and data tools",
     "Format and check JSON and XML, encode Base64 or URLs, test regex, make UUIDs or passwords, and convert timestamps. Every tool runs in your browser, so your text never leaves your device."),
    ("study-tools", "study", "study", "Study and school", "Study and school tools",
     "Make flashcards and word puzzles, test your typing speed and work out your GPA. Every tool runs in your browser, so your data never leaves your device."),
    ("money-tools", "money", "money", "Money", "Money tools",
     "Work out loans, mortgages, tax, savings, retirement, pay and tips. Every tool runs in your browser, so your numbers never leave your device."),
    ("math-time-tools", "math", "work", "Math and time", "Math and time tools",
     "Solve fractions, factors and ratios, use timers and date tools, try the scientific and graphing calculator, and convert acceleration, angle, energy, flow, force and frequency units. Every tool runs in your browser, so your numbers never leave your device."),
    ("home-health-tools", "home", "home", "Home and health", "Home and health tools",
     "Health calculators and home project estimators. Every tool runs in your browser, so your numbers never leave your device."),
]

CSS = r"""
    :root{color-scheme:light;--bg:#ffffff;--ink:#111111;--muted:#404040;--line:#111111;--link:#0849b8;--accent:#111111;--on-accent:#ffffff;--focus:#0849b8;--logo-wave:#ffffff;--ok:#0d6330;--err:#a8201a;--warn:#9c3d00;--c-pdf:#a8201a;--on-pdf:#ffffff;--c-img:#0849b8;--on-img:#ffffff;--c-av:#0d6330;--on-av:#ffffff;--c-text:#1f1f1f;--on-text:#ffffff;--c-money:#ffc21a;--on-money:#000000;--c-work:#9c3d00;--on-work:#ffffff;--c-home:#005d66;--on-home:#ffffff;--c-code:#4d5a12;--on-code:#ffffff;--c-study:#9c1f5a;--on-study:#ffffff}
    @media(prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;--bg:#121212;--ink:#ffffff;--muted:#cccccc;--line:#ffffff;--link:#93bbff;--accent:#ffffff;--on-accent:#000000;--focus:#ffc21a;--logo-wave:#000000;--ok:#74dd93;--err:#ff9a92;--warn:#ffc21a;--c-pdf:#ff9a92;--on-pdf:#000000;--c-img:#93bbff;--on-img:#000000;--c-av:#74dd93;--on-av:#000000;--c-text:#e8e8e8;--on-text:#000000;--c-money:#ffc21a;--on-money:#000000;--c-work:#ffa566;--on-work:#000000;--c-home:#63d6e0;--on-home:#000000;--c-code:#d0e07f;--on-code:#000000;--c-study:#ffa0c8;--on-study:#000000}}
    :root[data-theme=dark]{color-scheme:dark;--bg:#121212;--ink:#ffffff;--muted:#cccccc;--line:#ffffff;--link:#93bbff;--accent:#ffffff;--on-accent:#000000;--focus:#ffc21a;--logo-wave:#000000;--ok:#74dd93;--err:#ff9a92;--warn:#ffc21a;--c-pdf:#ff9a92;--on-pdf:#000000;--c-img:#93bbff;--on-img:#000000;--c-av:#74dd93;--on-av:#000000;--c-text:#e8e8e8;--on-text:#000000;--c-money:#ffc21a;--on-money:#000000;--c-work:#ffa566;--on-work:#000000;--c-home:#63d6e0;--on-home:#000000;--c-code:#d0e07f;--on-code:#000000;--c-study:#ffa0c8;--on-study:#000000}
    :root{--body:"Segoe UI",system-ui,-apple-system,Roboto,sans-serif;--display:"Segoe UI Variable Display","Segoe UI",system-ui,-apple-system,Roboto,sans-serif;--r:14px;--bw:2px;--max:1120px}
    .hue-pdf{--hue:var(--c-pdf);--on-hue:var(--on-pdf)}
    .hue-img{--hue:var(--c-img);--on-hue:var(--on-img)}
    .hue-av{--hue:var(--c-av);--on-hue:var(--on-av)}
    .hue-text{--hue:var(--c-text);--on-hue:var(--on-text)}
    .hue-money{--hue:var(--c-money);--on-hue:var(--on-money)}
    .hue-work{--hue:var(--c-work);--on-hue:var(--on-work)}
    .hue-home{--hue:var(--c-home);--on-hue:var(--on-home)}
    .hue-code{--hue:var(--c-code);--on-hue:var(--on-code)}
    .hue-study{--hue:var(--c-study);--on-hue:var(--on-study)}
    *,*::before,*::after{box-sizing:border-box}
    [hidden]{display:none!important}
    html{-webkit-text-size-adjust:100%}
    body{margin:0;background:var(--bg);color:var(--ink);font:1rem/1.55 var(--body);overflow-wrap:break-word}
    a{color:var(--link);text-underline-offset:.18em}
    h1,h2,h3{font-family:var(--display);line-height:1.15;margin:0 0 .5em;text-wrap:balance}
    h1{font-weight:900;letter-spacing:-.02em}
    h2{font-weight:800;font-size:1.45rem;margin-top:1.6em}
    h3{font-weight:800;font-size:1.15rem;margin-top:1.2em}
    button{font:inherit;color:var(--ink);background:var(--bg);border:var(--bw) solid var(--line);border-radius:var(--r);min-height:44px;cursor:pointer;padding:.5rem 1rem;font-weight:700;border-radius:28px}
    button:hover,summary:hover{text-decoration:underline;text-underline-offset:.2em}
    :focus-visible{outline:3px solid var(--focus);outline-offset:2px}
    .skip{position:absolute;left:8px;top:-90px;background:var(--bg);color:var(--ink);border:3px solid var(--ink);padding:.6rem 1rem;z-index:9;font-weight:700}
    .skip:focus{top:8px}
    .wrap{width:100%;max-width:var(--max);margin:0 auto;padding-inline:16px}
    .head{border-bottom:2px solid var(--line)}
    .head .wrap{display:flex;align-items:center;gap:.5rem .9rem;flex-wrap:wrap;padding-block:12px}
    .brand{display:flex;align-items:center;min-height:44px;gap:.55rem;font:800 1.3rem/1 var(--display);color:inherit;text-decoration:none;margin-right:auto}
    @media(max-width:420px){.head .wrap{gap:8px}.brand{font-size:1.1rem;gap:.35rem}.brand svg{width:26px;height:26px}.head button{padding-inline:.6rem}}
    .band{background:var(--hue);color:var(--on-hue);padding-block:24px;margin-bottom:24px}
    .band h1{margin:0 0 .2em;font-size:clamp(1.9rem,6vw,2.8rem)}
    .band p{margin:0;font-size:1.05rem;max-width:70ch}
    .prose{max-width:72ch}
    .prose p,.prose li{font-size:1.02rem}
    .note{color:var(--muted);font-size:.92rem}
    .signoff{font-weight:600;margin:0 0 12px;max-width:72ch}
    .sites{display:flex;flex-wrap:wrap;gap:.4rem .9rem;margin:0 0 14px;padding:0;list-style:none}
    details{border:var(--bw) solid var(--line);border-radius:var(--r);margin-bottom:10px}
    summary{cursor:pointer;padding:.75rem .9rem;font-weight:700;min-height:44px}
    details>p{margin:0;padding:0 .9rem .9rem;max-width:72ch}
    .foot{margin-top:40px;padding-block:24px 32px;border-top:var(--bw) solid var(--line)}
    .signs{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:0 0 28px}
    .signs a{display:flex;align-items:center;min-height:44px;padding:.3rem 1rem;border-radius:22px;background:var(--hue);color:var(--on-hue);font-weight:700;text-decoration:none}
    .signs a:hover{text-decoration:underline}
    .signs a[aria-current=page]{outline:3px solid var(--line);outline-offset:2px}
    .toollist{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr))}
    .toollist li{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:0 .4rem;border:var(--bw) solid var(--line);border-radius:10px;padding:.55rem .8rem}
    .toollist a{font-weight:700;flex:1 1 auto;min-width:0}
    .toollist .sz{color:var(--muted);font-size:.85rem;font-weight:600;max-width:8.5rem;text-align:right}
    .toollist .what{grid-column:1/-1;color:var(--muted);font-size:.92rem}
    @media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
"""

PAGE = """<!--
================================================================================
ZONE 1: METADATA & AUDIT RECEIPT (HelperCove v2)
Tool Name:        @@TITLE@@ (category page)
Tool Slug:        @@SLUG@@   (site page; generated from src/index.html by scripts/generate_category_pages.py)
Version:          2.0.0
License:          GNU AGPL-3.0 (Public Utility - Zero Ads, Zero Tracking)
Formula/Source:   Category landing page (generated from the home page tool groups)
CSP profile:      P0 (connect-src 'none')
Model(s):         none
Audit Receipt:    none. This is a site page, not a tool, so it has no signed receipt for this build.
  Checked by the build gate (stamp, security policy, accessibility, links and content).
SHA-256 (dist):   PENDING_STAMP
================================================================================
-->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';">
  <title>@@TITLE@@ - Free tools - HelperCove</title>
  <meta name="description" content="@@BLURB@@">
  <style>@@CSS@@  </style>
</head>
<body class="site hue-@@HUE@@">
  <!-- ===== ZONE 2 START: Markup ===== -->
  <a class="skip" href="#main">Skip to content</a>
  <header class="head"><div class="wrap">
    <a class="brand" href="index.html"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><rect x="1" y="1" width="30" height="30" rx="7" fill="currentColor"/><path d="M7 21c3-8 7-8 9-2s6 6 9-3" fill="none" stroke="var(--logo-wave)" stroke-width="3" stroke-linecap="round"/></svg><span>HelperCove</span></a>
    <button type="button" id="themeBtn" aria-label="Switch to dark theme"><span id="themeLabel">Dark</span></button>
  </div></header>
  <div class="band" role="region" aria-label="Page heading"><div class="wrap">
    <!-- [SEC:heading] one H1 in the band -->
    <h1>@@TITLE@@</h1>
    <p>@@BLURB@@</p>
  </div></div>
  <main id="main" class="wrap" tabindex="-1">
    <div class="prose">
      <p class="note">Last updated: @@DATE@@</p>
      <h2 id="tools">All @@COUNT@@ @@MORE@@</h2>
      <ul class="toollist">
@@ITEMS@@
      </ul>
      <p class="note">Looking for something else? <a href="index.html">See all @@TOTAL@@ tools</a> and use the search box on the home page, or pick another category below.</p>
      <h2 id="categories">Other categories</h2>
      <ul class="signs" aria-label="Categories">
@@CATNAV@@
      </ul>
      <h2 id="about">About HelperCove</h2>
      <p>Every HelperCove tool runs in your browser, so your files and inputs stay on your device. There are no ads, no accounts and no trackers. Read the <a href="about.html">About page</a> and the <a href="privacy.html">Privacy page</a>.</p>
      <p class="note">See the <a href="status.html">Status page</a> for sizes, stamps and security profiles of every tool.</p>
    </div>
  </main>
  <!-- [SEC:footer] site-links list + two closed details; outside main -->
  <footer class="foot"><div class="wrap">
    <p class="signoff">HelperCove — Private, browser-based tools made to help. Your files and browsing always stay yours.</p>
    <ul class="sites" aria-label="Site pages">
      <li><a href="about.html">About</a></li>
      <li><a href="privacy.html">Privacy</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li><a href="terms.html">Terms</a></li>
      <li><a href="status.html">Status</a></li>
      <li><a href="sponsors.html">Sponsors</a></li>
    </ul>
    <p class="note">Running v2.0.0 &mdash; Last updated: @@DATE@@. Check helpercove.com for updates.</p>
    <details><summary>Verify privacy</summary><p>Press F12, open the Network tab, then reload this page. You will see no requests after the page loads, because its security policy blocks network connections. Your files and inputs are never uploaded. No ads, no accounts, no tracking.</p></details>
    <details><summary>Support HelperCove (optional, no ads)</summary><p>This tool is free public utility software. If it saved you time, you can support ongoing audits on <a href="https://ko-fi.com/helpercove" rel="noopener noreferrer">Ko-fi</a>, <a href="https://github.com/sponsors/HelperCove" rel="noopener noreferrer">GitHub Sponsors</a>, or <a href="https://opencollective.com/helpercove" rel="noopener noreferrer">Open Collective</a>. No popups, no account walls.</p></details>
  </div></footer>
  <!-- ===== ZONE 2 END ===== -->
  <script>
    "use strict";
    /* ===== ZONE 4 START: DOM Controller ===== */
    // [SEC:theme]
    /**
     * Theme button: follows the system theme, flips data-theme on <html>, label names the theme you would switch to. Memory only (no storage).
     * @returns {void}
     */
    (function () {
      const root = document.documentElement;
      const btn = document.getElementById("themeBtn");
      const label = document.getElementById("themeLabel");
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      function isDark() {
        return root.dataset.theme ? root.dataset.theme === "dark" : mq.matches;
      }
      function paint() {
        label.textContent = isDark() ? "Light" : "Dark";
        btn.setAttribute("aria-label", "Switch to " + (isDark() ? "light" : "dark") + " theme");
      }
      btn.addEventListener("click", function () {
        root.dataset.theme = isDark() ? "light" : "dark";
        paint();
      });
      if (mq.addEventListener) mq.addEventListener("change", paint);
      paint();
    })();
    /* ===== ZONE 4 END ===== */
  </script>
</body>
</html>
"""


def what_it_does(slug):
    """First sentence of the tool page's own description, so the list text never drifts from the page."""
    head = (SRC / f"{slug}.html").read_text(encoding="utf-8").split("<style", 1)[0]
    m = re.search(r'<meta name="description" content="([^"]*)"', head)
    if not m:
        raise SystemExit(f"[FAIL] {slug}.html has no meta description")
    text = html.unescape(m.group(1))
    return html.escape(re.split(r"(?<=[.!?])\s+(?=[A-Z])", text)[0], quote=False)


def section_tools(index_html, sid):
    m = re.search(r'<section[^>]*id="%s"[^>]*>(.*?)</section>' % re.escape(sid), index_html, re.S)
    if not m:
        raise SystemExit("[FAIL] section not found: " + sid)
    body = m.group(1)
    items = re.findall(r'<li data-name="[^"]*"><a href="[a-z0-9-]+\.html">[^<]*</a> <span class="sz">[^<]*</span></li>', body)
    out = []
    for it in items:
        inner = re.sub(r'^<li data-name="[^"]*">', "", it)
        inner = inner[:-len("</li>")]
        slug = re.search(r'href="([a-z0-9-]+)\.html"', inner).group(1)
        out.append("        <li>" + inner + '<span class="what">' + what_it_does(slug) + "</span></li>")
    return out


def main():
    index_html = INDEX.read_text(encoding="utf-8")
    date = dt.datetime.now(dt.timezone.utc).date().isoformat()
    listed = len(re.findall(r'<li data-name="[^"]*"><a href="[a-z0-9-]+\.html">', index_html))  # T26: no hard-coded tool count
    total = 0
    for slug, sid, hue, title, more, blurb in CATS:
        items = section_tools(index_html, sid)
        if not items:
            raise SystemExit("[FAIL] no tools in section " + sid)
        total += len(items)
        nav = []
        for s2, _, h2, t2, _, _ in CATS:
            cur = ' aria-current="page"' if s2 == slug else ""
            nav.append(f'        <li class="hue-{h2}"><a href="{s2}.html"{cur}>{t2}</a></li>')
        def render(day):
            return (PAGE
                    .replace("@@CSS@@", CSS)
                    .replace("@@TITLE@@", title)
                    .replace("@@SLUG@@", slug)
                    .replace("@@HUE@@", hue)
                    .replace("@@BLURB@@", blurb)
                    .replace("@@MORE@@", more)
                    .replace("@@COUNT@@", str(len(items)))
                    .replace("@@TOTAL@@", str(listed))
                    .replace("@@ITEMS@@", "\n".join(items))
                    .replace("@@CATNAV@@", "\n".join(nav))
                    .replace("@@DATE@@", day))
        out = SRC / f"{slug}.html"
        # T26/T27: the date is part of the page. If nothing else changed, keep the file (and its date) as it is, so a
        # rebuild on another day does not change the page, its stamp, or the Download Copy.
        old = out.read_bytes().decode("utf-8").replace("\r\n", "\n") if out.is_file() else ""
        m = re.search(r"Last updated: (\d{4}-\d{2}-\d{2})", old)
        if m and old == render(m.group(1)):
            print(f"[OK] {slug}.html unchanged ({len(items)} tools)")
            continue
        out.write_text(render(date), encoding="utf-8", newline="\n")
        print(f"[OK] {slug}.html ({len(items)} tools)")
    print("[OK] total tools in category pages:", total)
    if total != listed:
        raise SystemExit(f"[FAIL] category pages hold {total} tools but the home page lists {listed}")


if __name__ == "__main__":
    main()
