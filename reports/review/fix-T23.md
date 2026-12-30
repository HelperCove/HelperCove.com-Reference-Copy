# fix-T23 - Safe build transforms

**Problem.** The minifier rewrote whitespace across the whole page, and the stamp step replaced every `PENDING_STAMP` text (HC-001, H4, HC-031, DX R-04).
Reproduced with the old code (`git show HEAD:scripts/build_and_stamp.py`):

```
template literal  `a\n    b\n\n    c`      -> `a\nb\nc`
function f(){return/*\n*/42;}              -> function f(){return 42;}   (meaning changed)
<pre>  a\n\n    b  </pre>                   -> a\nb  </pre> (spaces and blank line lost)
var s = '</td> <td>';                      -> '</td><td>'
```

**Cause.** `minify_html` ran `>\s+<` and `\n\s+` over the whole body, scripts, pre and textarea included; `strip_js_comments` collapsed blank lines and indent inside template literals and turned every comment into a space; the build did `out.replace("PENDING_STAMP", digest)`; `--verify` and `build_deploy.py` did `txt.replace(<64 hex>, ...)`.

**Change.**
- `strip_js_comments`: strings, template literals, regex literals and `/*! */` comments are held aside during cleanup and restored byte for byte; a comment containing a line break leaves a line break.
- `collapse_markup_whitespace` (new): `<pre>`, `<textarea>`, `<script>`, `<style>` blocks are set aside; whitespace between tags and line indent is trimmed only in markup (style indent still trimmed). Scripts with attributes (`text/plain`, JSON-LD, module, ...) are now copied unchanged.
- Stamp: `STAMP_FIELD_RE`, `apply_stamp()`, `unstamp()` touch only the first `SHA-256 (dist): ...` field. Same rule in `--verify` and in both checks in `build_deploy.py`. Hash rule unchanged: file text with the 64-hex replaced by `PENDING_STAMP`.

**Rebuild result (needs your attention).** sha256_dist changed for 31 of 138 tools (only pages with a literal, pre/textarea, or attribute-script that the old code rewrote): resize-image, image-to-text, compress-image, compress-pdf, image-format-converter, images-to-pdf, merge-pdf, pdf-editor, pdf-to-word, remove-background, word-to-pdf, regex-tester, movie-maker, xml-formatter-validator, csv-to-markdown-table-converter, excel-to-pdf, resume-builder, mp4-to-mp3, powerpoint-to-pdf, sign-pdf, split-pdf, pdf-image-extractor, pdf-to-excel, pdf-to-jpg, protect-pdf, trim-video, video-compressor, video-converter, audio-converter, audio-cutter, markdown-to-pdf-converter. 107 are byte-identical.
Because receipts are tied to the dist hash, the script now sets **26 of those to BUILT-NOT-SIGNED** (PASSING 131 -> 105, BUILT-NOT-SIGNED 7 -> 33): audio-converter, audio-cutter, compress-image, csv-to-markdown-table-converter, excel-to-pdf, image-format-converter, images-to-pdf, markdown-to-pdf-converter, movie-maker, mp4-to-mp3, pdf-image-extractor, pdf-to-excel, pdf-to-jpg, pdf-to-word, powerpoint-to-pdf, protect-pdf, remove-background, resize-image, resume-builder, sign-pdf, split-pdf, trim-video, video-compressor, video-converter, word-to-pdf, xml-formatter-validator. I did not edit any status or receipt; they need re-audit and new receipts (T20 path). A production `build_deploy.py` will refuse until then.

**Tests.** `scripts/test_build_transforms.py` (8 cases): literal indent/blank lines kept, line-break comment kept, `'</td> <td>'` and regex kept, pre/textarea kept, text/plain script kept, markup gaps and code indent still removed, only the stamp field replaced (a `'PENDING_STAMP'` string in a script survives), missing field fails. All 8 pass; the same 4 cases above corrupt on the old code.

**Gate.** All steps exit 0 (reports/review/fix-T21-T25-gate.txt); `--verify` OK.

**Files.** scripts/build_and_stamp.py, scripts/build_deploy.py, scripts/test_build_transforms.py (new), manifests/tools.json and src/status.html (script-generated), Download Copy dist (script-written).
