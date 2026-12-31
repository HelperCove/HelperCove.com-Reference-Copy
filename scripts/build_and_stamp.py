#!/usr/bin/env python3
"""
HelperCove v2 build + stamp (Reference Copy -> Download Copy).

Reads  : src/*.html (annotated), manifests/models.json, models/<id>/...
Writes : <dist-repo>/dist/*.html, <dist-repo>/dist/models/<id>/..., manifests/tools.json (both repos)
Rules  : CSP must equal profile P0, P1 or P2 exactly (doc 01 s10). No file-size cap (owner 2026-12-24).
         P1 (local AI) files must list models in <meta name="hc-models"> and a no-AI twin in <meta name="hc-fallback">.
         P2 (no-AI engines: WASM, blob workers, blob media) never connects and lists no models.
         Model files are re-hashed here; mismatch, missing licence or unknown licence = FAIL.
Stamp  : SHA-256 of the dist file with the stamp text replaced by PENDING_STAMP (so anyone can re-check with --verify).

Clean  : by default dist/ ends up with exactly the pages and model files the sources build; leftovers are removed (--no-clean keeps them).
Usage  : python scripts/build_and_stamp.py [--dist-repo PATH] [--verify] [--no-clean]
"""
import os, re, sys, json, gzip, shutil, hashlib, argparse, datetime
from html.parser import HTMLParser

P0 = ("default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
      "img-src 'self' data: blob:; font-src 'none'; connect-src 'none'")
P1 = ("default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; "
      "img-src 'self' data: blob:; font-src 'none'; connect-src 'self' https://pub-5d3dfa4a6dfa419cbe8f46b3ed601a97.r2.dev https://pub-8d7449961dbf4dbd95bd5059d01eaf68.r2.dev; worker-src blob:; media-src blob:")
P2 = ("default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; "
      "img-src 'self' data: blob:; font-src 'none'; connect-src 'none'; worker-src blob:; media-src blob:")
OK_LICENCES = {"MIT", "Apache-2.0", "BSD-2-Clause", "BSD-3-Clause", "ISC", "CC0-1.0", "CC-BY-4.0", "Unlicense", "MPL-2.0"}
# Site pages: built and stamped, but not tools (not in tools.json).
SITE_PAGES = {"about", "privacy", "contact", "terms", "status", "sponsors", "pdf-tools", "image-tools",
              "audio-video-tools", "writing-tools", "code-tools", "study-tools", "money-tools",
              "math-time-tools", "home-health-tools", "verify", "404", "accessibility", "credits",
              "security", "ai-ethics", "charter", "funding", "for-work", "for-libraries-and-schools", "roadmap"}
MODEL_FIELDS = ["id", "name", "task", "source_url", "revision", "licence_spdx", "licence_file", "files",
                "runtime", "min_ram_mb", "speed_note", "quality_note", "hosting", "fallback_slug"]

INCLUDE_RE = re.compile(r"/\*@include\s+(_shared/[A-Za-z0-9_.-]+\.js)\s*\*/")
CSP_RE = re.compile(r'<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]*)"', re.I)
META_RE = lambda n: re.compile(r'<meta\s+name="%s"\s+content="([^"]*)"' % n, re.I)
MODELS_MARK = "/*@models-json*/{}"
STAMP = "PENDING_STAMP"
STAMP_FIELD_RE = re.compile(r"(SHA-256 \(dist\):\s*)([0-9a-f]{64}|PENDING_STAMP)")  # the one stamp field of a page (first match)
KNOWN_STATUSES = {"PASSING", "BUILT-NOT-SIGNED"}
GZIP_LEVEL = 9  # pinned (T25). Python's own default differs by version (6 on 3.15, 9 on older)
GZIP_TOLERANCE = 0.03  # --verify allows 3% on gzip size only: zlib vs zlib-ng give slightly different bytes at the same level
SCRIPT_RE = re.compile(r"(<script>)(.*?)(</script>)", re.DOTALL)
# One left-to-right scan: an HTML comment, or a whole <script>/<style> block. Whatever starts first wins,
# so "<!--" inside a script is code, and "<script>" inside an HTML comment is comment text.
COMMENT_OR_RAW_RE = re.compile(r"<!--.*?-->|<(script|style)\b[^>]*>.*?</\1\s*>", re.DOTALL | re.IGNORECASE)
REGEX_PREV = set("(,=:[!&|?{};+-*%<>~^")
REGEX_KW = ("return", "typeof", "case", "do", "else", "in", "of", "void", "yield", "await", "delete", "throw", "new")

def build_date():
    """T29-D: build date for built_at / updated_at. SOURCE_DATE_EPOCH (seconds, the reproducible-builds variable) when set, else today (UTC)."""
    e = os.environ.get("SOURCE_DATE_EPOCH", "").strip()
    if e:
        try:
            return datetime.datetime.fromtimestamp(int(e), datetime.timezone.utc).date().isoformat()
        except (ValueError, OverflowError, OSError):
            fail(f"SOURCE_DATE_EPOCH must be whole seconds, got {e!r}")
    return datetime.datetime.now(datetime.timezone.utc).date().isoformat()

def sha256_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def fail(msg):
    raise SystemExit("[FAIL] " + msg)

def inline_includes(html):
    def rep(m):
        p = os.path.join("src", m.group(1))
        if not os.path.isfile(p):
            fail("include not found: " + p)
        with open(p, "r", encoding="utf-8") as f:
            return f.read()
    return INCLUDE_RE.sub(rep, html)

def paren_is_control(out, k):
    """out[k] is ')'. True when its matching '(' follows if/while/for/with (so a '/' after it starts a regex literal)."""
    depth, m = 0, k
    while m >= 0:
        tok = out[m]
        if tok == ")": depth += 1
        elif tok == "(":
            depth -= 1
            if depth == 0: break
        m -= 1
    if m < 0: return False
    q = m - 1
    while q >= 0 and out[q] in " \t\r\n": q -= 1
    return re.search(r"(^|[^\w$.])(if|while|for|with)$", "".join(out[max(0, q-8):q+1])) is not None

def strip_js_comments(js):
    """Remove // and /* */ comments, keep strings, template literals, regex literals and /*! */ comments."""
    out = []; i = 0; n = len(js); tmpl = []; lits = []
    def lit(text):
        """Strings, template literals and regex literals are copied byte for byte: the whitespace cleanup below never sees them."""
        lits.append(text); out.append("\x00%d\x00" % (len(lits) - 1))
    def prev_sig():
        k = len(out) - 1
        while k >= 0 and out[k] in " \t\r\n": k -= 1
        return k
    while i < n:
        c = js[i]
        if c in "'\"":
            j = i + 1
            while j < n and js[j] != c:
                if js[j] == "\\": j += 1
                elif js[j] == "\n": break
                j += 1
            lit(js[i:j+1]); i = j + 1; continue
        if c == "`" or (c == "}" and tmpl and tmpl[-1] == 0):
            if c == "}": tmpl.pop()
            j = i + 1
            while j < n:
                if js[j] == "\\": j += 2; continue
                if js[j] == "`": j += 1; break
                if js[j] == "$" and j + 1 < n and js[j+1] == "{": tmpl.append(0); j += 2; break
                j += 1
            lit(js[i:j]); i = j; continue
        if c == "{" and tmpl: tmpl[-1] += 1
        if c == "}" and tmpl: tmpl[-1] -= 1
        if c == "/" and i + 1 < n:
            d = js[i+1]
            if d == "/":
                j = js.find("\n", i); i = n if j < 0 else j; continue
            if d == "*":
                j = js.find("*/", i + 2); j = n if j < 0 else j + 2
                if js.startswith("/*!", i): lit(js[i:j])
                else: out.append("\n" if "\n" in js[i:j] else " ")  # a comment with a line break still breaks the line (return/*\n*/42)
                i = j; continue
            k = prev_sig(); tail = "".join(out[max(0, k-7):k+1])
            if k >= 0 and out[k] == ")":
                regex_ok = paren_is_control(out, k)  # `)` then `/` is division, unless the `(` belonged to if/while/for/with
            else:
                regex_ok = k < 0 or out[k] in REGEX_PREV or any(re.search(r"(^|[^\w$])" + kw + "$", tail) for kw in REGEX_KW)
            if regex_ok:
                j = i + 1; cls = False
                while j < n and js[j] != "\n":
                    if js[j] == "\\": j += 2; continue
                    if js[j] == "[": cls = True
                    elif js[j] == "]": cls = False
                    elif js[j] == "/" and not cls: break
                    j += 1
                lit(js[i:j+1]); i = j + 1; continue
        out.append(c); i += 1
    res = re.sub(r"[ \t]+\n", "\n", "".join(out))
    res = re.sub(r"\n\s*\n+", "\n", res)
    res = re.sub(r"\n[ \t]+", "\n", res)  # indentation of code lines only (literals are placeholders here)
    return re.sub(r"\x00(\d+)\x00", lambda m: lits[int(m.group(1))], res)

def strip_html_comments(html):
    """Remove HTML comments from markup only; comment markers inside <script> and <style> are left alone."""
    return COMMENT_OR_RAW_RE.sub(lambda m: m.group(0) if m.group(1) else "", html)

class _CspHeadParser(HTMLParser):
    """Collects the content of the first real <meta http-equiv="Content-Security-Policy"> start tag inside <head>."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_head = False; self.skip = 0; self.csp = None
    def handle_starttag(self, tag, attrs):
        if tag == "head": self.in_head = True
        elif tag in ("body", "title", "script", "style", "textarea", "template", "noscript"):
            if tag == "body": self.in_head = False
            else: self.skip += 1  # text inside these is not markup we trust
        elif tag == "meta" and self.in_head and not self.skip and self.csp is None:
            a = {k.lower(): v for k, v in attrs}
            if (a.get("http-equiv") or "").strip().lower() == "content-security-policy" and a.get("content") is not None:
                self.csp = a["content"]
    handle_startendtag = handle_starttag
    def handle_endtag(self, tag):
        if tag == "head": self.in_head = False
        elif tag in ("title", "script", "style", "textarea", "template", "noscript") and self.skip: self.skip -= 1

def csp_in_head(html):
    """Return the CSP policy string from a real <meta http-equiv=Content-Security-Policy> start tag inside <head>, else None.
    HTML-aware: CSP-like text in title, script, style, comments, or a meta tag in body does not count."""
    p = _CspHeadParser()
    try:
        p.feed(html); p.close()
    except Exception:
        return None
    return p.csp

def receipt_signed(rep, slug, digest, profile=None, models=None):
    """True only when the receipt has a valid SHAPE (scripts/validate_receipt.py) and passes the RELEASE rules
    (validate_receipt.release_problems) for this slug, exact build hash, CSP profile and model list.
    profile and models come from the build (or tools.json); None fails closed. receipt_problems() gives the reasons."""
    return not receipt_problems(rep, slug, digest, profile, models)

def receipt_problems(rep, slug, digest, profile=None, models=None):
    """List of reasons the receipt file may not make the tool PASSING; empty list means signed."""
    import importlib.util  # loaded by path: `python -I` does not put scripts/ on sys.path
    here = os.path.dirname(os.path.abspath(__file__))
    spec = importlib.util.spec_from_file_location("validate_receipt", os.path.join(here, "validate_receipt.py"))
    vr = importlib.util.module_from_spec(spec); spec.loader.exec_module(vr)
    try:
        with open(os.path.join(os.path.dirname(here), "manifests", "audit_log_schema.json"), "r", encoding="utf-8") as fh:
            schema = json.load(fh)
        return vr.release_check(rep, schema, slug, digest, profile, models, root=os.path.dirname(here))
    except (OSError, ValueError, KeyError, TypeError) as exc:
        return [f"cannot check receipt ({exc})"]

RAW_TEXT_RE = re.compile(r"<(script|style|pre|textarea)\b[^>]*>.*?</\1\s*>", re.DOTALL | re.IGNORECASE)

def collapse_markup_whitespace(html):
    """Remove whitespace between tags and leading indentation, but only in markup. <pre>, <textarea>, <script> and
    <style> blocks are set aside first and put back untouched (T23: no global whitespace rewriting).
    Script code and literals are handled by strip_js_comments(); style indentation is trimmed here."""
    raws = []
    def hold(m):
        text = m.group(0)
        if m.group(1).lower() == "style":
            text = re.sub(r"\n\s+", "\n", text)
        raws.append(text)
        return "<\x00%d\x00>" % (len(raws) - 1)
    html = RAW_TEXT_RE.sub(hold, html)
    html = re.sub(r">\s+<", "><", html)
    html = re.sub(r"\n\s+", "\n", html)
    return re.sub(r"<\x00(\d+)\x00>", lambda m: raws[int(m.group(1))], html)

def minify_html(html):
    m = re.match(r"^(<!--.*?-->\s*)", html, flags=re.DOTALL)  # Zone 1 receipt stays
    receipt = m.group(1) if m else ""
    body = html[len(receipt):]
    body = strip_html_comments(body)
    body = SCRIPT_RE.sub(lambda mm: mm.group(1) + strip_js_comments(mm.group(2)) + mm.group(3), body)
    return (receipt + collapse_markup_whitespace(body)).strip()

def load_models():
    p = "manifests/models.json"
    if not os.path.isfile(p):
        return {}
    with open(p, "r", encoding="utf-8") as f:
        return {m["id"]: m for m in json.load(f).get("models", [])}

def check_model(m):
    """Re-verify one registry entry against the files on disk. Returns list of copy jobs."""
    for k in MODEL_FIELDS:
        if k not in m or m[k] in ("", None):
            fail(f"model {m.get('id')}: missing field '{k}'")
    if m["licence_spdx"] not in OK_LICENCES:
        fail(f"model {m['id']}: licence {m['licence_spdx']} not on the redistribution-OK list")
    lic = os.path.join("models", m["id"], m["licence_file"])
    if not os.path.isfile(lic):
        fail(f"model {m['id']}: licence file missing: {lic}")
    jobs = [(lic, os.path.join("models", m["id"], m["licence_file"]).replace("\\", "/"))]
    for fl in m["files"]:
        p = os.path.join("models", m["id"], fl["path"])
        if not os.path.isfile(p):
            fail(f"model {m['id']}: file missing: {p}")
        if os.path.getsize(p) != fl["bytes"]:
            fail(f"model {m['id']}: size mismatch for {fl['path']}")
        if sha256_file(p) != fl["sha256"]:
            fail(f"model {m['id']}: SHA-256 mismatch for {fl['path']}")
        jobs.append((p, os.path.join("models", m["id"], fl["path"]).replace("\\", "/")))
    return jobs

def browser_table(ids, models):
    """Subset of the registry injected into the page so the browser can verify files before use."""
    t = {}
    for i in ids:
        m = models[i]
        t[i] = {"name": m["name"], "base": m.get("hosting_base") or f"models/{i}/", "licence": m["licence_spdx"],
                "files": [{"path": f["path"], "bytes": f["bytes"], "sha256": f["sha256"]} for f in m["files"]],
                "min_ram_mb": m["min_ram_mb"], "quality_note": m["quality_note"]}
    return json.dumps(t, separators=(",", ":"))

def gzip_size(raw):
    """Size of the gzip form. Level and header time are pinned (level 9, mtime 0); the byte count can still differ a little between zlib builds."""
    return len(gzip.compress(raw, compresslevel=GZIP_LEVEL, mtime=0))

def unstamp(text):
    """(stamp, text with only that one stamp field set to PENDING_STAMP). stamp is None when the page has no stamp field."""
    m = STAMP_FIELD_RE.search(text)
    if not m:
        return None, text
    return m.group(2), text[:m.start(2)] + STAMP + text[m.end(2):]

def apply_stamp(out, digest, slug="page"):
    """Put the digest into the one 'SHA-256 (dist): PENDING_STAMP' field. Any other PENDING_STAMP text stays as it is."""
    sm = STAMP_FIELD_RE.search(out)
    if not sm or sm.group(2) != STAMP:
        fail(f"{slug}: no 'SHA-256 (dist): PENDING_STAMP' field in the source")
    return out[:sm.start(2)] + digest + out[sm.end(2):]

def stamp_of(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()

def prune_dist(dist_dir, expected):
    """T25: delete every file under dist_dir that is not in `expected` (relative paths with /), then empty folders.
    Returns the removed relative paths. This is what stops a removed tool from lingering in dist."""
    removed = []
    for d, _, files in os.walk(dist_dir):
        for fn in files:
            rel = os.path.relpath(os.path.join(d, fn), dist_dir).replace("\\", "/")
            if rel not in expected:
                os.remove(os.path.join(d, fn)); removed.append(rel)
    for d, dirs, files in os.walk(dist_dir, topdown=False):
        if d != dist_dir and not os.listdir(d):
            os.rmdir(d)
    return sorted(removed)

def build(dist_repo, final_pass=False, clean=True):
    BUILD_DATE = build_date()
    dist_dir = os.path.join(dist_repo, "dist")
    os.makedirs(dist_dir, exist_ok=True)
    models = load_models()
    mpath = "manifests/tools.json"
    manifest = json.load(open(mpath, encoding="utf-8")) if os.path.isfile(mpath) else {"manifest_version": "3.0.0", "tools": []}
    tmap = {t["slug"]: t for t in manifest["tools"]}
    slugs = sorted(f[:-5] for f in os.listdir("src") if f.endswith(".html") and not f.startswith("template-"))
    copied_models = set()
    for slug in slugs:
        with open(f"src/{slug}.html", "r", encoding="utf-8") as f:
            html = inline_includes(f.read())
        m = csp_in_head(html)  # a real CSP meta start tag in <head> (not title, comment, <script>, <style> or <body>)
        if m is None:
            fail(f"{slug}: no CSP meta")
        csp = m.strip().rstrip(";").strip()
        profile = {P0: "P0", P1: "P1", P2: "P2"}.get(csp)
        if not profile:
            fail(f"{slug}: CSP is not exactly P0, P1 or P2")
        ids = []
        if profile == "P1":
            mm = META_RE("hc-models").search(html); fb = META_RE("hc-fallback").search(html)
            if not mm or not fb:
                fail(f"{slug}: P1 file needs <meta name=hc-models> and <meta name=hc-fallback>")
            ids = [x.strip() for x in mm.group(1).split(",") if x.strip()]
            if not ids:
                fail(f"{slug}: hc-models empty")
            if not os.path.isfile(f"src/{fb.group(1)}.html"):
                fail(f"{slug}: fallback twin src/{fb.group(1)}.html not found")
            for i in ids:
                if i not in models:
                    fail(f"{slug}: model '{i}' not in manifests/models.json")
                if models[i]["fallback_slug"] != fb.group(1):
                    fail(f"{slug}: model {i} fallback_slug differs from hc-fallback")
            if MODELS_MARK not in html:
                fail(f"{slug}: {MODELS_MARK} marker missing")
            html = html.replace(MODELS_MARK, browser_table(ids, models))
        else:
            if META_RE("hc-models").search(html):
                fail(f"{slug}: {profile} file must not list models")
            if profile == "P0" and "wasm-unsafe-eval" in html:
                fail(f"{slug}: P0 file must not reference wasm (use P2)")
        out = minify_html(html)
        m_out = csp_in_head(out)  # the CSP tag must survive in the output, still in <head> markup
        if m_out is None or m_out.strip().rstrip(";").strip() != csp:
            fail(f"{slug}: CSP meta missing or changed after minify (is it inside a comment?)")
        digest = stamp_of(out)
        final = apply_stamp(out, digest, slug).encode("utf-8")
        with open(os.path.join(dist_dir, slug + ".html"), "wb") as f:
            f.write(final)
        # T53/L7: csp_verified is a measurement of the bytes written to dist/, not a constant. Read them back and
        # parse the CSP meta again; the manifest value records whether that measured profile equals the declared one.
        measured_raw = (csp_in_head(final.decode("utf-8")) or "").strip().rstrip(";").strip()
        measured_profile = {P0: "P0", P1: "P1", P2: "P2"}.get(measured_raw)
        if measured_profile != profile:
            fail(f"{slug}: built file CSP profile {measured_profile!r} differs from the declared {profile}")
        if slug == "index" or slug in SITE_PAGES:
            continue  # homepage and site pages: built and stamped, but not tools (not added to tools.json)
        model_bytes = 0
        for i in ids:
            for src, rel in check_model(models[i]):
                dst = os.path.join(dist_dir, rel)
                if rel not in copied_models:
                    os.makedirs(os.path.dirname(dst), exist_ok=True)
                    shutil.copyfile(src, dst); copied_models.add(rel)
            model_bytes += sum(fl["bytes"] for fl in models[i]["files"])
        rep = f"reports/{slug}.json"
        signed = False  # PASSING only when the receipt is for this slug and this exact build (stale receipts do not count)
        if os.path.isfile(rep):
            signed = receipt_signed(rep, slug, digest, profile, ids)  # valid shape AND release rules (T20), else BUILT-NOT-SIGNED (bad JSON no longer crashes the build)
        t = tmap.setdefault(slug, {"slug": slug, "name": slug})
        t.update({"csp_profile": profile, "models": ids, "size_raw_bytes": len(final), "size_gzip_bytes": gzip_size(final),
                  "model_bytes": model_bytes, "sha256_dist": digest, "csp_verified": measured_profile == profile,
                  "status": "PASSING" if signed else "BUILT-NOT-SIGNED", "built_at": BUILD_DATE})
        print(f"[OK] {slug} {profile} raw={len(final)}B models={model_bytes}B sha={digest[:12]}")
    if clean:
        # Clean-build rule (T25): dist holds exactly what src builds. Pages and model files with no source, and tools in
        # tools.json with no src page, are removed. --no-clean keeps them (then --verify will flag them).
        for gone in sorted(set(tmap) - set(slugs)):
            print(f"[CLEAN] tools.json: dropped '{gone}' (no src/{gone}.html)"); del tmap[gone]
        for rel in prune_dist(dist_dir, {s + ".html" for s in slugs} | copied_models):
            print(f"[CLEAN] dist/{rel} removed (no source)")
    manifest["tools"] = sorted(tmap.values(), key=lambda x: x.get("rank", 9999))
    manifest["updated_at"] = BUILD_DATE
    for p in (mpath, os.path.join(dist_repo, "manifests", "tools.json")):
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as f:
            json.dump(manifest, f, indent=2)
    if not final_pass:
        sync_status_page(dist_repo, clean)

def sync_status_page(dist_repo, clean=True):
    """T05: src/status.html is generated from the manifest this build just wrote. If the page would change
    (statuses moved because receipts or sources changed), regenerate it and build once more so the stamped
    dist/status.html, both manifests and the page agree after ONE run. The second pass cannot loop:
    the manifest is a pure function of src, receipts and models, so the page is stable after it."""
    import importlib.util
    here = os.path.dirname(os.path.abspath(__file__))
    spec = importlib.util.spec_from_file_location("generate_status_report", os.path.join(here, "generate_status_report.py"))
    gen = importlib.util.module_from_spec(spec); spec.loader.exec_module(gen)
    before = gen.OUT.read_bytes() if gen.OUT.is_file() else b""
    gen.main()
    if gen.OUT.read_bytes() != before:
        print("[OK] status page changed after the manifest was written; building again so dist matches")
        build(dist_repo, final_pass=True, clean=clean)

def _stamp_check(txt):
    """Return (stamp, ok) for one page text; stamp is None when the page has no stamp."""
    stamp, pending = unstamp(txt)
    if stamp is None or stamp == STAMP:
        return None, False
    return stamp, stamp_of(pending) == stamp

def verify_problems(dist_repo, root=None):
    """T21 strict verifier. Returns a list of problems; empty list means dist matches the Reference Copy exactly.
    Checks: dist folder exists and is not empty; exact file list (every src page and tool present, nothing extra);
    each page's own stamp; raw hash, raw size, gzip size, csp_profile and models against manifests/tools.json;
    model files (exact path, size, SHA-256) and licence file against manifests/models.json;
    Reference vs Download manifests/tools.json drift. root = the Reference Copy folder (default: this repo)."""
    root = root or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dist_dir = os.path.join(dist_repo, "dist")
    if not os.path.isdir(dist_dir):
        return [f"dist folder missing: {dist_dir}"]
    on_disk = set()
    for d, _, files in os.walk(dist_dir):
        for fn in files:
            on_disk.add(os.path.relpath(os.path.join(d, fn), dist_dir).replace("\\", "/"))
    if not on_disk:
        return [f"dist folder is empty: {dist_dir}"]
    bad = []
    # manifests: Reference is the source of truth; Download must be identical
    ref_man_p = os.path.join(root, "manifests", "tools.json")
    dl_man_p = os.path.join(dist_repo, "manifests", "tools.json")
    ref_man = dl_man = None
    for label, mp in (("Reference", ref_man_p), ("Download", dl_man_p)):
        try:
            with open(mp, "r", encoding="utf-8") as fh:
                m = json.load(fh)
            if label == "Reference": ref_man = m
            else: dl_man = m
        except (OSError, ValueError) as exc:
            bad.append(f"{label} manifests/tools.json unreadable: {exc}")
    if ref_man is None:
        return bad
    if dl_man is not None and dl_man != ref_man:
        rt = {t["slug"]: t for t in ref_man.get("tools", [])}; dt = {t["slug"]: t for t in dl_man.get("tools", [])}
        diff = sorted(s for s in set(rt) | set(dt) if rt.get(s) != dt.get(s))
        bad.append(f"manifest drift: Reference and Download tools.json differ ({len(diff)} tool(s): {', '.join(diff[:5])}"
                   + (", ..." if len(diff) > 5 else "") + ")" if diff else "manifest drift: Reference and Download tools.json differ (top-level fields)")
    # Field checks use the Download manifest: it is the one shipped next to dist/. Drift from Reference is reported above.
    tools = {t["slug"]: t for t in (dl_man if dl_man is not None else ref_man).get("tools", [])}
    # status must be derived from the receipts (T29-A): reuse check_manifest_sync.check_receipts, never trust the manifest text
    for slug, t in sorted(tools.items()):
        if t.get("status") not in KNOWN_STATUSES:
            bad.append(f"{slug}: unknown status {t.get('status')!r} in tools.json (allowed: {', '.join(sorted(KNOWN_STATUSES))})")
    try:
        import importlib.util
        spec = importlib.util.spec_from_file_location("check_manifest_sync", os.path.join(os.path.dirname(os.path.abspath(__file__)), "check_manifest_sync.py"))
        cms = importlib.util.module_from_spec(spec); spec.loader.exec_module(cms)
        for line in cms.check_receipts({"tools": list(tools.values())}, root):
            if "unknown status" not in line:
                bad.append("status not backed by receipt: " + line)
    except Exception as exc:  # fail closed: a verifier that cannot check receipts must not pass
        bad.append(f"cannot check status against receipts ({exc})")
    # exact page list: every src page, and nothing else
    src_dir = os.path.join(root, "src")
    src_slugs = {f[:-5] for f in os.listdir(src_dir) if f.endswith(".html") and not f.startswith("template-")} if os.path.isdir(src_dir) else set()
    expected_pages = src_slugs | set(tools)
    mp = os.path.join(root, "manifests", "models.json")
    models = {}
    if os.path.isfile(mp):
        with open(mp, "r", encoding="utf-8") as fh:
            models = {m["id"]: m for m in json.load(fh).get("models", [])}
    expected_files = {s + ".html" for s in expected_pages}
    for slug, t in tools.items():
        for i in t.get("models", []):
            m = models.get(i)
            if not m:
                bad.append(f"{slug}: model {i} is not in manifests/models.json"); continue
            expected_files.add(f"models/{i}/{m['licence_file']}")
            expected_files.update(f"models/{i}/{fl['path']}" for fl in m["files"])
    for rel in sorted(expected_files - on_disk):
        bad.append(f"missing file: dist/{rel}")
    for rel in sorted(on_disk - expected_files):
        bad.append(f"extra file not a tool, site page or model file: dist/{rel}")
    # pages: stamp, then every manifest field
    for slug in sorted(expected_pages):
        fp = os.path.join(dist_dir, slug + ".html")
        if not os.path.isfile(fp):
            continue
        with open(fp, "rb") as fh:
            raw = fh.read()
        try:
            txt = raw.decode("utf-8")
        except UnicodeDecodeError:
            bad.append(f"{slug}: not valid UTF-8"); continue
        stamp, ok = _stamp_check(txt)
        if stamp is None:
            bad.append(f"{slug}: no stamp"); continue
        if not ok:
            bad.append(f"{slug}: stamp does not match the file body")
        t = tools.get(slug)
        if t is None:
            continue  # site page or homepage: stamp only
        if stamp != t.get("sha256_dist"):
            bad.append(f"{slug}: dist hash {stamp[:12]} differs from tools.json {str(t.get('sha256_dist'))[:12]}")
        if len(raw) != t.get("size_raw_bytes"):
            bad.append(f"{slug}: size_raw_bytes {len(raw)} differs from tools.json {t.get('size_raw_bytes')}")
        gz, gz_m = gzip_size(raw), t.get("size_gzip_bytes")
        if not isinstance(gz_m, int) or abs(gz - gz_m) > GZIP_TOLERANCE * gz:
            bad.append(f"{slug}: size_gzip_bytes {gz} differs from tools.json {gz_m} (more than {GZIP_TOLERANCE:.0%})")
        csp = csp_in_head(txt)
        prof = {P0: "P0", P1: "P1", P2: "P2"}.get((csp or "").strip().rstrip(";").strip())
        if prof is None:
            bad.append(f"{slug}: CSP in the dist file is not exactly P0, P1 or P2")
        elif prof != t.get("csp_profile"):
            bad.append(f"{slug}: csp_profile is {prof} in the file but {t.get('csp_profile')} in tools.json")
        if t.get("csp_verified") is not True:  # T53/L7: the flag is a per-build measurement; verify fails if it is not true
            bad.append(f"{slug}: csp_verified is {t.get('csp_verified')!r} in tools.json, not the measured true")
        mm = META_RE("hc-models").search(txt)
        ids = [x.strip() for x in mm.group(1).split(",") if x.strip()] if mm else []
        if ids != list(t.get("models", [])):
            bad.append(f"{slug}: models {ids} in the file differ from tools.json {t.get('models')}")
    # model files: exact bytes
    for i in sorted({i for t in tools.values() for i in t.get("models", [])}):
        m = models.get(i)
        if not m:
            continue
        if m.get("licence_spdx") not in OK_LICENCES:
            bad.append(f"model {i}: licence {m.get('licence_spdx')} not on the redistribution-OK list")
        lic = os.path.join(dist_dir, "models", i, m["licence_file"])
        if not os.path.isfile(lic):
            bad.append(f"model {i}: licence file missing in dist: models/{i}/{m['licence_file']}")
        elif os.path.getsize(lic) == 0:
            bad.append(f"model {i}: licence file is empty: models/{i}/{m['licence_file']}")
        for fl in m["files"]:
            fp = os.path.join(dist_dir, "models", i, fl["path"])
            if not os.path.isfile(fp):
                continue  # already reported as missing file
            if os.path.getsize(fp) != fl["bytes"]:
                bad.append(f"model {i}: {fl['path']} size {os.path.getsize(fp)} differs from models.json {fl['bytes']}")
            elif sha256_file(fp) != fl["sha256"]:
                bad.append(f"model {i}: {fl['path']} SHA-256 differs from models.json")
    return bad

def verify(dist_repo, root=None):
    bad = verify_problems(dist_repo, root)
    for line in bad:
        print("[FAIL] " + line)
    if bad:
        print(f"[FAIL] verify: {len(bad)} problem(s)")
    else:
        dist_dir = os.path.join(dist_repo, "dist")
        n = len([f for f in os.listdir(dist_dir) if f.endswith(".html")])
        print(f"[OK] verify: {n} pages, file list, hashes, sizes, models and licences match")
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist-repo", default=os.path.join("..", os.path.basename(os.getcwd()).replace("Reference", "Download")))
    ap.add_argument("--verify", action="store_true")
    ap.add_argument("--no-clean", action="store_true", help="keep dist files and tools.json entries that have no source (default: remove them)")
    ap.add_argument("--ref-root", default=None, help="Reference Copy folder used by --verify (default: this repo)")
    a = ap.parse_args()
    verify(a.dist_repo, a.ref_root) if a.verify else build(a.dist_repo, clean=not a.no_clean)
