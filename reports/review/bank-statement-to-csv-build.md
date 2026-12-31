# bank-statement-to-csv — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-31)

- File: `src/bank-statement-to-csv.html` — 2,485 lines; 1,631,742 B raw / 449,472 B gzip. Size comes from the inlined PDF.js 3.11.174 engine (`pdf.min.js`) and its worker (`pdf.worker.min.js`), both copied from `C:\WEBSITES\BankStatementPDFToCSV\assets\vendor\` (Apache-2.0, `pdfjs.LICENSE.txt`).
- Zones: Zone 1 receipt Y · Zone 2 CSS + Markup Y · Zone 3 pure logic Y · Zone 4 DOM Y (exact markers). Body class `tool hue-text`; band link `pdf-tools.html` "PDF and documents".
- Functions: 69 named + 2 IIFEs. `[SEC:]` anchors: 58 unique (`constants, messages, parse-lines, parse-round, parse-dates, parse-date-parts, parse-date-format, parse-money, format-money-grouped, parse-token, parse-user-amount, parse-line-tokens, parse-columns, parse-header-cols, parse-merge-candidate, parse-transaction, parse-extract, parse-year, export-matrix, export-csv-escape, export-tsv, summary, sample-pdf, sample-bytes, state, helpers, config, render-table, render-inputs, render-rows, render-row, render-summary, render-raw, row-model, row-edit, amount-edit, cell-input, cell-change, row-add, pdf-load, password-ui, pdf-read, pdf-pages, pdf-errors, sample-load, file-open, merge-toggle, export-block, export-download, export-copy, export-print, print-open, events, events-drop, events-bind, events-password, theme, web-only`).
- CSP: exact P0 meta line from `src/template-master.html` (`connect-src 'none'`). Design B shell: band, two `controls` cards, `.keep`, prose, footer with ledger link and 2 closed `<details>`.
- Engine: PDF.js main script + worker script are inlined as plain `<script>` blocks at the end of `<body>` (after Zone 4). The worker script sets `globalThis.pdfjsWorker.WorkerMessageHandler`, so PDF.js takes its main-thread fake-worker path; no `Worker`, no blob URL, no worker-src needed. No pdf-lib, no OCR, no other library. No storage, no network, no AI.

## Tags (line numbers)
| Tag | Line | Note |
|---|---|---|
| `[LIMIT]` | 315 | `MAX_BYTES = 25 * 1024 * 1024` (25 MB PDF cap) |
| `[LIMIT]` | 317 | `Y_TOLERANCE = 3.5` (points, line grouping) |
| `[LIMIT]` | 319 | `COLUMN_TOLERANCE = 85` (points, header column match) |
| `[LIMIT]` | 321 | `MAX_AMOUNT_MAGNITUDE = 1e12` (user amount cap) |
| `[LIMIT]` | 323-329 | merge indent 8 pt, tab gap factor 0.85, space gap factor 0.1, MIN_TEXT_CHARS 10, MIN_TEXT_ITEMS 2 |
| `[DECISION]` | 332 | Sample statement is generated as a tiny PDF in memory (exercises the real PDF path; no fetch, made-up data only) |
| `[DECISION]` | 1241 | All state is memory only (nothing saved in the browser); reload clears the rows |
| `[DECISION]` | 1822 | P0 CSP has no worker-src, so the inlined worker runs on the main thread as PDF.js's fake worker |
| `[PERF]` | 1823 | One statement up to 25 MB read page by page; table redrawn after all pages parse |
| `[SECURITY]` | 1854 | PDF.js may detach bytes, so `getDocument` gets `new Uint8Array(buffer).slice()`; original kept for password retry |
| `[TODO-REVIEW]` | — | none |
| `[ASSUME]` | — | none |

## Built vs the spec
- All inputs and defaults from the spec: drop zone + Select PDF, Try Sample Statement (synthetic PDF, 8 rows, totals 4,362.50 in / −1,430.10 out / 2,932.40 net, 0 flagged), 25 MB cap, type/empty checks, local password card, Merge wrapped description lines (default on), sign style Signed / Unsigned + Type / Debit + Credit, date format Keep / ISO / US, editable table (Exclude, Add Row, Delete Selected), All Raw Lines drawer with Add as row.
- Outputs: Download CSV (`<name>.csv`, BOM, CRLF, RFC-4180 quoting), Copy TSV (tabs/newlines to spaces), Print / Save as PDF (print CSS shows only the table and totals, no brand), summary line with rows included, money in, money out, net and Rows to check.
- Rules: line reconstruction, date patterns (ISO, numeric, named both orders, 2-digit years, 1900–2199 valid calendar dates), money tokens (parentheses, trailing minus, `$`, commas, exactly 2 decimals), header column detection and sign rule with unknown-column fallback, wrapped-line merge with footer/indent guards, Check flags (unknown column, empty description, missing/unclear date), inline amount and date errors that disable export/copy, scanned-PDF and no-rows messages. `formatMoney(0.005)` uses `<= 0.005` so it prints `0.00` as the spec test says.
- [DECISION] Minor: amount inputs in the Debit/Credit layout replace the sign (typing in Debit makes the row negative, in Credit positive); both cells are not filled at once. `parseUserAmount` also accepts exponent text so `1e13` shows the finite-limit message (spec test 5). The CSV name comes from the source file name (`Sample-statement.csv` for the sample). An empty date is flagged Check but does not block export; unparseable non-empty dates block export.

## Self-check (run on temp copies outside the repo)
- Headless Chromium (Playwright) on `file://`: 0 network requests, 0 console errors, 0 page errors. Pure spec test cases 1–10 pass via `window` functions (after the two fixes above); extra checks pass: unknown-column fallback flagged, merge on/off, row flags, totals, sample PDF header bytes.
- Sample flow: click Try Sample Statement → `Parsed 8 rows locally from Sample statement.`, 8 rows with expected dates/descriptions/±amounts, 0 Check marks, Download enabled; CSV download has BOM + CRLF, 9 lines; date format ISO shows `2026-01-02`; Debit/Credit and Unsigned + Type headers and cells correct.
- Edits: amount `abc` shows "Amount must be a number… Row 1.", marks Check, disables download; fixing it clears the error; Add Row → 9 rows; Exclude + Delete Selected → 8 rows; raw line Add as row → 9 rows with message; merge toggle off/on keeps 8 rows and totals.
- Files: `.txt` → "Choose a PDF file (.pdf)."; empty `.pdf` → "That file is empty. Choose another file."; non-PDF bytes → "That file is not a valid PDF. Choose a text-based bank statement PDF."; wrong password path not exercised (no encrypted sample was created).
- Print: `#printEstimate` contains the title, 8-row table and totals line, no "HelperCove"; print CSS hides the rest. Theme toggles; 320 px viewport has 0 px horizontal page overflow (the table scrolls inside its wrapper).
- Static: own script contains no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `fetch(`, storage, `new Worker`. Only outbound links are the GitHub source/ledger links and `sponsors.html` (same as template).
