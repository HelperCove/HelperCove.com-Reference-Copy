# pdf-image-extractor — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-28)

- File: `src/pdf-image-extractor.html` — 1,817,232 B raw / 542,924 B gzip, 1,549 lines.
- Zones: 2, 3, 4 present (Zone 1 receipt header at top, same as template). CSP line = exact P2 from docs/01 (worker-src blob:, media-src blob:, wasm-unsafe-eval).
- Page code: 41 functions (classic script L265-1491), 25 `[SEC:]` anchors (unique). Vendor: PDF.js 6.5.438 main 474,284 B as inline `<script type="module">` (L1520-1549, Apache-2.0 header kept; trailing `export{}` removed, it already sets `globalThis.pdfjsLib`); worker source 1,271,915 B as `<script type="text/plain" id="pdfjs-worker-src">` (L1492-1519; `export{}` removed and `import.meta.url` -> `self.location.href` so it runs as a classic blob worker). Source: `v1-site\PdfImageExtractor\assets\vendor\pdfjs\`.

## Tag table (current line numbers)

| Tag | Lines |
|---|---|
| [LIMIT] | 268 (LIMITS: 150 MB file, 500 images, min size 1-512 px default 16, 64 MP per image, JPEG 0.92, 5 s object wait, 4 s URL linger) |
| [SECURITY] | 343 (pixel decoders: fixed 4-byte output, sizes from the PDF.js image object) |
| [DECISION] | 867 (worker text inlined as text/plain script, started per open as blob worker, no request on load); 1230 (isEvalSupported:false, disableFontFace, useSystemFonts:false; CMaps/fonts/WASM decoders not inlined) |
| [TODO-REVIEW] | none |
| [ASSUME] | none |

## [SEC:] anchors

constants 267, messages 285, decode-pixels 342, scan-ops 425, input-checks 460, names 523, zip 588, element-refs 728, state 761, messages-dom 776, busy-ui 823, engine-boot 866, reset 897, encode 966, render 997, export 1073, file-load 1123, read-object 1165, extract 1191, password 1240, password-submit 1378, cancel 1397, events 1421, theme 1440, web-only 1476.

## Features vs live (v1-site\PdfImageExtractor)

- Kept: one PDF (picker; type/name check, `%PDF-` header sniff in first 1024 B, 0 B and >150 MB rejected), blank=all or `from-to` 1-based range (hyphen or dash), min size 16 default 1-512, PNG default / JPEG q0.92 white behind transparency, operator-list scan (`paintImageXObject`, `paintImageXObjectRepeat` deduped per page, inline and inline-group images), kinds 1/2/3 + ImageBitmap, gallery grouped by page with name/size/Download, stored-ZIP writer (own CRC-32) `helpercove-pdf-images-<base>.zip`, names `page-PP-img-II.ext`, 500-image cap with "Stopped at 500 images", inline password prompt (memory only), Cancel keeps finished images, Reset, all messages and limits.
- Added: 64 MP per-image guard (skip, named limit); Escape cancels while busy; each image keeps one blob URL for the whole run (redraws no longer revoke a URL that a thumbnail is still loading); fresh PDF.js worker per document open (PDF.js destroys its worker with the loading task).
- Dropped: live ads/tracking/JSON-LD/site header/footer/service worker; drag-and-drop zone (plain file input only); PDF.js optional CMaps, standard fonts and JPEG 2000/JBIG2 WASM decoders (not inlined; noted on the page). Live copy `core.js` + `app.js` logic ported into Zones 3-4.

## Self-check (run on a temp copy outside the repo: user-home\AppData\Local\Temp\pie-test-copy.html)

- Chromium via repo `node_modules` Playwright, `file://` page in an offline context: 0 outside requests, 0 CSP violations, 0 page/console errors at load and during open/extract.
- Synthetic 32x32 RGB XObject PDF: 1 card `page-01-img-01.png`, summary "1 embedded image found on 1 page.", thumbnail naturalWidth 32, Download ZIP = 268 B file with PK signature and name `helpercove-pdf-images-sample.zip`; Reset clears gallery/summary; theme button -> dark; 320 px viewport scrollWidth == clientWidth (0 overflow).
- Second extract after the first works (fresh worker); JPEG option -> `page-01-img-01.jpg` (32 x 32 px); min size 100 skips the 32 px image; min size 0 and range 5-9 show field errors; .txt file shows "This file is not a PDF".
- Not checked here: encrypted PDFs, cancel mid-run on a large PDF, CJK / JPEG 2000 / JBIG2 PDFs, browsers other than Chromium. Build scripts and test copies are in the temp folder only.

## Notes

- [DECISION] Module blob workers failed under this P2 CSP (worker load error, no violation event), classic blob workers work; the worker is converted to classic at build time.
- [IMPROVE] If later batches need JPEG 2000/JBIG2 PDFs, add the PDF.js wasm/fallback files through the same inline pattern; not needed for rank-51 scope.
