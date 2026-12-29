# image-format-converter build report (rank 10, live /file-and-text/image-format-converter/)

Builder+Annotator: Freebuff Desktop (Claude) 2026-12-24. Source: old top-10 pilot (`helpercove-v2-blueprint/src/image-format-converter.html`) brought to the v2 standard; tool behaviour unchanged.
File: `src/image-format-converter.html` - 106,870 bytes source, 1,953 lines. Dist size/gzip: set by the build run (not run here; shared dist is owned by the parent run).

## Structure
- Zones: Zone 1 Y (new receipt, `PENDING_STAMP`), Zone 2 Y (shared design B "Signs" CSS copied verbatim from `todo/signs-1.md`, then page CSS with signs variables only; body `tool hue-img`), Zone 3 Y, Zone 4 Y.
- `[SEC:]` anchors: 52, all unique. JSDoc headers: 81 blocks (every function, IIFE, event handler, inline callback). MSG object holds all user-facing error and status text; named constants for limits, encoder sizes and yield masks.
- `_shared/zip.js` and `_shared/image-io.js` included unchanged; unused pure helpers kept for the pilot Node tests. CSP: P0 line unchanged, exact. No network path, no storage call.

## Risk tag table (src line numbers)
- 381 DECISION shared HCImg/HCZip keep their own error strings. 401 LIMIT 100 files, 256 MB batch, 16,384 px side, 16.7 MP canvas, quality 10-100.
- 410 DECISION batch 256 MB instead of live 500 MB. 411 DECISION first frame only, single-frame GIF palette, 24-bit BMP. 412 DECISION pure helpers kept for pilot tests.
- 417-418 PERF GIF yield masks. 510 SECURITY parseNumber. 596 SECURITY sanitizeBaseName. 620 SECURITY validateTemplate. 648 SECURITY formatFileName. 694 SECURITY isSupportedInput. 717 SECURITY sniffImage.
- 785 PERF encodeBmp. 870 PERF GIF quantize tables. 920 PERF encodeGifAsync chunk yields. 1005 LIMIT validateBatch. 1080, 1096 PERF output/scratch memory estimates.
- 1173 SECURITY readSettings. 1214 SECURITY addFiles checks. 1281 SECURITY itemRow textContent only. 1453 PERF convertItem reserves first. 1655 LIMIT downloadZip entries in memory, STORE.
No `[TODO-REVIEW]` or `[ASSUME]` tags left open.

## Features (from the pilot report vs live tool)
- Kept 24 of 24 pilot features (inputs PNG/JPG/WebP/BMP/GIF first frame/ICO; outputs PNG/JPG/WebP/BMP/ICO/single-frame GIF; quality; ICO 16/32/48/256; max width/height never upscaling; background colour; rename tokens with validation; unique names; Cancel; progress; row Download/Remove; ZIP; per-file errors; EXIF strip; theme; ARIA; guide + FAQ + JSON-LD). LOST: none.
- Changed vs live (as pilot): 50 MB per image, 256 MB per batch (live 500 MB), 16.7 MP output canvas cap, shared HCZip writer, fixable failed rows retry with Convert again.

## Self-check
- Static: CSP meta present and exact; 0 `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`document.write`/`eval`/storage/fetch/XHR/WebSocket; all original ids kept; old message wording compared string-by-string (none lost); `node --check` passes.
- Headless Chromium smoke on a temp inlined copy (file://, script outside the repo): loads with no console or page errors; 0 requests outside the page; brand/nav/keep hidden on file:; theme toggle flips data-theme and label; bad rename pattern shows "Rename pattern cannot contain /, \ or .." plus "Fix the highlighted settings before converting."; 1 PNG converts to WebP with a blob Download link; ZIP downloads `helpercove-images-webp-<stamp>.zip`; Reset restores empty state; no sideways scroll at 320 px.
- Not checked here: dist build and Playwright suite (parent run), BMP/ICO/GIF outputs in browser, Big 5 invalid files in browser beyond reading the checks, dark-mode contrast review, screen readers.

## [IMPROVE]
- Add an automated browser check for BMP, ICO and GIF outputs and the Big 5 invalid inputs.
