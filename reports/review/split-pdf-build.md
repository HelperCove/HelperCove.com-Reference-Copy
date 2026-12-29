# Split PDF — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-27)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE)
File: `src/split-pdf.html` — 1,086 lines; 616,014 B raw / 237,990 B gzip (budget: <= 10 MB raw / <= 3 MB gzip)
Zones: Z1 Y (1-20) · Z2 Y (CSS 28-125, markup 129-227) · Z3 Y (273-578) · Z4 Y (580-1083). CSP: P2 exact (line 25).
Functions: 32 named functions, 33 JSDoc headers (Zone 3 + Zone 4). Anchors: 24 unique `[SEC:]` anchors.
Vendored code (inlined, unmodified; MIT licence text in the HTML comment at lines 228-248):
- pdf-lib 1.17.1: lines 249-266 (source-map comment line removed)
- fflate 0.8.2: lines 267-270

## Risk tag table
| Tag | Line | Note |
| --- | --- | --- |
| `[LIMIT]` | 275 | constants: 150 MB file cap, 5000 page-button cap, 1024 header scan, 15 s URL revoke, ZIP level 0, 80-char name base |
| `[DECISION]` | 671 | no page thumbnails (pdf.js not loaded); grid shows page numbers; range box works for very large PDFs |
| `[SECURITY]` | 747 | file bytes reach pdf-lib only after type, size, empty and %PDF- header checks |
| `[LIMIT]` | 748 | 150 MB cap checked on file.size before arrayBuffer() reads the bytes |
| `[SECURITY]` | 809 | blob URL from output bytes only; output names sanitized; URL revoked after 15 s |
| `[DECISION]` | 852 | selected pages are always saved in ascending page order (same as the live tool) |
| `[SECURITY]` | 893 | drop, picker and Change PDF share one path; first file only; busy guard |

`[ASSUME]`: none. `[TODO-REVIEW]`: none.

## `[SEC:]` anchor table (line)
274 constants · 284 messages · 323 format · 354 file-name · 417 file-check · 432 errors · 449 range-parse · 486 range-format · 518 selection · 539 compute-split · 556 compute-zip · 581 controller · 670 render-grid · 711 render-selection · 746 file-load · 808 download · 832 render-queue · 851 split-one · 872 split-zip · 892 events-file · 960 events-select · 1021 events-split · 1026 theme · 1068 web-only

## Features kept vs live (split side of PDFSplitterMergerStamper)
- One PDF at a time: drop zone / file picker, Change PDF, Remove; file bar shows name, page count and size.
- Page range box with the live parse rules (unicode dashes, spaces around "-", "1-3, 5, 8-10", repeats listed once, 1-based, errors for bad token / reversed / past end shown under the field, buttons disabled).
- Page grid: one toggle button per page (number + check mark, `aria-pressed`); click toggles and rewrites the range box; Select all, Clear; hint shows "n of total pages selected".
- Download Selected Pages (1 PDF): pdf-lib `copyPages` keeps original content, rotation and boxes; name `<base>_selected-pages.pdf`.
- Download Each Page Separately (.ZIP): one single-page PDF per selected page, stored ZIP (fflate, level 0); name `<base>_pages.zip`, entries `<base>_page-<n>.pdf`.
- Errors: not a PDF, empty, missing %PDF- header, password-protected (`EncryptedPDFError`), damaged, zero pages; busy line while working; success line with the file name.
- Kept ids: `pdfInput`, `dropZone`, `dropTitle`, `dropHint`, `singleFileBar`, `singleFileName`, `singleFileInfo`, `changeSingleBtn`, `removeSingleBtn`, `splitEmpty`, `splitControls`, `rangeInput`, `rangeError`, `splitHint`, `splitGrid`, `selectAllBtn`, `clearSelectionBtn`, `splitPdfBtn`, `splitZipBtn`, `statusMessage`, `workspaceCard`.

## Dropped / added vs live
- Dropped: Merge, Reorder & Rotate and Stamp modes with their tabs (separate v2 tools; this page is Split PDF only); page thumbnails (pdf.js + worker, Apache-2.0, ~1.4 MB, not loaded — see `[DECISION]` 671); shared site header/footer, ads, service worker, offline manifest.
- Added: 150 MB size cap checked before reading; page grid capped at 5000 buttons (larger PDFs use the range box); Escape clears the selection; Reset button clears the workspace; theme button (memory only); `[data-web-only]` hidden on `file://`.

## Self-check (temp files outside the repo, deleted after)
- `node --check` on all 3 inline scripts: OK.
- Playwright Chromium, `file://`: 49/49 checks passed; 0 outside requests, 0 console errors, 0 CSP violations. Covers: initial state, 2 closed details, 1 H1, no sideways scroll at 320/768/1280, bad-file message, load sample-3page.pdf (3 cards, info line), range errors (past end, reversed, bad token, aria-invalid), "1-2, 2" -> 2 selected, card click -> 3 selected and range "1-3", PDF download (name, %PDF- header, status), ZIP download for pages 1 and 3 (name, PK header, status), Clear / Select all / Escape, theme toggle, Remove, Reset, 2-page load.
- Output check (Python): one.pdf has 3 pages; two.zip entries `sample-3page_page-1.pdf` and `sample-3page_page-3.pdf` are 1-page PDFs with the original page text (PyMuPDF).
- Not run: `scripts/build_and_stamp.py`, the gate, Firefox/Safari, contrast measurement, a 5000+ page PDF, a 150 MB file, an encrypted PDF.

## Notes for review
- `[IMPROVE]` `[SEC:file-load]` parses the PDF once to count pages and again inside `buildSelectedPdf` / `buildZipEntries`; the source bytes stay immutable and each job gets a fresh document. Memory use on very large PDFs was not measured.
- P2 CSP is used as the brief states; the inlined engine is pure JS (no wasm, no worker, no media), so the extra P2 allowances are not used.
