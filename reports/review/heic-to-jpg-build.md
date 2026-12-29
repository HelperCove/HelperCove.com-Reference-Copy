# Build report — heic-to-jpg (batch-24, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE) · 2026-12-27 · File: `src/heic-to-jpg.html`
Size: 1,428,664 B raw / 362,286 B gzip (gzip -9) · 1,434 lines · CSP: P0 exact (`connect-src 'none'`), no WASM, no worker
Zones: Zone 1 receipt header (lines 1-19); Zone 2 CSS 28-146, markup 150-303; Zone 3 316-681; Zone 4 683-1431
Scripts: 3 inline `<script>` blocks — libheif 305-309, fflate 311-313, own logic + controller 314-1432
Functions: 33 own functions (all with JSDoc headers); 29 `[SEC:]` anchors, all unique; no dead code
Vendor: libheif decoder extracted from heic2any 0.0.4 (MIT) `assets/vendor/heic2any.min.js`; fflate 0.8.2 (MIT) unmodified

## Tag table (line numbers)
| Line | Tag | Note |
|---|---|---|
| 318 | [LIMIT] | 60 photos, 40 MB per file, 25 MP per photo, quality 50-100, width list |
| 319 | [DECISION] | CONCURRENCY = 1: P0 CSP blocks workers, one photo decodes at a time |
| 329 | [DECISION] | YIELD_MS 30: paint gap before a blocking decode |
| 332 | [DECISION] | ZIP_LEVEL 0: store-only ZIP of already-compressed photos |
| 546 | [SECURITY] | decodeHeic: untrusted bytes, caps before ImageData, first frame only |
| 547 | [PERF] | decode is synchronous on the main thread; caller shows Converting first |
| 671 | [SECURITY] | buildZip: store-only, names made unique by uniqueNames |
| 833 | [SECURITY] | makeElement: file names only via textContent |
| 848 | [SECURITY] | buildItemElement: createElement + textContent, no HTML strings |
| 979 | [SECURITY] | processItem: bytes read only here; failures become plain row text |
| 1032 | [PERF] | schedule: CONCURRENCY 1 keeps memory to one photo |
| 1137 | [SECURITY] | addFiles: names/sizes/bytes only, other types skipped with notice |
| 1241 | [SECURITY] | downloadZip: unique names, bounded by finished blobs |
No `[ASSUME]`, `[TODO-REVIEW]`, `[MODEL]` or `[FALLBACK]` tags.

## Anchors (line)
317 constants · 336 messages · 375 file-type · 392 settings-validate · 423 canvas-quality · 440 format-bytes · 463 output-name · 483 unique-names · 516 target-size · 540 decode-heic · 600 encode-output · 665 zip-entries · 684 controller-state · 737 notice · 773 controls-sync · 794 summary · 842 row-build · 917 row-update · 972 process-item · 1026 queue-schedule · 1058 queue-reset · 1093 queue-add · 1131 files-add · 1236 zip-download · 1280 events-controls · 1324 events-files · 1362 init · 1370 theme · 1419 web-only.

## Features vs live HEICConverter
- Kept: all element ids and data hooks (`dropzone`, `fileInput`, `.seg-btn[data-format]`, `quality`, `qualityOut`, `qualityHint`, `maxWidth`, `notice`, `queuePanel`, `zipBtn`, `clearBtn`, `queueStatus`, `queueList`); JPG/PNG, quality 50-100 (default 88, debounce re-convert), max width Original/2048/1600/1200, no upscale; batch list with preview, dimensions, new size, Download/Remove per row; Download All as ZIP (`converted-heic-photos.zip`, unique ` (1)` names, store-only); Clear All; skipped non-HEIC notice; `Unsupported/corrupt HEIC file` row error; stale-run cancel on Clear All and settings change; blob URL revoke; same MSG-like texts and page guide (Windows/HEIC, iPhone Most Compatible, table, tips, 6 FAQs).
- Added: caps (`MAX_FILES` 60, `MAX_FILE_BYTES` 40 MB, `MAX_PIXELS` 25 MP) with plain messages; "Honest limits" section; white JPEG fill + PNG alpha (live behaviour); Escape-free (live had no reset shortcut).
- Dropped: GIF output (`toType: image/gif` and worker path); worker parallelism (3 -> 1); ad slots; file-count "unlimited" wording (now 60); JSON-LD/FAQ schema and shared site header/footer (v2 shell has its own).
- Vendor patch (libheif only, decoder logic unchanged): 3 embind/dynCall `new Function` wrappers replaced by closures (P0 CSP blocks string-to-code evaluation; needed for `HeifDecoder`, `get_width`, `get_height`, `display`), worker entry point (`processSingleImage` + `onmessage`) removed, runs on main thread (P0 CSP blocks workers). Dormant emscripten internals (XMLHttpRequest/IDBFS/importScripts helpers) remain in the vendor text but are not called on the decode path; runtime checks below confirm 0 requests and 0 storage.

## Self-check (temp copy outside the repo, Chromium headless over `file://`)
- `node --check`: OK on all 3 inline scripts. Static sweep: 0 `eval(`, 0 `new Function`, 0 `innerHTML`/`outerHTML`/`document.write`, 0 `localStorage`/`sessionStorage`/`fetch(`, no `wasm-unsafe-eval`, no `<script src`.
- Playwright 44/44 PASS: exact P0 CSP; 1 H1; 2 closed footer details; 0 CSP violations; 0 external requests; 0 page errors; 0 console errors/warnings. Decodes `tests/fixtures/sample-1.heic` (1440x960 -> 166,668 B JPG, magic `ffd8`) and `example.heic` (1280x854, 2-frame file -> first frame, 393,491 B). PNG switch re-labels and re-encodes (magic `89504e47`). Max width 1200 -> `1440x960 -> 1200x800`, `1280x854 -> 1200x801`. Quality 80% -> `80%`, rows re-done. ZIP has entries `sample-1.jpg`, `example.jpg` (2 entries). Broken `.heic` -> error row `Unsupported/corrupt HEIC file`; `.txt` skipped with notice; synthetic 62 files -> 60 rows + cap notice; `<img src=x onerror=...>.heic` name shows as text (`__xss` 0); remove row and Clear All OK; theme toggles both ways; no sideways scroll at 320/768/1280. On `file://` the `.keep` and nav are hidden and brand/category links lose `href`.
- Not run: `scripts/build_and_stamp.py` / `--verify` / repo Playwright spec (router gate runs them); Firefox/Safari; contrast measurement tool; print; touch.
- [DECISION] Main-thread decode: the live tool used a worker (`worker-src blob:`) and its decoder needs string-to-code evaluation, which no CSP profile allows (P2 allows WASM, not eval), so the page is P0 and decodes one photo at a time; limits text says so.
- No open `[TODO-REVIEW]`.
