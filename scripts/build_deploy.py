#!/usr/bin/env python3
"""
HelperCove v2 deploy builder (Cloudflare Pages).

Reads  : <dist-repo>/dist/*.html + models/, <dist-repo>/manifests/tools.json, deploy/
Writes : <out>/index.html, <out>/<slug>.html (hosted copies with PWA hooks),
         <out>/dist/ (sealed downloads, unchanged), <out>/models/ (same-origin models),
         <out>/manifest.json, <out>/sw.js, <out>/icon-192.png, <out>/icon-512.png,
         <out>/_headers, <out>/_redirects, <out>/404.html, <out>/favicon.ico, <out>/robots.txt,
         <out>/sitemap.xml (one line per hosted page), <out>/.well-known/security.txt

Hosted copies only (never the sealed /dist/ files): canonical link, link-preview tags, clean internal links
(age-calculator.html -> /age-calculator) and Cloudflare email_off marks around the page body.

_headers and _redirects are instructions for Cloudflare Pages, not pages. A direct upload must send them as their own
form fields when the deployment is created. If they are uploaded as plain assets, no redirect or header works.

Rule (doc 12 section 6A.1): hosted pages get the PWA CSP split (P0/P1/P2 + manifest-src 'self'
+ worker-src 'self' ...); connect-src is unchanged. Downloaded /dist/*.html files keep their
exact stamped CSP and are not edited.

Release gate (T04 / HC-008): the default mode is PRODUCTION. Before anything is written to --out,
every tool in tools.json must be signed: status PASSING, a schema-valid receipt reports/<slug>.json
with final_signoff PASS, and a sha256_dist that matches both tools.json and the dist file on disk.
Any unsigned tool, and any dist page that is neither a tool nor a known site page, fails the release.
--staging skips the gate, builds everything and marks the output as NOT FOR PRODUCTION
(<out>/release.json "mode": "staging", plus a log line).

Clean build (T25): --out must be missing or empty. A non-empty --out is refused; --clean empties it first, but only if it
holds a release.json from an earlier run and is not the dist repo, this repo or the current folder.

Signed release manifest (T22): the last step writes <out>/release-manifest.json (every published file, SHA-256, size, tool status,
release ID) and <out>/release-manifest.sig (Ed25519 with --sign-key, else a hash-only file and a warning). Verify with
scripts/verify_release_manifest.py. See scripts/release_manifest.py for the key model.

Usage: python -I scripts/build_deploy.py --dist-repo PATH --out PATH [--staging] [--clean] [--reports DIR] [--sign-key PATH] [--release-id ID]
"""
import argparse
import hashlib
import html as html_lib
import json
import os
import re
import shutil
import sys

CSP_RE = re.compile(r'(<meta\s+http-equiv="Content-Security-Policy"\s+content=")([^"]*)(")', re.I)
PIN_RE = re.compile(r'<a class="pill" href="([a-z0-9-]+)\.html" download=')
# Hosted pages start in light mode, not the OS theme (owner decision 2026-12-27).
# The page's own theme button still flips to dark: the fake matchMedia result reports light,
# so the page's initTheme picks light and the toggle works as written.
# Two page variants exist: 92 ask matchMedia("(prefers-color-scheme: dark)") and set light when false;
# 11 ask matchMedia("(prefers-color-scheme: light)") and set light when true. Fake both as light.
LIGHT_HEAD = ("<script>document.documentElement.dataset.theme='light';(function(){var mm=window.matchMedia;"
              "if(!mm)return;window.matchMedia=function(q){q=String(q);if(q.indexOf('prefers-color-scheme')!==-1){"
              "return{matches:q.indexOf('light')!==-1,media:q,addEventListener:function(){},removeEventListener:function(){},"
              "addListener:function(){},removeListener:function(){},onchange:null};}return mm.call(window,q);};})();</script>")
# Header brand mark: use the owner icon image instead of the old inline wave SVG (hosted pages only).
BRAND_RE = re.compile(r'(<a class="brand"[^>]*>)\s*<svg\b.*?</svg>', re.S)
RAW_BLOCK_RE = re.compile(r"(<(?:script|style|textarea|pre)\b[^>]*>.*?</(?:script|style|textarea|pre)\s*>)", re.S | re.I)
BRAND_IMG = '<img class="brand-mark" src="/icon-192.png" alt="" width="30" height="30">'
PWA_HEAD = ('<link rel="icon" type="image/png" href="/icon-192.png">'
            '<link rel="apple-touch-icon" href="/icon-192.png">'
            '<link rel="manifest" href="/manifest.json"><meta name="theme-color" content="#111111">'
            '<style>.brand img.brand-mark{width:30px;height:30px;border-radius:7px;flex:none;display:block}'
            '@media(max-width:420px){.brand img.brand-mark{width:26px;height:26px}}</style>')
PWA_SCRIPT = ("<script>if('serviceWorker' in navigator){addEventListener('load',"
              "function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});}</script>")
SITE_URL = "https://helpercove.com"
PAGE_LINK_RE = re.compile(r'(\shref=")([a-z0-9-]+)\.html((?:#[^"]*)?")')
DESC_RE = re.compile(r'<meta\s+name="description"\s+content="([^"]*)"', re.I)
EMAIL_RE = re.compile(r"[A-Za-z0-9]@[A-Za-z0-9-]{1,63}\.[A-Za-z]{2,}")  # starts at one character: no slow scan over embedded libraries
# Cloudflare Email Address Obfuscation leaves the text between these comments alone (Cloudflare docs, Scrape Shield).
EMAIL_OFF, EMAIL_ON = "<!--email_off-->", "<!--/email_off-->"
SHELL = ["/", "/manifest.json", "/icon-192.png", "/icon-512.png"]
# Site pages go in the precache too: the 6 footer pages and the 9 category pages.
# They are small, so offline home -> category -> footer links works after install.
SITE_PRECACHE = ["/about", "/privacy", "/contact", "/terms", "/status", "/sponsors",
                 "/pdf-tools", "/image-tools", "/audio-video-tools", "/writing-tools",
                 "/code-tools", "/study-tools", "/money-tools", "/math-time-tools", "/home-health-tools"]
PRECACHE_MAX_PAGE = 150_000
PRECACHE_MAX_TOTAL = 4_000_000


def load_stamp_module():
    """Load build_and_stamp.py by path (python -I does not put scripts/ on sys.path)."""
    import importlib.util
    here = os.path.dirname(os.path.abspath(__file__))
    spec = importlib.util.spec_from_file_location("build_and_stamp", os.path.join(here, "build_and_stamp.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def load_release_manifest_module():
    import importlib.util
    here = os.path.dirname(os.path.abspath(__file__))
    spec = importlib.util.spec_from_file_location("release_manifest", os.path.join(here, "release_manifest.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def release_problems(dist_src, tools, reports_dir):
    """Return a list of reasons the set is not releasable. Reads only; writes nothing."""
    bas = load_stamp_module()
    allowed_pages = set(bas.SITE_PAGES) | {"index"}
    problems = []
    for slug, t in sorted(tools.items()):
        why = []
        if t.get("status") != "PASSING":
            why.append(f"status is {t.get('status')!r}, not PASSING")
        digest = t.get("sha256_dist")
        rep = os.path.join(reports_dir, slug + ".json")
        if not os.path.isfile(rep):
            why.append("no receipt " + rep.replace(os.sep, "/"))
        else:
            bad = bas.receipt_problems(rep, slug, digest, t.get("csp_profile"), t.get("models", []))
            if bad:
                why.append("receipt fails release rules: " + " | ".join(bad[:4]) + (f" (+{len(bad) - 4} more)" if len(bad) > 4 else ""))
        p = os.path.join(dist_src, slug + ".html")
        if not os.path.isfile(p):
            why.append("dist file missing")
        else:
            txt = open(p, "r", encoding="utf-8").read()
            stamp, pending = bas.unstamp(txt)  # only the one stamp field is set to PENDING_STAMP
            if stamp is None or hashlib.sha256(pending.encode("utf-8")).hexdigest() != digest:
                why.append("dist file hash does not match tools.json")
        if why:
            problems.append(f"{slug}: " + "; ".join(why))
    for fn in sorted(os.listdir(dist_src)):
        if fn.endswith(".html") and fn[:-5] not in tools and fn[:-5] not in allowed_pages:
            problems.append(f"{fn[:-5]}: dist page is not in tools.json and not a known site page")
    return problems


def fail(msg):
    raise SystemExit("[FAIL] " + msg)


def prepare_out(out, clean, protected):
    """T25 clean-build rule: --out must be missing or empty, so a removed tool or old file cannot linger in the
    published folder. A non-empty --out is refused, unless --clean is given AND the folder is a previous deploy
    build (it holds release.json) that is not one of the `protected` folders (dist repo, this repo, cwd) or a parent of them.
    Runs after the release gate, before anything is written."""
    if not os.path.exists(out):
        return
    if not os.path.isdir(out):
        fail(f"--out is not a folder: {out}")
    if not os.listdir(out):
        return
    if not clean:
        fail(f"--out is not empty: {out}. Use an empty folder, or add --clean to rebuild over a previous deploy build")
    real = os.path.realpath(out)
    for pth in protected:
        rp = os.path.realpath(pth)
        if rp == real or rp.startswith(real + os.sep):
            fail(f"--clean refused: {out} is, or contains, {pth}")
    if not os.path.isfile(os.path.join(out, "release.json")):
        fail(f"--clean refused: {out} has no release.json, so it does not look like a previous deploy build")
    for name in os.listdir(out):
        path = os.path.join(out, name)
        shutil.rmtree(path) if os.path.isdir(path) and not os.path.islink(path) else os.remove(path)
    print(f"[CLEAN] emptied {out}")


def hosted_csp(csp):
    parts = [p.strip() for p in csp.strip().rstrip(";").split(";") if p.strip()]
    out, seen_w, seen_m = [], False, False
    for p in parts:
        name, _, val = p.partition(" ")
        if name == "manifest-src":
            out.append("manifest-src 'self'")
            seen_m = True
        elif name == "worker-src":
            out.append("worker-src 'self' blob:" if "blob:" in val else "worker-src 'self'")
            seen_w = True
        else:
            out.append(p)
    if not seen_m:
        out.append("manifest-src 'self'")
    if not seen_w:
        out.append("worker-src 'self'")
    return "; ".join(out)


RAW_TEXT_TAGS = ("script", "style", "textarea", "title")
TAG_START_RE = re.compile(r"<(/?)([A-Za-z][A-Za-z0-9-]*)")


def scan_tags(html):
    """Checked tokenizer (T24). Returns [(name, is_end, start, end)] for every real tag in the page, in order.
    Skips comments, <!doctype>, and the text inside script, style, textarea and title, so a "</body>" or
    "<a class=..." that is only text inside a script is never taken for markup. Quoted attribute values may contain ">"."""
    tags, i, n = [], 0, len(html)
    low = html.lower()
    while True:
        i = html.find("<", i)
        if i < 0:
            return tags
        if html.startswith("<!--", i):
            j = html.find("-->", i + 4)
            i = n if j < 0 else j + 3
            continue
        m = TAG_START_RE.match(html, i)
        if not m:
            if html.startswith(("<!", "<?"), i):  # <!doctype ...>, <?...>
                j = html.find(">", i)
                i = n if j < 0 else j + 1
            else:
                i += 1  # a stray "<" in text
            continue
        j, quote = m.end(), None
        while j < n:
            c = html[j]
            if quote:
                if c == quote:
                    quote = None
            elif c in "\"'":
                quote = c
            elif c == ">":
                break
            j += 1
        if j >= n:
            return tags  # unterminated tag: no further real tags; the caller's "found" checks then fail clearly
        name, is_end = m.group(2).lower(), bool(m.group(1))
        tags.append((name, is_end, i, j + 1))
        i = j + 1
        if not is_end and name in RAW_TEXT_TAGS and html[j - 1] != "/":
            k = low.find("</" + name, i)
            i = n if k < 0 else k  # the next loop reads the closing tag itself


def _one(tags, name, is_end, slug, what):
    found = [t for t in tags if t[0] == name and t[1] == is_end]
    if len(found) != 1:
        fail(f"{slug}: expected exactly 1 real {what} outside script/style/comment text, found {len(found)}")
    return found[0]


def page_url(slug):
    return SITE_URL + ("/" if slug == "index" else "/" + slug)


def clean_link(tag):
    """href="tool.html#x" -> href="/tool#x" and index.html -> /. Download links keep the file name."""
    if re.search(r"\sdownload\b", tag):
        return tag
    return PAGE_LINK_RE.sub(lambda m: m.group(1) + ("/" if m.group(2) == "index" else "/" + m.group(2)) + m.group(3), tag, count=1)


def meta_head(html, slug, tags):
    """Canonical link and link-preview tags, built from the page's own title and description."""
    url = page_url(slug)
    out = f'<link rel="canonical" href="{url}">'
    desc = next((m.group(1) for n, end, s, e in tags if n == "meta" and not end for m in [DESC_RE.search(html[s:e])] if m), None)
    start = next((e for n, end, s, e in tags if n == "title" and not end), None)
    title = html[start:html.index("</title", start)].strip() if start is not None else None
    if not desc or not title:
        return out  # scripts/check_site_quality.py fails the build for a page without them
    q = lambda v: html_lib.escape(html_lib.unescape(v), quote=True)
    return (out + '<meta property="og:type" content="website"><meta property="og:site_name" content="HelperCove">'
            f'<meta property="og:title" content="{q(title)}"><meta property="og:description" content="{q(desc)}">'
            f'<meta property="og:url" content="{url}"><meta property="og:image" content="{SITE_URL}/icon-512.png">'
            '<meta name="twitter:card" content="summary">')


def sitemap_xml(slugs):
    rows = "".join(f"  <url><loc>{page_url(s)}</loc></url>\n" for s in sorted(slugs, key=lambda s: (s != "index", s)))
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + rows + "</urlset>\n")


def hosted_page(html, slug, log=None):
    """Hosted copy of one dist page. Edits are placed at real tag positions found by scan_tags(), then applied
    last-to-first so no offset shifts. log (dict) collects the count and an example of the link rewrite."""
    log = log if log is not None else {}
    tags = scan_tags(html)
    edits = []  # (start, end, new_text)
    csp = [t for t in tags if t[0] == "meta" and not t[1] and CSP_RE.search(html[t[2]:t[3]])]
    if len(csp) != 1:
        fail(f"{slug}: expected exactly 1 real CSP meta tag, found {len(csp)}")
    s0, e0 = csp[0][2], csp[0][3]
    cm = CSP_RE.search(html[s0:e0])
    edits.append((s0 + cm.start(), s0 + cm.end(), cm.group(1) + hosted_csp(cm.group(2)) + cm.group(3)))
    if slug != "index":  # download links: only inside real <a> start tags
        n_pin, example = 0, None
        for name, is_end, s, e in tags:
            if name == "a" and not is_end:
                tag = html[s:e]
                new_tag, k = PIN_RE.subn(lambda mm: f'<a class="pill" href="/dist/{mm.group(1)}.html" download=', tag)
                if k:
                    edits.append((s, e, new_tag))
                    n_pin += k
                    pm = PIN_RE.search(tag)
                    example = example or f"{pm.group(1)}.html -> /dist/{pm.group(1)}.html"
        log["pin_links"] = (n_pin, example)
    for name, is_end, s, e in tags:
        if name == "a" and not is_end and clean_link(html[s:e]) != html[s:e]:
            edits.append((s, e, clean_link(html[s:e])))
    head_open = _one(tags, "head", False, slug, "<head> start tag")
    head_end = _one(tags, "head", True, slug, "</head> end tag")
    body_end = _one(tags, "body", True, slug, "</body> end tag")
    body_open = _one(tags, "body", False, slug, "<body> start tag")
    has_email = bool(EMAIL_RE.search(html, body_open[3], body_end[2]))
    if has_email:
        edits.append((body_open[3], body_open[3], EMAIL_OFF))
    edits.append((body_end[2], body_end[2], (EMAIL_ON if has_email else "") + PWA_SCRIPT))
    edits.append((head_end[2], head_end[2], meta_head(html, slug, tags) + PWA_HEAD))
    edits.append((head_open[3], head_open[3], LIGHT_HEAD))
    for s, e, text in sorted(edits, key=lambda x: (x[0], x[1]), reverse=True):
        html = html[:s] + text + html[e:]
    # brand mark: only in markup, never inside script/style/textarea/pre text (T29-C)
    nb, parts = 0, []
    for k, piece in enumerate(RAW_BLOCK_RE.split(html)):
        if k % 2 == 0:  # even pieces are markup, odd pieces are whole raw-text elements
            piece, c = BRAND_RE.subn(lambda bm: bm.group(1) + BRAND_IMG, piece); nb += c
        parts.append(piece)
    html = "".join(parts)
    if nb != 1:
        fail(f"{slug}: brand mark match count {nb} (expected 1)")
    return html


def make_icons(deploy_src, out):
    """Copy the icon PNGs from deploy/ if present."""
    for name in ("icon-192.png", "icon-512.png"):
        p = os.path.join(deploy_src, name)
        if not os.path.isfile(p):
            fail(f"missing {p}")
        shutil.copyfile(p, os.path.join(out, name))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist-repo", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--staging", action="store_true",
                    help="build everything, including unsigned tools; output is marked NOT FOR PRODUCTION")
    ap.add_argument("--clean", action="store_true",
                    help="if --out holds a previous deploy build (release.json), empty it first. Without this a non-empty --out is refused")
    ap.add_argument("--sign-key", default=None,
                    help="Ed25519 seed file (64 hex characters) kept OUTSIDE the repo; signs release-manifest.json (or env HC_RELEASE_SIGNING_KEY)")
    ap.add_argument("--require-signature", action="store_true", help="fail instead of writing a hash-only (unsigned) release manifest")
    ap.add_argument("--release-id", default=None, help="release ID to use (default: derived from the file hashes), for example the git tag")
    ap.add_argument("--reports", default=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "reports"),
                    help="folder with reports/<slug>.json receipts (default: this repo's reports/)")
    a = ap.parse_args()
    dist_src = os.path.join(a.dist_repo, "dist")
    man_src = os.path.join(a.dist_repo, "manifests", "tools.json")
    deploy_src = "deploy"
    if not os.path.isdir(dist_src):
        fail("dist folder not found: " + dist_src)
    if not os.path.isfile(man_src):
        fail("tools.json not found: " + man_src)
    if not os.path.isdir(deploy_src):
        fail("deploy folder not found: " + os.path.abspath(deploy_src))
    out = a.out
    manifest = json.load(open(man_src, encoding="utf-8"))
    tools = {t["slug"]: t for t in manifest["tools"]}
    # Release gate: runs before the publish folder is created or touched.
    problems = release_problems(dist_src, tools, a.reports)
    if a.staging:
        print(f"[STAGING] NOT FOR PRODUCTION: {len(problems)} release problem(s) ignored")
        for line in problems:
            print("[STAGING]   " + line)
    elif problems:
        print(f"[FAIL] production release blocked: {len(problems)} problem(s). Nothing was written to {out}")
        for line in problems:
            print("  - " + line)
        fail("production deploy needs every tool signed; use --staging for a test build")
    prepare_out(out, a.clean, [a.dist_repo, os.getcwd(), os.path.dirname(os.path.dirname(os.path.abspath(__file__)))])
    os.makedirs(out, exist_ok=True)

    # 1. sealed downloads + same-origin models
    # Cloudflare Pages rejects files over 25 MiB. Larger model files (for example the
    # Whisper model, 29.3 MiB) move to Cloudflare R2 (doc 12 section 6A.2); skip them
    # here with a warning so the rest of the site deploys.
    pages_max_file = 25 * 1024 * 1024
    skipped = set()

    def ignore_big(directory, names):
        drop = set()
        for n in names:
            p = os.path.join(directory, n)
            if os.path.isfile(p) and os.path.getsize(p) > pages_max_file:
                skipped.add((p, os.path.getsize(p)))
                drop.add(n)
        return drop

    shutil.copytree(dist_src, os.path.join(out, "dist"), ignore=ignore_big)
    models = os.path.join(dist_src, "models")
    if os.path.isdir(models):
        shutil.copytree(models, os.path.join(out, "models"), ignore=ignore_big)
    for p, size in sorted(skipped):
        print(f"[WARN] skipped >25 MiB for Pages (R2 in production): {p} ({size} B)")

    # 2. hosted pages (root) with PWA hooks and the hosted CSP
    n_hosted = 0
    pin_total = pin_pages = 0
    for fn in sorted(os.listdir(dist_src)):
        if not fn.endswith(".html"):
            continue
        slug = fn[:-5]
        html = open(os.path.join(dist_src, fn), encoding="utf-8").read()
        log = {}
        open(os.path.join(out, fn), "w", encoding="utf-8", newline="").write(hosted_page(html, slug, log))
        n_hosted += 1
        count, example = log.get("pin_links", (0, None))
        if count:
            pin_total += count
            pin_pages += 1
            print(f"[LINK] {slug}: rewrote {count} download link(s), e.g. {example}")

    print(f"[LINK] total: {pin_total} download link(s) rewritten on {pin_pages} page(s)")

    # 3. PWA files
    for name in ("_headers", "_redirects", "manifest.json", "404.html", "robots.txt", "favicon.ico"):
        shutil.copyfile(os.path.join(deploy_src, name), os.path.join(out, name))
    os.makedirs(os.path.join(out, ".well-known"), exist_ok=True)
    shutil.copyfile(os.path.join(deploy_src, "security.txt"), os.path.join(out, ".well-known", "security.txt"))
    pages = [fn[:-5] for fn in os.listdir(dist_src) if fn.endswith(".html")]
    with open(os.path.join(out, "sitemap.xml"), "w", encoding="utf-8", newline="") as fh:
        fh.write(sitemap_xml(pages))
    make_icons(deploy_src, out)

    # 4. sw.js with precache list: shell + site pages + light P0 tools (doc 12 6A.3)
    precache = list(SHELL)
    for p in SITE_PRECACHE:
        if not os.path.isfile(os.path.join(dist_src, p[1:] + ".html")):
            fail(f"site page for precache missing in dist: {p}")
        precache.append(p)
    total = 0
    # smallest first: the size limit then holds as many tools as possible, not just the start of the alphabet
    for slug in sorted(tools, key=lambda s: (int(tools[s].get("size_raw_bytes", 0)), s)):
        t = tools[slug]
        if t.get("csp_profile") != "P0":
            continue
        size = int(t.get("size_raw_bytes", 0))
        if size > PRECACHE_MAX_PAGE or total + size > PRECACHE_MAX_TOTAL:
            continue
        precache.append("/" + slug)
        total += size
    sw = open(os.path.join(deploy_src, "sw.js"), encoding="utf-8").read()
    # The cache name must change whenever any published byte changes, or returning visitors keep old pages.
    digest = hashlib.sha256((json.dumps(precache, separators=(",", ":")) + sw).encode("utf-8"))
    for name in sorted(os.listdir(out)):
        path = os.path.join(out, name)
        if name != "sw.js" and os.path.isfile(path):
            with open(path, "rb") as fh:
                digest.update(name.encode("utf-8") + hashlib.sha256(fh.read()).digest())
    key = digest.hexdigest()[:12]
    sw = sw.replace("__VERSION__", key).replace("__PRECACHE__", json.dumps(precache, separators=(",", ":")))
    open(os.path.join(out, "sw.js"), "w", encoding="utf-8", newline="").write(sw)

    # 5. verify sealed downloads against tools.json (same rule as build_and_stamp.py --verify:
    #    hash the file text with the 64-hex stamp replaced by PENDING_STAMP)
    bas = load_stamp_module()
    bad = 0
    for slug, t in sorted(tools.items()):
        p = os.path.join(out, "dist", slug + ".html")
        if not os.path.isfile(p):
            print("[FAIL] missing dist", slug)
            bad += 1
            continue
        txt = open(p, "r", encoding="utf-8").read()
        stamp, pending = bas.unstamp(txt)
        if stamp is None or hashlib.sha256(pending.encode("utf-8")).hexdigest() != t.get("sha256_dist"):
            print("[FAIL] sha mismatch", slug)
            bad += 1
    if bad:
        fail(f"{bad} sealed dist file(s) do not match tools.json")
    rm = load_release_manifest_module()
    if a.require_signature and not (a.sign_key or os.environ.get("HC_RELEASE_SIGNING_KEY")):
        fail("--require-signature: no signing key (--sign-key PATH or HC_RELEASE_SIGNING_KEY)")
    mode = "staging" if a.staging else "production"
    release_id = a.release_id or rm.build_manifest(out, tools)["release_id"]
    release = {"mode": mode, "production_ok": not a.staging, "release_id": release_id,
               "unsigned_or_invalid": problems if a.staging else [], "tools": len(tools)}
    if a.staging:
        release["warning"] = "STAGING BUILD. NOT FOR PRODUCTION. May contain unsigned tools."
    with open(os.path.join(out, "release.json"), "w", encoding="utf-8", newline="") as fh:
        json.dump(release, fh, indent=2)
    # T22: one signed inventory per release: every published file (hosted pages, dist downloads, models, sw.js, headers, icons).
    skipped_entries = [{"path": os.path.relpath(pth, a.dist_repo).replace("\\", "/"), "sha256": rm.sha256_file(pth), "size": size,
                        "reason": "over 25 MiB: not on Pages, served from R2"} for pth, size in sorted(skipped)]
    rman = rm.write_release_manifest(out, tools, a.sign_key, release_id, mode, skipped_entries)
    print(f"[OK] release manifest {rman['release_id']}: {len(rman['files'])} files hashed")
    print(f"[OK] {'STAGING (NOT FOR PRODUCTION)' if a.staging else 'PRODUCTION'} deploy built: {n_hosted} hosted pages, {len(tools)} sealed downloads, "
          f"{len(precache)} precache entries ({len(SITE_PRECACHE)} site pages, {total} B tools), sw version {key}")


if __name__ == "__main__":
    main()
