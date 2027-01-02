# chart-maker — Step 1 build report (Freebuff, 2027-01-01, batch-38)

- File: `src/chart-maker.html` — 1456 lines, 81,789 bytes raw, 22,963 bytes gzip.
- Zones: Zone 1 receipt Y, Zone 2 CSS+markup Y, Zone 3 pure engine Y, Zone 4 DOM controller Y.
- Functions: 19 named/helper functions (11 pure engine) plus controller handlers; 22 `[SEC:]` anchors.
- CSP: `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';` (P0). No libraries, no network, no storage, no eval/new Function/Math.random.
- Body class `tool hue-text`; light and dark themes; skip link, labels, aria, 44 px controls; SVG scales to 100% width; table and skipped list scroll in their own wrappers.

## Tag table (line numbers in src/chart-maker.html)
- `[ASSUME]` 165 (header select adds Auto beside Yes/No)
- `[DECISION]` 341 (no storage in v2), 797 (single-row legend skips overflow items), 798 (label step widens for >30 categories)
- `[LIMIT]` 342 (caps), 520 (2,000 data rows), 611 (4 series, 500 preview points; CSV keeps every row)
- `[SECURITY]` 382 (esc), 395 (delimiter scan), 465 (parseNumber finite check), 751 (CSV formula guard), 796 (SVG built as escaped text), 1207 (DOMParser/importNode check), 1346 (FileReader local only)
- `[TODO-REVIEW]` none; `[PERF]` none (all loops bounded by the row and point caps).

## [SEC:] anchors (22)
constants 340 · messages 354 · escape 381 · parse-delimiter 394 · parse-delimited 425 · parse-number 464 · parse-table 491 · ticks 530 · format-value 565 · spread 595 · compute 610 · csv-export 750 · file-name 781 · render-svg 795 · controller 1034 · render-svg-insert 1206 · controller-render 1231 · export 1292 · file-read 1345 · events 1397 · theme 1419 · web-only 1442.

## Built vs the spec
- Data box with the 4-row `Month,Sales` sample and live chart on load; Reset restores sample and defaults.
- File input `.csv,.tsv,.txt` read locally with FileReader; XLSX hint and FAQ say save as CSV or paste cells.
- Separator Auto/Comma/Semicolon/Tab/Pipe; header Yes (default)/No/Auto (Auto = first row has a text cell and another row follows — extra option, noted under DECISION/ASSUME).
- Category column select and 1–4 value checkboxes (non-numeric columns disabled; defaults = numeric columns up to 4).
- Chart types bar, stacked bar, horizontal bar, line, pie, donut, scatter; title, X/Y labels, legend, gridlines, 4 palettes, sort, 4 value formats, show values.
- Limits: 2,000 rows (error with the exact message), 4 series, >30 category warning, >12 pie slices warning + 12 largest legend, >500 line/scatter preview points (evenly spaced, ends kept; CSV keeps all rows).
- Live SVG 760×460 (role=img, title, aria-label), parsed-data table, skipped list with line numbers and column names, warning lines.
- Exports: SVG, PNG 1×/2× via data-URL image + canvas toBlob with SVG-only fallback message, plotted CSV with formula guard and quoting; local-date file names `helpercove-chart-YYYYMMDD.*`; status line with file name and PNG pixel size.
- Prose, chart-type table, 3 spec FAQs, limits section, honest note ("draws exactly the numbers in the data"), footer with ledger link and 2 closed details.
- Nothing dropped from the spec. v1 localStorage cap intentionally not built (v2 has no storage).

## Self-check done
- Extracted Zone 3 and ran Node (outside repo): all spec test cases 1–15 plus extra checks passed (delimiter detect, quoted newline line numbers, 500-point downsample, CSV formula guard, single-slice pie, error messages, header Auto) — 28/28 PASS.
- `node --check` on the inline script: OK.
- Grep: no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket/sendBeacon/indexedDB/cookie/Math.random.
- CSP meta line matches P0 exactly; PENDING_STAMP present; 4 zone markers present.
- Not run: browser rendering, PNG decode, downloads and 320/768/1280 layout (reviewer/QA to verify in a browser).

## Notes for reviewers
- `niceTicks` uses floor/ceil so the ticks cover the full range (e.g. stacked -4..10 gives -5,0,5,10).
- Pie single-slice full circle uses two arcs; donut inner radius is 55% of outer.
- Scatter uses category column as numeric X and first series as Y; CSV header uses both column names.
- PNG export depends on the browser decoding an SVG data URL image; on failure the spec message is shown.
