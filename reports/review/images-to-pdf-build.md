# Build report: images-to-pdf (JPG to PDF / Images to PDF, demand rank 3)

- Source `src/images-to-pdf.html`: 139,057 B raw / 36,696 B gzip (before the build script). Pilot brought to the v2 standard; behaviour unchanged. CSP P0 exact line kept; Model(s): none.
- Zones Y/Y/Y/Y. Functions 71 (all have JSDoc with EDGE and WHY). `[SEC:]` anchors 52, unique. `MSG` at line 417; constants at line 400.
- Design B "Signs": shared CSS at top of Zone 2; body `tool hue-pdf`; header, band (PDF and documents), `.stage > .controls`, `.keep` (Download + Inspect), `.prose` guide/FAQ, `.foot` panels. `#buildBtn` is `.btn-main` in `.actions`. Page CSS uses signs variables only. All ids and hooks kept; `/*@include _shared/pdf-make.js*/` unchanged.

## Tag table (src line numbers)
| Tag | Lines | Note |
|---|---|---|
| SECURITY | 538, 555, 628, 677, 717, 779, 889, 907, 938, 1425, 1482, 1498, 1543, 1639, 2019 | header, PNG/JPEG/ICC/WebP/EXIF parsing, file checks, names, DOM build, decode, embed choice |
| LIMIT | 401 | 50 MB/image, 300 images, 100 MP, 192 MB redraws, 256 MB PDF, 576 MB work memory, 6000 px / 16.7 MP |
| LIMIT | 556, 629, 1005, 1020, 1499, 1544, 1977, 2087 | 100 MP header; 64 MB IDAT; canvas 6000 px / 16.7 MP; page 14,400 pt; 100 MP; 300 items / 50 MB; 192 MB redraws; 256 MB PDF / 576 MB work memory |
| DECISION | 309 | old "More File & Text tools" links to live helpercove.com pages removed in the restyle |
| DECISION | 1123, 2020 | plain-word read errors; passthrough first, redraw as fallback |
| PERF | 1220, 1935, 1976, 2086 | 576 MB budget before allocation; canvas caps; one page per turn |
| ASSUME / TODO-REVIEW | - | none |

## Features vs the live tool (same as the pilot)
- Kept 24: multi-select and drop, magic-byte detection, named skip/error reasons, samples, page cards, Up/Down and drag reorder, remove/clear, Match Image Size / Letter / A4, orientation, margins, shrink to fit, JPEG passthrough with EXIF rotation and optional metadata strip, PNG direct passthrough, canvas redraw paths, one image per page, no watermark, progress and Cancel, light/dark, all limits.
- LOST 1 (same as pilot): PNG passthrough for transparent, palette, tRNS or interlaced PNGs and ICC embedding; those PNGs are redrawn (capped at 6,000 px / 16.7 MP).
- Restyle only: layout, CSS variables, header/footer; removed the external "More tools" link list ([DECISION] line 309). Zone 3 logic unchanged; messages moved into `MSG`.

## Self-check
- CSP P0 exact; no network API, no `innerHTML`, no `eval`, no storage. `node --check` on the inline script: PASS.
- Headless Chromium smoke test on a temp copy (pdf-make inlined, served on 127.0.0.1): Load Sample Images -> 3 cards; Download PDF -> `images-to-pdf.pdf`, 210,863 B; Up/Down, Remove and Clear all work; theme button flips; 0 console errors; 0 outside requests; no sideways scroll at 320 and 768 px.
- Not checked here: the repo build script and Playwright suite (parent runs them), Firefox/Safari, dark-mode contrast, real file-picker Big 5 run, touch drag.
- [TODO-REVIEW]: none. [IMPROVE]: optional page preview; "redrawn" badge on cards.
