# Build report: image-upscaler (batch-08, Step 1 BUILDER / SELF_SMOKE)
Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/image-upscaler.html`, 1,323 lines, 68,472 B raw / 19,779 B gzip.
Plain P0 page, no AI, no model, no storage, no network. Live path `/file-and-text/image-upscaler/` (rank 78), live copy `v1-site\ImageUpscaler` (Stage 1 only).
Zones: 4/4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure engine, Zone 4 DOM controller). Body class `tool hue-text`; category band, workspace card, `.keep`, prose, footer with ledger link and 2 closed details.
Functions: 52 (38 named in Zone 3/4 with JSDoc headers + 14 inline handlers in template theme/init code). `[SEC:]` anchors: 27 (all unique, lowercase, hyphenated).
CSP: exact P0 meta line (`connect-src 'none'`). No external resources, no inline network call, no storage API.

## Tag table (line numbers)
| Tag | Line | Note |
| :-: | :-: | :--- |
| [SECURITY] | 906 | `loadFile`: file type, size and name checked before decode; blob URLs revoked on failure |
| [SECURITY] | 972 | `upscale`: canvas + getImageData only; no HTML strings, network or storage |
| [SECURITY] | 1056 | `downloadResult`: name from `filenameFor()` only; blob URL revoked after 4 s |
| [SECURITY] | 1078 | `copySummary`: text from `summaryText()` only; temporary text box removed after use |
| [SECURITY] | 1133 | `onFileChange`: picked File goes straight to `loadFile` for validation |
| [SECURITY] | 1172 | `onDrop`: dropped files go through `loadFile` (same type and size checks) |
| [LIMIT] | 272 | Named constants: 100 MB file cap, 8000 px per-side cap, 30 MP warning, 200 MB memory warning, 0..100 sharpening |
| [DECISION] | 288 | Stage 2 AI super-resolution not shipped (live research gate failed); no model/worker/wasm; copy never says AI |
| [ASSUME] | 289 | 8000x8000 canvas (about 256 MB RGBA) can fail on small devices; the run catches it with a clear message |
| [PERF] | 536 | `boxBlurRGB`: one pass over every pixel; callers cap the result at 8000x8000 px |
| [PERF] | 566 | `denoiseRGBA`: one pass plus one blur pass over the source pixels |
| [PERF] | 592 | `unsharpRGBA`: one pass plus one blur pass over the result pixels (up to 8000x8000) |
| [PERF] | 971 | `upscale`: up to MAX_SIDE x MAX_SIDE pixels; breaks between passes keep the status text painted |
[TODO-REVIEW]: none.

## Features kept vs live
- Kept: JPG/PNG/WebP picker and drag-drop; 100 MB file cap; empty/type/decode error messages; 2x/3x/4x scale; 8000 px per-side cap with the same "over the 8,000 px per-side cap" message; over-30-MP warning; memory estimate (w*h*4, one decimal MB) and 200 MB warning; optional light denoise (0.6 blur blend, RGB only, alpha untouched); unsharp mask 0..100 default 40 (strength/100 * 1.1, alpha untouched); PNG keeps alpha, JPG fills white, WebP export at quality 0.92; before/after stage at matched zoom with compare slider; "Settings changed" dirty state that disables Download until re-run; fixed file name `helpercove-upscaled-YYYYMMDD.<png|jpg|webp>`; honest wording "enlarged with standard resampling and sharpening. It cannot create real detail that was not in the photo."; How it works / Honest limits / FAQ prose.
- Added: Reset button and Escape reset (clears image, result, options); "Copy summary" button (plain-text result facts, with a select-and-copy fallback); status live region wording; identifiers on all controls and labels.
- Dropped: ads and ad slots, tracking, shared site header/footer/settings dialog, service worker, JSON-LD meta, live-data hooks (`window.ImageUpscalerApp` test API).

## Self-check (temp copy in `v1-site\hc-scratch\sbx-upscaler`, outside the repo)
- `node --check` on the inline script: OK.
- Static checks: exact P0 CSP line; `PENDING_STAMP`; 4 zone markers; 27 unique `[SEC:]` anchors; banned tokens absent (innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/worker/wasm/Math.random); only GitHub HelperCove links; every named function has a JSDoc header; all referenced ids exist in the markup.
- Engine parity vs live `assets/core.js` in Node: 0 differences on `computeTargetSize`, `analyze`, `memoryEstimate` (8 cases incl. the 4000x2000 pass and 4001x2000 refuse boundary), `denoiseRGBA` and `unsharpRGBA` (alpha, edges, strength 0) and format/name helpers. Extra engine cases: 138 checks passed.
- Headless Chromium (Playwright, `file://` copy): 51 checks passed — 40x30 transparent PNG 2x with sharp 60 + denoise gives 80x60 with corner alpha 0 and opaque centre; 4x JPG export 160x120 downloads as `helpercove-upscaled-<date>.jpg`; dirty state disables Download; compare slider sets the clip position; text file and empty file show clear errors; Escape resets and clears; `.keep`/nav hidden on `file://`; theme toggles; no sideways scroll at 320/768/1280 in light and dark; 0 network requests; 0 console/page errors.
- Not run: the repo gate (the router runs it), the 8000 px memory path in a real browser, the clipboard write in a real browser (fallback message is handled).

## Notes for review
- [DECISION] Canvas `drawImage` with `imageSmoothingQuality = "high"` stays the resampler; the live ENGINES.md documents this as the Stage 1 fallback path.
- [IMPROVE] A very large sharpened result (8000x8000) may take seconds and much memory; the run is already capped and errors are caught, but a Web Worker pass could keep the page smoother.
- [ASSUME] `navigator.clipboard.writeText` may be refused on `file://`; the copy button then uses a temporary selected text box and reports a clear message if that also fails.
