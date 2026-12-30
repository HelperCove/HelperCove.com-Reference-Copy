# fix-T06: sign off changed tools (patch 1)

Branch fix/T06-patch1. Nothing committed or pushed. No receipts, ledgers or tests edited. Nothing marked PASSING by hand.

## Problem
Audit of 2026-12-30 found bugs fixed by `1-bug-fixes.patch`. T06 applies it, rebuilds, tests, and re-reviews the changed tools.

## Cause / change (patch 1)
`git apply` succeeded with no failed hunks. 28 files in the patch (the stat lists markdown-to-pdf-converter twice) plus `manifests/tools.json` from the build = 29 files changed (89 insertions, 69 deletions).

- markdown-to-pdf-converter: Latin-1 (160-255) letters map to WinAnsi codes instead of `?`; glyph widths for accented letters; xref/object count `5+2n` -> `6+2n` (file index was one entry short); help text says Latin-only.
- barcode-generator: `validRows()` used `page.batchState.rows.length` as a guard, so an empty batch re-called `checkBatch()` -> `updateSheetInfo()` -> `validRows()` forever. Now `page.batchState || checkBatch()`.
- base64-encoder-decoder: `#file-input,.filerow` max-width/min-width CSS (narrow-screen overflow).
- logo-maker: `.thumb.t-light .cap` colour #555 (contrast on white thumbnail).
- split-pdf: file input moved out of the `role=button` dropzone, given its own aria-label (no interactive child inside a button).
- movie-maker, trim-video, video-converter, zip-unzip: removed long `aria-label` from the `role=button` drop zones (label-in-name; the visible text names the control).
- Site pages (about, contact, privacy, sponsors, terms, status, 9 category hubs) and generators: `role="region" aria-label="Page heading"` on the band; status note writes `PENDING&#95;STAMP` so the stamp replacer cannot rewrite it (HC-031).
- deploy/_headers: `X-Frame-Options: DENY`, `Strict-Transport-Security: max-age=31536000`.
- scripts/build_deploy.py: service-worker cache key now hashes sw.js plus every published file (HC-004).

## Changed tool list
Tool pages in manifests/tools.json whose source changed: **9**
1. barcode-generator
2. base64-encoder-decoder
3. logo-maker
4. markdown-to-pdf-converter
5. split-pdf
6. movie-maker
7. trim-video
8. video-converter
9. zip-unzip

The fix list says 11. I count 9 tool pages. The other 15 changed src files are site pages (6) and category hubs (9); they are not in the tool manifest. I could not find a set of 11 in the patch; the review text gives no names. Needs the owner to say which 2 extra are meant.

Build effect on manifests/tools.json: the 8 tools other than markdown-to-pdf went PASSING -> BUILT-NOT-SIGNED (receipt hash no longer matches). markdown-to-pdf was already BUILT-NOT-SIGNED. Also cron-dst-schedule-previewer, electricity-cost-calculator, html-to-pdf-converter, yaml-json-toml-converter went BUILT-NOT-SIGNED -> PASSING; the build derives this from receipts already on main (PR #3), I did not edit them. Count still 138.

## Build
Commands run in order: generate_status_report.py, build_and_stamp.py, build_and_stamp.py --verify. All exited 0.
Output (293 lines, all `[OK]`; full text in /tmp/build.txt, not kept):
- `[OK] Generated src/status.html (138 tools, 110897 B)`
- one `[OK] <slug> P<n> raw=... sha=...` line per tool page (138 tools)
- verify: `[OK] <page>.html` for each of 154 pages in ../HelperCove.com-Download-Copy/dist, no failures.
Build wrote to ../HelperCove.com-Download-Copy/dist (build output only; 29 dist files modified there).
build_deploy.py was not run (it writes a deploy tree); I only checked it parses.

## Tests
`DIST_REPO='../HelperCove.com-Download-Copy' npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js`
Result: `336 passed (1.9m)`, exit 0, no failures, no test changed.

## Focused checks (temp scripts outside the repo)
- Markdown to PDF, input `café naïve ü ñ 😀 Привет`: PDF text is `(caf\351 na\357ve \374 \361 ? ??????) Tj`. Accents kept, emoji and Cyrillic show `?` as the new help text says. Strict xref read of a 14-page-object PDF: /Size 14, startxref lands on `xref`, 14 entries, every offset points at `N 0 obj`, 0 bad. (Not tested with an external PDF reader.)
- Barcode empty batch + Check: HEAD source throws `RangeError: Maximum call stack size exceeded` (x2); patched src and built dist throw nothing; a 1-row batch still reports "1 valid, 0 with errors."
- deploy/_headers has both new headers in the `/*` block.

## Per-tool re-review (diff read plus checks above)
| Tool | Finding | Result |
|---|---|---|
| markdown-to-pdf-converter | accents lost, bad xref | PASS (checked in PDF output) |
| barcode-generator | empty-batch recursion | PASS (reproduced before, gone after) |
| base64-encoder-decoder | file row overflow | PASS on diff (CSS only; no visual check at narrow width) |
| logo-maker | light thumbnail caption contrast | PASS on diff (#555 on white is about 7:1; no screenshot) |
| split-pdf | input inside role=button | PASS on diff; tests pass; file-chooser click path not hand-tested |
| movie-maker | drop zone label | PASS on diff, same change |
| trim-video | drop zone label | PASS on diff, same change |
| video-converter | drop zone label | PASS on diff, same change |
| zip-unzip | drop zone label | PASS on diff, same change |

"PASS" here is my re-review result only. It is not a sign-off: statuses stay BUILT-NOT-SIGNED until the normal receipt process signs them.

## Files changed (29 in this repo)
deploy/_headers, manifests/tools.json, scripts/build_deploy.py, scripts/generate_category_pages.py, scripts/generate_status_report.py, and 24 src/*.html (the 9 tools above, about, contact, privacy, sponsors, terms, status, and 9 category hubs). Plus build output in ../HelperCove.com-Download-Copy/dist.

## Incident
I ran `git stash -- src/barcode-generator.html` by mistake during checks and popped it straight away; the diff for that file is back to +2/-1 and the checks above were rerun on the restored file.
