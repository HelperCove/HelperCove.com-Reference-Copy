# Excel / Spreadsheet to PDF — build report (Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE) — 2026-12-28
File: `src/excel-to-pdf.html` — 1,594,865 B raw / 580,124 B gzip — 2,430 lines
Zones: Y — Zone 1 receipt (`PENDING_STAMP`); Zone 2 CSS lines 28–152 and markup 157–356; Zone 3 pure logic 408–1268; Zone 4 DOM controller 1269–2425. All markers present, each once.
Inlined vendor scripts (live vendored files, unmodified): pdf-lib 1.17.1 (MIT) lines 358–376; SheetJS CE xlsx 0.20.3 (Apache-2.0) lines 377–404. Only the pdf-lib source-map comment line was removed.
Functions: 75 `function` declarations + 6 arrow consts; `[SEC:]` anchors: 31, all unique; CSP: exact P0 string from `src/template-master.html`; no `wasm-unsafe-eval` in the file.
## Tag table (line numbers, own code only)
| Tag | Line | Meaning |
| --- | ---: | --- |
| `[SECURITY]` | 654, 682 | Untrusted CSV/TSV text: delimiter sniff counts characters; own state-machine parser, no code runs. |
| `[SECURITY]` | 1384, 1433, 1681, 1770 | File text, sheet cells, headings and preview cells reach the page through `textContent` only. |
| `[SECURITY]` | 2042, 2155 | Export makes PDF bytes in a Blob; download uses a local `blob:` URL only. |
| `[LIMIT]` | 411–418, 635 | 5,000 rows, 30 columns, 25 MB file cap, 5 MB warning, 3 wrapped lines, font 6–14 pt, preview 20 rows. |
| `[LIMIT]` | 748, 923, 1002, 1239, 1434, 1495, 1771 | Same caps in normalize/read/preview; title cut to 80 chars; 0.5 pt shrink steps to 6 pt; sheet read caps. |
| `[DECISION]` | 437 | Title 16 pt bold, subtitle 10 pt, page number 8 pt (as in the live tool). |
| `[DECISION]` | 445 | Every string the script shows lives in one `MSG` object. |
| `[DECISION]` | 1296 | Memory only: no storage, cookies, or logs. |
| `[DECISION]` | 1332 | pdf-lib is inlined as a script block; nothing is loaded at run time. |
| `[DECISION]` | 1925 | Exported PDF is always light so it prints and reads on white in both themes. |
| `[DECISION]` | 2330 | Escape shortcut added (live had none); it calls the same `resetAll()` as Clear. |
| `[TODO-REVIEW]` | — | none |
| `[ASSUME]` | 546 | pdf-lib Helvetica uses WinAnsi encoding (coverage table in `[SEC:winansi]`). |
| `[PERF]` | 683, 749, 924, 1003, 2041 | Single passes; 5,000 x 30 cap; 12 longest values sampled per column; one page per event-loop turn. |

## `[SEC:]` anchors (all 31, line numbers)
| Anchor | Line | Anchor | Line |
| --- | ---: | --- | ---: |
| `constants` | 409 | `msg-templates` | 444 |
| `winansi` | 544 | `cell-text` | 601 |
| `file-check` | 614 | `delimiter` | 645 |
| `parse-csv` | 673 | `rows-normalize` | 720 |
| `model` | 787 | `numeric` | 821 |
| `row-range` | 863 | `page-geometry` | 885 |
| `wrap` | 912 | `layout` | 994 |
| `naming` | 1196 | `warnings` | 1246 |
| `state` | 1274 | `pdf-fonts` | 1325 |
| `messages` | 1353 | `file-load` | 1425 |
| `model-ui` | 1643 | `preview` | 1763 |
| `render-page` | 1919 | `export` | 2034 |
| `events-file` | 2168 | `events-columns` | 2254 |
| `events-options` | 2279 | `events-keys` | 2322 |
| `theme` | 2335 | `web-only` | 2384 |
| `init` | 2397 | | |

## Features vs live (`v1-site\SpreadsheetToPdf`)
- Kept: own CSV/TSV parser (quoted fields, doubled quotes, embedded newlines, CRLF/LF/CR, BOM, comma/semicolon/tab/pipe sniffing); XLSX workbook read with sheet picker (SheetJS); 5,000-row and 30-column caps with warnings; header toggle; row range with clamp; column picker (Select all / Clear all / untick); 20-row preview; title and subtitle; A4/Letter; auto/portrait/landscape (auto landscape at 5+ columns); font 7–12 pt choices; fit-to-width auto-shrink; repeat header; page numbers; gridlines; zebra; right-aligned numeric columns; WinAnsi replacement and long-cell ellipsis warnings; page estimate before export; progress and Cancel; `helpercove-table-report-YYYYMMDD.pdf`; no watermark.
- Added: `[SEC:]` anchors, JSDoc on every function, one `MSG` object, Escape clears when not busy, hidden `#toolHeading` heading, static "Keep a copy" block, FAQ as headings.
- Changed/dropped: live vendor script loader -> libraries inlined; ad slots, Google ad script, shared site header/footer, JSON-LD and page print CSS dropped; column picker and FAQ are no longer `<details>` (page keeps exactly 2 closed footer details; all ids kept, `colSummary` is now a `<p>`); `#fileInput` and all live ids kept.

## Self-check (temp copy outside the repo; temp files since deleted)
- Static: CSP equals template P0; no `wasm-unsafe-eval`; own code 0 hits for `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `indexedDB`, `document.cookie`, script-element creation; 1 H1; 2 closed details; `PENDING_STAMP`; `node --check` OK.
- Vendor: pdf-lib 0 hits for those tokens. SheetJS has 1 `innerHTML` read (its HTML-table reader, never called here: only `XLSX.read` and `XLSX.utils.sheet_to_json` are used) and 0 eval/Function/fetch/storage.
- Playwright Chromium on the `file://` copy, offline context: 65 checks, 0 fail — CSV, TSV, XLSX multi-sheet load and sheet switch; preview, numeric alignment, estimate line; 4 exports (CSV, XLSX, wide 3 pages, cancel) with PDF magic/EOF; estimate pages = PDF pages (3 = 3, `Page 1 of 3` .. `Page 3 of 3`); cancel downloads nothing; range and zero-column errors disable Export; header toggle; XSS cell stays text (no img, no script run); .xls, .txt, corrupt .xlsx and blank CSV refused with clear messages; 5,000-row and 30-column caps, long-cell and CJK warnings; header-only message; Escape clears; theme toggle; no sideways scroll at 320/768/1280 px; 0 outside requests, 0 console/page errors, 0 CSP violations.
- PyMuPDF text check of exported PDFs: selectable text with header row, `Smith, Jane`, `José Núñez`, `café €5`, `$2,000.00`, `Page 1 of 1`; XLSX report holds the Sales sheet rows; no HelperCove name or URL in the PDF.
- Contrast (computed, WCAG 2.x): light ink 18.9, muted 10.4, link 7.9, err 7.3, warn 6.8, band 16.5; dark ink 18.7, muted 11.7, link 9.6, err 9.2, warn 11.6, band 17.1; all >= 4.5:1. Not run: gate (`build_and_stamp.py`), screenshots, Firefox/Safari.
- [IMPROVE] A smaller SheetJS build (XLSX-only reader) could cut about 300 KB later; not swapped here to keep the reviewed live vendor file.
## Notes
- [DECISION] The two vendor libraries are 1.58 MB of the 1.59 MB file (580 KB gzip, under the 3 MB budget); inlining is required for P0 "one file, works offline". SheetJS `full` also carries writers we never call.
- [DECISION] The 2-column preview and the page never use library HTML/write paths: only `XLSX.read`, `XLSX.utils.decode_range`, `sheet_to_json`, `PDFDocument`, `embedFont`, `drawText`, `drawLine`, `drawRectangle`, `save`, `rgb`.
