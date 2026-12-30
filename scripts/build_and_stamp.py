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

Usage  : python scripts/build_and_stamp.py [--dist-repo PATH] [--verify]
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
SCRIPT_RE = re.compile(r"(<script>)(.*?)(</script>)", re.DOTALL)
# One left-to-right scan: an HTML comment, or a whole <script>/<style> block. Whatever starts first wins,
# so "<!--" inside a script is code, and "<script>" inside an HTML comment is comment text.
COMMENT_OR_RAW_RE = re.compile(r"<!--.*?-->|<(script|style)\b[^>]*>.*?</\1\s*>", re.DOTALL | re.IGNORECASE)
REGEX_PREV = set("(,=:[!&|?{};+-*%<>~^")
REGEX_KW = ("return", "typeof", "case", "do", "else", "in", "of", "void", "yield", "await", "delete", "throw", "new")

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

def strip_js_comments(js):
    """Remove // and /* */ comments, keep strings, template literals, regex literals and /*! */ comments."""
    out = []; i = 0; n = len(js); tmpl = []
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
            out.append(js[i:j+1]); i = j + 1; continue
        if c == "`" or (c == "}" and tmpl and tmpl[-1] == 0):
            if c == "}": tmpl.pop()
            j = i + 1
            while j < n:
                if js[j] == "\\": j += 2; continue
                if js[j] == "`": j += 1; break
                if js[j] == "$" and j + 1 < n and js[j+1] == "{": tmpl.append(0); j += 2; break
                j += 1
            out.append(js[i:j]); i = j; continue
        if c == "{" and tmpl: tmpl[-1] += 1
        if c == "}" and tmpl: tmpl[-1] -= 1
        if c == "/" and i + 1 < n:
            d = js[i+1]
            if d == "/":
                j = js.find("\n", i); i = n if j < 0 else j; continue
            if d == "*":
                j = js.find("*/", i + 2); j = n if j < 0 else j + 2
                out.append(js[i:j] if js.startswith("/*!", i) else " "); i = j; continue
            k = prev_sig(); tail = "".join(out[max(0, k-7):k+1])
            if k < 0 or out[k] in REGEX_PREV or any(re.search(r"(^|[^\w$])" + kw + "$", tail) for kw in REGEX_KW):
                j = i + 1; cls = False
                while j < n and js[j] != "\n":
                    if js[j] == "\\": j += 2; continue
                    if js[j] == "[": cls = True
                    elif js[j] == "]": cls = False
                    elif js[j] == "/" and not cls: break
                    j += 1
                out.append(js[i:j+1]); i = j + 1; continue
        out.append(c); i += 1
    res = re.sub(r"[ \t]+\n", "\n", "".join(out))
    return re.sub(r"\n\s*\n+", "\n", res)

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

def minify_html(html):
    m = re.match(r"^(<!--.*?-->\s*)", html, flags=re.DOTALL)  # Zone 1 receipt stays
    receipt = m.group(1) if m else ""
    body = html[len(receipt):]
    body = strip_html_comments(body)
    body = SCRIPT_RE.sub(lambda mm: mm.group(1) + strip_js_comments(mm.group(2)) + mm.group(3), body)
    body = re.sub(r">\s+<", "><", body)
    body = re.sub(r"\n\s+", "\n", body)
    return (receipt + body).strip()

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

def stamp_of(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()

def build(dist_repo, final_pass=False):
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
        final = out.replace(STAMP, digest).encode("utf-8")
        with open(os.path.join(dist_dir, slug + ".html"), "wb") as f:
            f.write(final)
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
        t.update({"csp_profile": profile, "models": ids, "size_raw_bytes": len(final), "size_gzip_bytes": len(gzip.compress(final)),
                  "model_bytes": model_bytes, "sha256_dist": digest, "csp_verified": True,
                  "status": "PASSING" if signed else "BUILT-NOT-SIGNED", "built_at": datetime.date.today().isoformat()})
        print(f"[OK] {slug} {profile} raw={len(final)}B models={model_bytes}B sha={digest[:12]}")
    manifest["tools"] = sorted(tmap.values(), key=lambda x: x.get("rank", 9999))
    manifest["updated_at"] = datetime.date.today().isoformat()
    for p in (mpath, os.path.join(dist_repo, "manifests", "tools.json")):
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as f:
            json.dump(manifest, f, indent=2)
    if not final_pass:
        sync_status_page(dist_repo)

def sync_status_page(dist_repo):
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
        build(dist_repo, final_pass=True)

def verify(dist_repo):
    bad = 0
    for fn in sorted(os.listdir(os.path.join(dist_repo, "dist"))):
        if not fn.endswith(".html"):
            continue
        txt = open(os.path.join(dist_repo, "dist", fn), "r", encoding="utf-8").read()
        mt = re.search(r"SHA-256 \(dist\):\s*([0-9a-f]{64})", txt)
        if not mt:
            print(f"[FAIL] {fn}: no stamp"); bad += 1; continue
        ok = stamp_of(txt.replace(mt.group(1), STAMP)) == mt.group(1)
        print(("[OK] " if ok else "[FAIL] ") + fn); bad += (not ok)
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist-repo", default=os.path.join("..", os.path.basename(os.getcwd()).replace("Reference", "Download")))
    ap.add_argument("--verify", action="store_true")
    a = ap.parse_args()
    verify(a.dist_repo) if a.verify else build(a.dist_repo)
