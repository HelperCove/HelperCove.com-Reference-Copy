# gpa-calculator — Step 1 build report (Freebuff, batch-14, 2026-12-27)

- File: `src/gpa-calculator.html` — 1,838 lines, 105,882 B raw / 27,217 B gzip, exact P0 CSP, Design B `tool hue-text`.
- Zones (4/4): Zone 1 receipt L1-25; CSS L31-143; Markup L147-300; Zone 3 Pure Logic Engine L303-1208; Zone 4 DOM Controller L1209-1835.
- Named functions: 74 (Zone 3: 34, Zone 4: 40), all with a JSDoc header. `[SEC:]` anchors: 24, all unique.
- Source: ported from the live `v1-site\GpaGradeCalculator` copy (`assets/core.js` + `assets/app.js`): exact BigInt rational math, weighted grade, final exam needed, semester/cumulative GPA with standard 4.0 and 4.3 comparisons, editable grade scale with presets, CSV, print summary.

## Anchors
messages L304 · text-utils L444 · constants L502 · rational L516 · parse-decimal L547 · rational-ops L583 · format-number L638 · default-state L708 · grade-scale L766 · weighted L835 · final-exam L902 · gpa L949 · model L1060 · csv L1076 · summary-text L1131 · state L1210 · rows L1274 · render-results L1394 · tabs L1464 · actions L1483 · events-form L1577 · theme L1754 · web-only L1803 · init L1816

## Risk tags (line numbers in the repo file)
| Tag | Lines |
|---|---|
| `[SECURITY]` | 548 (decimal regex parsers), 1077 (CSV formula guard), 1275 (row inputs/labels), 1395 (results painted with textContent), 1484 (clipboard + Blob download) |
| `[LIMIT]` | 503 (20 categories, 10 extra credit, 50 courses, 20 scale rows; cell caps) |
| `[PERF]` | 504 (all lists capped, loops <= 50 rows) |
| `[DECISION]` | 1211 (nothing saved on device; live "Remember my data" checkbox dropped), 1713 (Escape resets only outside inputs) |
| `[ASSUME]` | 709 (US letter bands in the 4.0/4.3 presets; page tells users schools differ) |
| `[TODO-REVIEW]` | none |

## Features kept / added / dropped vs live
- Kept: three tabs (Weighted grade, GPA, Grade scale); categories + extra credit with 100% weight check; final exam needed / not possible / already secured with highest and lowest possible grade; editable grade scale with 4.0 and 4.3 presets, letter and percentage courses, previous GPA/credits, letter mapping list, course details table, standard 4.0 and 4.3 comparisons; exact fraction math; same rounding rules (half-up 2 decimals, needed score rounded up, GPA 3 decimals); CSV export `helpercove-gpa-grades-YYYYMMDD.csv` with formula guard; print summary; reset; same limits and messages.
- Added for v2: Copy summary (`navigator.clipboard` with `execCommand` fallback); Reset button + Escape outside inputs; plain-text print area with print CSS; all text in one `MSG` object; theme toggle; skip link; web-only controls hidden on `file://`.
- Dropped (ads/tracking/service worker/shared header/JSON-LD as usual) plus: "Remember my data in this browser" checkbox and all browser storage (v2 plain page stores nothing) and the saved-data restore path; `window.GradeApp` / `window.__lastPrint` test hooks.

## Self-check (temp copy in `hc-scratch/sbx-gpa-calculator`, repo file byte-identical)
- `node --check`: pass. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`; 0 storage, fetch, XHR, beacon, WebSocket, worker, external URL resources.
- Engine parity vs live `assets/core.js`: 1,324 checks, 0 differences (default state, 25 fixed cases, 400 random states comparing every result string, error list, CSV text and summary text; parse/format/csvField helpers).
- Headless Chromium from `file://`, network off: 95/95 checks — defaults match the live model (85.40% B, final needed 98.55% Needed, semester 3.350, cumulative 3.384), live edit, add/remove rows, weight-sum message (add/remove n%), extra credit, final weight 0 error, not possible, already secured, GPA errors (new course, letter not in scale, previous fields), XSS name stays text, scale error, custom label, presets, remove refusal at 2 rows, 20-category cap message, Reset, Escape (ignored in input), Copy success and failure, CSV file name + rows, Print area text, theme toggle, `file://` web-only hidden, no sideways scroll on all three tabs at 320/768/1280, 0 requests, 0 errors, 0 CSP violations.
- Not run: the repo gate (the router runs it), a real OS clipboard write, a real print dialog, a screen reader; contrast checked by token values, not measured with a tool.

## Notes for review
- Messages are built from `MSG` templates through `tf()`; error texts stay identical to the live tool.
- `scaleName` stays "4.0" / "4.3" / "Custom" (the summary prints the raw name like live); the mapping list shows "4.0 scale preset" and the scale tab shows "4.0 preset".
- Hot spots for Step 2: `[SEC:parse-decimal]` L547, `[SEC:weighted]` L835, `[SEC:final-exam]` L902, `[SEC:gpa]` L949, `[SEC:csv]` L1076, `[SEC:rows]` L1274, `[SEC:render-results]` L1394, `[SEC:actions]` L1483, `[SEC:events-form]` L1577.
