# CSV Cleaner and Merger — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/csv-cleaner.html` — 1,301 lines, 67,127 bytes raw / 18,898 bytes gzip.
- Zones: all 4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). 8 zone marker lines.
- Functions: 40 named functions; JSDoc header on every one (checked by script). Anchors: 25 unique `[SEC:]` anchors. Risk tags in code: `[LIMIT]` x3, `[PERF]` x1, `[DECISION]` x3.
- CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). P0 only, no storage, no network, no AI, no worker/wasm, no library.
- Design B "Signs": `body class="tool hue-text"`, category band (link to `code-tools.html`, "Code and data"), `.controls` workspace, `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link and 2 closed `<details>`. Tokens only, light and dark.
- Title: `CSV Cleaner and Merger — Trim, Dedupe, Merge CSV Free`; meta description: exact spec text. 3 FAQ `<details>` with the spec answers.

## Tag table (line numbers)
| Tag / Anchor | Line | Note |
| --- | --- | --- |
| `[SEC:constants]` / `[LIMIT]` / `[PERF]` / `[DECISION]` | 323 / 325-327 / 328 / 329-332 | `PREVIEW_LIMIT` 25, `MAX_FILE_BYTES` 50 MB, `LARGE_ROW_THRESHOLD` 50,000, `DEBOUNCE_MS` 200, `ALL_COLUMNS`, `KEY_SEPARATOR`, `CSV_BOM`, `DOWNLOAD_NAME`, one `MSG` object |
| `[SEC:parse-csv]` | 358 | `parseCSV` RFC 4180 state machine; BOM strip, quoted commas/newlines/quotes, unclosed quote warning, trailing newline rule |
| `[SEC:table-build]` | 405 | `tableFromText`: widest-row width, `Column N` names, ` (2)` duplicate suffixes, short-row padding |
| `[SEC:headers-union]` | 441 | `unionHeaders` (case-insensitive, first spelling kept), `resolveKeyIndex` (`-1` = all columns) |
| `[SEC:compute-options]` | 486 | `normalizeOptions` (spec defaults), `hiddenIndexMap` (header names or indexes) |
| `[SEC:compute-merge]` | 529 | `buildUnionRows`: merge on = union header + alignment; merge off = first file + note |
| `[SEC:compute-clean]` | 572 | `cleanRows`: trim -> blank -> dedupe -> project visible columns; hidden key falls back to all columns |
| `[SEC:compute]` | 636 | `processTables`: result `{headers, outputHeaders, columns, rows, outputRows, stats, mergeNote, warnings}` |
| `[SEC:export]` | 679 | `csvEscape` (RFC 4180), `buildCSVDownload` (BOM + CRLF, visible columns only, `""` when none) |
| `[SEC:state]` | 708 | in-memory `state` + `SAMPLE_FILES` (two contact files) |
| `[SEC:helpers]` | 731 | `$`, `showStatus`, `appendOption` (textContent only) |
| `[SEC:file-load]` | 768 | `isCsvFile`, `addFiles` (token guard, 50 MB cap, `.csv` / text/csv), `removeTable`, `setDefaultOptions`, `loadSample`, `clearAll` |
| `[SEC:render-files]` | 886 | `renderFiles`: file chips with Remove buttons |
| `[SEC:render-columns]` | 912 | `renderColumns`, `syncColumnChecks`, `onColumnChange` (top-level block 912-967) |
| `[SEC:render-dedupe]` | 970 | `syncDedupeKey`: All columns + union headers, keeps choice |
| `[SEC:compute-ui]` | 993 | `readOptions`, `recompute` refresh path |
| `[SEC:render-queue]` | 1032 | `totalTableRows`, `scheduleRecompute` (debounce + badge at 50,000 rows) |
| `[SEC:render-stats]` | 1064 | `renderStats`: eight stats + merge note |
| `[SEC:render-preview]` | 1085 | `renderPreview`: first 25 rows, textContent cells, preview note |
| `[SEC:render-warnings]` | 1124 | `renderWarnings`: inline alert box for parse warnings |
| `[SEC:export-download]` | 1140 | `updateDownload` (disabled when no visible column), `downloadCsv` (local Blob, `cleaned.csv`, URL revoked) |
| `[SEC:events-options]` | 1174 | `onOptionChange`, `onDedupeChange`, `initEvents` (picker, drop zone, buttons, checkboxes) |
| `[SEC:theme]`, `[SEC:web-only]` | 1223, 1272 | template theme toggle and saved-copy hiding |
| `[SEC:init]` | 1285 | `initPage` |
| `[TODO-REVIEW]` | — | none |

## Built vs the spec
- All spec inputs and defaults: multi-file drop zone + picker (`.csv` / `text/csv`, 50 MB each, other files rejected with a message), Sample set, Trim on, Remove blank rows on, Remove duplicates on, Ignore case off, Merge on, duplicate key select (All columns + each column), Columns checkboxes, Clear.
- Outputs: 8 stats cards, merge note, preview of first 25 rows (visible columns only), inline warnings, processing badge, `Download cleaned CSV`.
- Pure functions named in the build notes all exist: `parseCSV`, `tableFromText`, `processTables`, `resolveKeyIndex`, `buildCSVDownload`, `PREVIEW_LIMIT`, `MAX_FILE_BYTES`, `LARGE_ROW_THRESHOLD`, `DEBOUNCE_MS`, `ALL_COLUMNS` (plus `unionHeaders`, `normalizeOptions`, `hiddenIndexMap`, `cleanRows`, `csvEscape` helpers).

## Self-check done (what ran)
- Node 26, temp script outside the repo, Zone 3 extracted with `vm`: 45/45 checks pass — spec cases 1, 3, 4, 5, 6, 7, 8, 9, 10, 11 exact; case 2 gives rowsBefore 2, blankRemoved 1, rowsAfter 1 (see [ASSUME]); unclosed quote warning and cell; empty input; hidden dedupe key falls back to all columns; merge-off note for 1 and 2 files; 30-row preview source.
- Chromium (Playwright, `file://`): sample set loads 2 chips; stats 11 / 3 / 1 / 7 / 2 / 0 / 6 / 6; headers `email,name,company,notes,phone,country`; first row `Alice@Example.com, Alice Smith, Acme Co, VIP, quoted "note", "", ""`; preview note "Showing the first 7 of 7 rows."; hiding `notes` removes the column from preview; merge off shows rows before 6, files ignored 1 and the note; Clear disables download and empties the preview; theme toggle works; 320 px viewport has 0 px sideways scroll; 0 network requests; 0 page or console errors.
- Static checks: exact P0 CSP meta; no innerHTML / outerHTML / document.write / eval / new Function / storage / fetch / network API tokens (grep, 0 hits); 4 zones; JSDoc on every named function; `node --check` passes on the page script.
- Not run: real file-picker and drag-drop (File objects), `file.text()` read errors, stale-read token after Clear, 50,000-row debounce badge end to end, download save dialog (Blob URL path only read by code), dark-theme contrast measurement.

## `[DECISION]` / `[ASSUME]` / `[IMPROVE]` notes
- `[ASSUME]` Spec test case 2 (`a,b\n\nc,d\n`, blank removal on) says rows before 3 / rows after 2, but test cases 4, 8 and 10 count data rows with the header excluded. This build excludes the header everywhere, so case 2 gives before 2, blank 1, after 1. Reviewer should confirm which number is intended.
- `[DECISION]` `processTables().rows` holds cleaned rows with all columns; `outputRows` holds visible-column rows (the spec names both fields but not their shape). `columns` is an array of `{index, header}` for the visible columns.
- `[DECISION]` Sample set is two small contact files (`contacts-a.csv`, `contacts-b.csv`) built to produce the spec test 10 numbers; loading the sample resets options and hidden columns to defaults.
- `[DECISION]` Clear also resets the checkboxes to defaults (spec only says it removes files and resets the preview); duplicate key and hidden columns reset in both cases.
- `[DECISION]` Dedupe key parts are trimmed and joined with NUL (`\u0000`), which a normal CSV cell cannot hold (spec: separator that cannot appear in a cell).
- `[IMPROVE]` Large-file files are read with `file.text()`; a 50 MB file is held as one string plus its parsed rows in memory, which the spec's 50 MB cap allows.
