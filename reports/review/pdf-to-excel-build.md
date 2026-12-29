# PDF to Excel (Tables) — build report (batch-25, Step 1)

Builder: Freebuff Desktop (Step 1 BUILDER / SELF_SMOKE), 2026-12-28. Page: `src/pdf-to-excel.html`.

## Size and shape
- File: 2,790,876 B raw / 878,969 B gzip, 2,066 lines. Zones: Y (4 zone markers, lines 3, 28, 150, 490, 1151, 1152, 2063).
- Own code: Zone 3 lines 491–1150, Zone 4 lines 1153–2063. 63 named functions + 35 `[SEC:]` anchors (all listed below).
- CSP: P2 exact line from the template (`connect-src 'none'`; `wasm-unsafe-eval`, `worker-src blob:`, `media-src blob:`).
- Inlined vendor code (unmodified except noted): SheetJS CE 0.20.3 (`xlsx.full.min.js`, 951,904 B, Apache-2.0); PDF.js 6.5.438 main `pdf.min.mjs` (474,284 B, ESM export -> `globalThis.pdfjsLib`, Apache-2.0); PDF.js worker `pdf.worker.min.mjs` (1,271,915 B, ESM export removed) as `<script type="text/plain" id="pdfjs-worker-src">` parked in `<!-- ===== VENDOR:` blocks between Zone 2 END and Zone 3 START. Vendored copies came from `v1-site\PdfToExcel\assets\vendor\`.

## Tag table (line numbers in src/pdf-to-excel.html)
| Tag | Line | Block |
| --- | ---: | --- |
| `[LIMIT]` | 492 | `[SEC:constants]` LIMITS: 30 pages, 200 cols, 2000 rows, 60 tables, scan < 4 chars, 250 MB refuse |
| `[DECISION]` | 502 | OCR tool is a plain link only (no fetch) |
| `[SECURITY]` | 656 | `[SEC:normalize-items]` PDF text items normalised, no HTML |
| `[SECURITY]` | 988 | `[SEC:export-matrix]` only strict numbers become numeric |
| `[SECURITY]` | 1047 | `[SEC:xlsx-write]` strings stay text, never formulas |
| `[SECURITY]` | 1080 | `[SEC:csv-guard]` formula injection guard |
| `[DECISION]` | 1154 | `[SEC:engine-boot]` worker from blob URL; no CMaps/fonts/WASM inlined |
| `[SECURITY]` | 1191 | `[SEC:state]` in-memory only, no storage |
| `[SECURITY]` | 1369 | `[SEC:render-preview]` textContent/value only |
| `[PERF]` | 1548 | `[SEC:extract]` one page at a time, yield, max 30 pages |
| `[SECURITY]` | 1649 | `[SEC:file-load]` type/size checks, PDF.js parse, text errors |
| `[LIMIT]` | 1650 | 250 MB PDF refuse, 30-page cap |
| `[ASSUME]` / `[TODO-REVIEW]` | — | none |

## All `[SEC:]` anchors (35)
constants 491, messages 505, pure-filename 571, page-range 609, normalize-items 655, build-lines 703, find-blocks 783, columns 818, numbers 896, header-heuristic 911, analyze-pages 930, export-matrix 987, sheet-names 1005, xlsx-write 1046, csv-guard 1079, csv-write 1100, pdf-error 1137, engine-boot 1153, state 1190, dom-refs 1207, message-ui 1246, render-controls 1323, render-tabs 1343, render-preview 1368, render-stats 1416, scan-notice 1480, state-reset 1507, extract 1547, file-load 1648, export 1728, events-file 1789, events-workspace 1838, events-theme 1971, web-only 2020, events-wire 2033.

## Features vs live copy (`v1-site\PdfToExcel`)
- Kept: PDF.js text extraction with page range (blank = all, max 30; "1-3, 5"; errors and cap warnings); table detection (line grouping, multi-cell blocks, column alignment with blanks/totals, header heuristic); editable preview (one tab per table, 16px cell inputs, Enter moves down a column, header select); XLSX export (one sheet per table `Page P Table T`, plain numbers numeric, values only, no formulas); CSV export of the current table with formula guard checkbox on by default; scan notice with OCR link; stats line; progress + Cancel; Clear; export names `helpercove-pdf-table-YYYYMMDD.xlsx/.csv`; caps 30 pages / 60 tables / 200 cols / 2,000 rows.
- Added: 250 MB PDF refuse limit (`LIMITS.pdfRefuseBytes`); Message strings moved into one `MSG` object; queued drag highlight; aria-label on cells and tabs; no `assets/` folder (all code in one file).
- Dropped: ads, tracking, service worker, shared header/footer, JSON-LD and canonical tags of the old site; PDF.js CMaps, standard fonts, icc and WASM decoders (not inlined; `connect-src 'none'` blocks fetching them). `isEvalSupported:false`, `useSystemFonts:true`.

## Self-check (run on the real file; scripts in `v1-site\hc-scratch\pdftoexcel_*` and temp)
- `python -I v1-site\hc-scratch\pdftoexcel_build.py` assembled the file from parts; `node --check` passed on own code, converted PDF.js main and converted worker.
- Static: no `innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket` in own code; 0 `[TODO-REVIEW]`; 0 `[ASSUME]`.
- Playwright headless Chromium from `file://` (35 checks, all pass): title, CSP meta, web-only hidden, `pdfjsLib`/`XLSX` globals; statement.pdf -> 2 tables, header `Date/Description/Amount/Balance`; edit cell -> XLSX read back with SheetJS (sheets `Page 1 Table 1`, `Page 2 Table 1`, edited text, -45.2 numeric); CSV (edited text, header row); header toggle; Enter moves down; re-extract range "1"; risky.pdf CSV guard (`'=`, `'+`, `'-`, `'@`; `-12.50` stays numeric); scan.pdf -> scan notice + OCR link; notable.pdf -> no tables; corrupt.pdf -> error text; not-a-pdf.txt -> error; range "99" -> "outside this PDF" error; Clear resets; long.pdf (35 pages) -> 30-page cap warning; light/dark theme toggle; contrast >= 4.5:1 on band, status, buttons, tabs, cell inputs, details in both themes; no sideways scroll at 320 and 768 px; 0 external requests; 0 console/page errors.
- Playwright over `127.0.0.1` http: keep block and nav visible; price-list.pdf -> 1 table; 0 external requests.

## Notes
- `[DECISION]`: PDF.js worker starts once from a blob URL with `GlobalWorkerOptions.workerPort` (same pattern as sign-pdf); one PDF is open at a time.
- `[DECISION]`: file size cap 250 MB added (live had none) to bound PDF.js memory use; message is in `MSG.fileTooBig`.
- `[IMPROVE]` (not done, out of scope): OCR notice wording uses the live copy text; no automatic OCR handoff.
- Tag table lists every `[SEC:]` anchor of the page (count checked: 35 in file, 35 above).
