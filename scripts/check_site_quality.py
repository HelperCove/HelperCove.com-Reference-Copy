#!/usr/bin/env python3
"""Site quality gate: things a visitor or a search engine notices, checked on src/ and deploy/ before a release.

  1. Every page has one title and one meta description; both are unique, and no title says "v2" or runs past 70 characters.
  2. No page header holds receipt placeholders, and headers match reports/*.json (fill_receipt_headers.py --check).
  3. Links between pages point to a page that exists, #anchors exist, and no page links to an old v1 address.
  4. Every tool page links to its real category page and to Privacy, Contact and Terms.
  5. deploy/_redirects: valid lines, no duplicate source, every destination exists. deploy/_headers has the security headers.
  6. deploy/robots.txt, security.txt (not close to its expiry date) and favicon.ico are in place.
  7. Common search phrases find the right tool: scripts/test_home_search.cjs (needs Node; run by the gate, not here).

Run: python -I scripts/check_site_quality.py [--root DIR]     Exit 0 = pass, 1 = problems (all are printed).
"""
import argparse
import datetime as dt
import html
import re
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
PLACEHOLDER_RE = re.compile(r"<(?:model|date|verdict|build-report path)>|:\s+pending\b|findings n /", re.I)
RAW_RE = re.compile(r"<!--.*?-->|<(script|style)\b.*?</\1\s*>", re.S | re.I)
OLD_RE = re.compile(r"helpercove\.com/(?:file-and-text|money-and-insurance|work-and-business|home-and-project)\b")
SECURITY_HEADERS = ("X-Content-Type-Options: nosniff", "X-Frame-Options: DENY", "Strict-Transport-Security:",
                    "Referrer-Policy: no-referrer", "Cross-Origin-Opener-Policy: same-origin", "Cross-Origin-Embedder-Policy: require-corp")


def check(root):
    bad = []
    src = root / "src"
    pages = {p.stem: p.read_text(encoding="utf-8") for p in sorted(src.glob("*.html")) if not p.name.startswith("template-")}
    markup = {s: RAW_RE.sub("", t) for s, t in pages.items()}
    ids = {s: set(re.findall(r'\sid="([^"]+)"', m)) for s, m in markup.items()}
    category = {}
    for sid, body in re.findall(r'<section[^>]*data-group id="([a-z]+)">(.*?)</section>', pages["index"], re.S):
        page = re.search(r'<h2><a href="([a-z-]+)\.html"', body).group(1)
        for slug in re.findall(r'<li data-name="[^"]*"><a href="([a-z0-9-]+)\.html"', body):
            category[slug] = page

    seen = {"title": defaultdict(list), "description": defaultdict(list)}
    for slug, text in pages.items():
        head = text.split("<style", 1)[0]
        titles = re.findall(r"<title>(.*?)</title>", head, re.S)
        descs = re.findall(r'<meta name="description" content="([^"]*)"', head)
        for name, found in (("title", titles), ("description", descs)):
            if len(found) != 1 or not found[0].strip():
                bad.append(f"{slug}: expected one {name}, found {len(found)}")
            else:
                seen[name][found[0].strip()].append(slug)
        if titles and (len(html.unescape(titles[0])) > 70 or re.search(r"\bv2\b", titles[0])):
            bad.append(f"{slug}: title is over 70 characters or says v2: {titles[0]!r}")
        if descs and len(html.unescape(descs[0])) < 50:
            bad.append(f"{slug}: description is under 50 characters")
        if PLACEHOLDER_RE.search(text[:text.lower().find("<!doctype")]):
            bad.append(f"{slug}: audit header still holds a placeholder or 'pending'")
        if OLD_RE.search(text):
            bad.append(f"{slug}: links to an old v1 address")
        for target, frag in re.findall(r'<a\b[^>]*\shref="([a-z0-9-]+)\.html(?:#([^"]*))?"', markup[slug]):
            if target not in pages:
                bad.append(f"{slug}: link to missing page {target}.html")
            elif frag and frag not in ids[target]:
                bad.append(f"{slug}: link to missing anchor {target}.html#{frag}")
        if slug in category:
            band = markup[slug].split('class="band"', 1)[1].split("</h1>", 1)
            near = band[0] + band[1][:1500]
            if f'<a href="{category[slug]}.html"' not in near:
                bad.append(f"{slug}: heading has no link to its category page {category[slug]}.html")
            foot = markup[slug][markup[slug].index("<footer"):]
            for need in ("privacy", "contact", "terms"):
                if f'href="{need}.html"' not in foot:
                    bad.append(f"{slug}: footer has no {need} link")
    for name, groups in seen.items():
        bad += [f"same {name} on {', '.join(s)}" for s in groups.values() if len(s) > 1]

    dep = root / "deploy"
    sources = {}
    for n, line in enumerate((dep / "_redirects").read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        parts = line.split()
        if len(parts) != 3 or parts[2] != "301" or not parts[0].startswith("/"):
            bad.append(f"_redirects line {n}: expected '/old /new 301'")
            continue
        if parts[0] in sources:
            bad.append(f"_redirects line {n}: duplicate source {parts[0]}")
        sources[parts[0]] = parts[1]
        path, _, frag = parts[1].partition("#")
        slug = path.strip("/") or "index"
        if slug not in pages or (frag and frag not in ids[slug]):
            bad.append(f"_redirects line {n}: destination {parts[1]} does not exist")
        if parts[0].strip("/") in pages and parts[0].rstrip("/") != path:
            bad.append(f"_redirects line {n}: {parts[0]} hides a real page")
    if len(sources) > 2000:
        bad.append("_redirects: over the Cloudflare Pages limit of 2,000 rules")
    headers = (dep / "_headers").read_text(encoding="utf-8")
    bad += [f"_headers: missing {h}" for h in SECURITY_HEADERS if h not in headers]
    if "Sitemap: https://helpercove.com/sitemap.xml" not in (dep / "robots.txt").read_text(encoding="utf-8"):
        bad.append("robots.txt: no Sitemap line")
    if (dep / "favicon.ico").read_bytes()[:4] != b"\0\0\1\0":
        bad.append("favicon.ico is not an icon file")
    expires = re.search(r"^Expires: (\d{4}-\d{2}-\d{2})", (dep / "security.txt").read_text(encoding="utf-8"), re.M)
    if not expires or dt.date.fromisoformat(expires.group(1)) < dt.date.today() + dt.timedelta(days=30):
        bad.append("security.txt: Expires is missing or less than 30 days away")
    return bad, len(pages), len(sources)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=str(HERE.parent))
    root = Path(ap.parse_args().root)
    bad, n_pages, n_rules = check(root)
    if root == HERE.parent and subprocess.run([sys.executable, "-I", str(HERE / "fill_receipt_headers.py"), "--check"]).returncode:
        bad.append("audit headers are out of date: run scripts/fill_receipt_headers.py")
    for line in bad:
        print("  - " + line)
    print(f"[{'FAIL' if bad else 'OK'}] site quality: {n_pages} pages, {n_rules} redirects, {len(bad)} problem(s)")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
