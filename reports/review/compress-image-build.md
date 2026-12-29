# compress-image build report (2026-12-24)

Tool: Compress Image (demand rank 7, live path `/file-and-text/image-to-webp-avif-compressor/`).
Base: old pilot `v1-site\helpercove-v2-blueprint\src\compress-image.html`, brought to the v2 standard with behaviour unchanged.
- Source size: 108,432 B raw / 28,143 B gzip (src file; dist size comes from the build script).
- Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y. Zone 1: Builder+Annotator Freebuff Desktop (Claude) 2026-12-24; `SHA-256 (dist): PENDING_STAMP`.
- CSP: exact P0 line, unchanged. `/*@include _shared/zip.js*/` and `/*@include _shared/image-io.js*/` unchanged.
- Counts: 42 `// [SEC:]` anchors (unique), 126 `function` occurrences (tool code plus inlined shared helpers); every tool function has a JSDoc header; all user messages moved into one `MSG` object (wording unchanged).
- Style: design B "Signs" shared CSS pasted into Zone 2; body `class="tool hue-img"`; header `.head` (brand wave svg, All tools nav, `#themeBtn`), `.band` ("Images and design" + H1), `.controls` box, `.keep` ("Download this tool" + Inspect link), `.prose` guide/FAQ, `.foot` two closed panels. Page CSS uses only signs variables; no gradients, shadows or tints. `[SEC:theme]` and `[SEC:web-only]` added as in `resize-image.html` (brand and category links lose `href` on `file:`).

## Tags
| Tag | Line | Note |
|---|---|---|
| SECURITY | 608 | file type gate: real MIME type wins over extension |
| SECURITY | 951 | row DOM built with createElement/textContent only |
| SECURITY | 1370 | addFiles: supported types + file/batch caps (HCImg.checkFile) |
| LIMIT | 485 | `MAX_OUTPUT_DIMENSION` = 12,000 px |
| LIMIT | 486 | `CANVAS_MAX_PIXELS` = 16,700,000 px (about 4096 x 4096) |
| LIMIT | 492 | `ZIP_FILE_NAME` = `optimized-images.zip` |
| LIMIT | 1370 | 300 files / 256 MB per batch / 50 MB per file |
| LIMIT | 1426 | folder drop depth 8, 400 children per folder, 600 entries per scan |
| PERF | 487 | preview JPEG capped at 512 px (`PREVIEW_MAX_SIDE`) |
| PERF | 1163 | preview built from the validated handle; canvas freed in finally |
| PERF | 1225 | one image at a time in the page, generation token discards stale results |
| PERF | 1541 | ZIP built in memory, generation token stops it on Clear/new files/new run |
| DECISION | 489 | AVIF uses only the browser's native canvas encoder; no compiled codec (P0 blocks WASM) |
| DECISION | 490 | batch caps keep every output in memory for the ZIP; larger batches must be split |
| ASSUME | 491 | `HCImg.LIMITS.maxBatchFiles` (300) and `maxBatchBytes` (256 MB) are the shared helper's values |

No `[TODO-REVIEW]` left open. No dead code found; the pilot's unused `dialog` close-row div is kept because the markup is unchanged.

## Features vs the live tool (from the pilot report `reports/compress-image-build.md`)
Kept 21 features exactly as in the pilot: files/folder pickers, drag-drop folders, 4 presets, quality slider, 4 resize modes, suffix, row sizes/badges/hints, debounced live re-run, stale-result discard, Compare dialog with split slider, row Download, Download All (.ZIP), summary line, Remove/Clear all, progress + Cancel, EXIF orientation and metadata strip, AVIF feature check, transparency/JPEG flatten, theme, guide/table/FAQ + FAQPage JSON-LD, limits, zero network.
Still dropped (same as pilot, all recorded as `[DECISION]`): compiled AVIF encoder (WASM blocked by P0), background worker pool (single file, no workers), "unlimited" batch (300 files / 256 MB caps).

## Self-check
- CSP meta present and equal to P0: yes (checked by string match).
- Zero network: no fetch/XHR/WebSocket/beacon in the page or its two includes; **not browser-tested in this run** (parent runs build + Playwright).
- No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, inline handlers: yes (user text uses `textContent`).
- Build script and Playwright: **not run here** (by instruction). Main script extracted and `node --check`: pass. Every `getElementById` id exists in the markup.
- Big 5 inputs, 320 px layout, light/dark contrast, keyboard and the 142 pilot tests: **not re-run in this run**; the pilot's own suite covered them before the restyle.

## [IMPROVE] ideas (not done)
- Pilot lead F1 (low): over 300 files / 256 MB, offer per-file download or ZIP parts instead of skipping.
- Add an optional no-AI/AI pair later only if the owner asks (rank 7 is not an AI tool in the 100-tool plan).
