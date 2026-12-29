# Build report: heloc-calculator (batch-07, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/heloc-calculator.html`, 1,606 lines, P0 CSP.

## Size and shape
- Size raw/gzip: 84,426 B raw / 22,291 B gzip (measured at build time on a temp copy).
- Zones: 1 (receipt), 2 (CSS + markup), 3 (pure logic), 4 (DOM controller) all present with the template markers.
- Functions: 58 functions, each with a JSDoc header (57 `function name` declarations plus one const function expression).
- `[SEC:]` anchors: 22 unique (constants, messages, compute-loan, compute-heloc, compute-all, parse-number, validate-inputs, format, describe, summary, state, render-errors, render-hero, render-table, events-form, copy, download, events-actions, reset, theme, web-only, init).
- CSP: exact P0 meta line from `src/template-master.html` (connect-src 'none'); no external resources, no storage, no network, no worker/wasm.

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 373 | amount cap $100,000,000; APR 0%..30%; raw numeric text at most 32 characters |
| [LIMIT] | 399 | fixed download name and currency format; nothing from user input |
| [SECURITY] | 685 | [SEC:parse-number] length cap before trim/comma removal; strict decimal pattern only |
| [SECURITY] | 970 | `textContent` only; shown values stay plain text |
| [SECURITY] | 1278 | legacy copy: temp textarea holds `.value` text only, removed at once |
| [SECURITY] | 1304 | fallback box uses textarea `.value`, never markup |
| [SECURITY] | 1371 | copied text is the plain summary built from formatted numbers |
| [SECURITY] | 1393 | each download creates one Blob URL and frees it after the click |
| [SECURITY] | 1404 | fixed download file name; plain text Blob; no user text in the path |
| [DECISION] | 381 | option sets match the live tool (10/15/20 yr loan, 5/10 yr draw, 10/20 yr repayment) |
| [DECISION] | 388 | defaults match the live tool ($60,000; 8.25% 15 yr; 8.75% draw; 9.75% post-draw; 10 yr draw; 10 yr repay) |
| [DECISION] | 404 | all user-facing text lives in one `MSG` object |
| [ASSUME] | 949 | memory only: nothing saved; reload returns to the HTML defaults |
| [ASSUME] | 1524 | theme follows the system setting until the user toggles |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: amount borrowed/drawn, fixed loan APR + term (10/15/20), HELOC initial APR, post-draw APR (0-30% field + 5-15% stress slider), draw period (5/10), during-draw mode (interest only / principal + interest), repayment period (10/20), hero comparison tiles, total interest row, payment-jump callout with rate note, six-row side-by-side table, Copy summary with clipboard fallback, Reset defaults.
- Added: Download .txt with fixed name `heloc-calculator-summary.txt` (Blob URL freed after the click); Escape-free live updates kept as live.
- Dropped: ads, tracking, shared site header/footer, JSON-LD and FAQ schema, share link, service worker and tests folder; FAQ content is kept as prose (the privacy FAQ answer is kept in the footer details).

## Self-check (temp copy outside the repo: `v1-site\hc-scratch\sbx-heloc\`)
- `node smoke.js`: ALL PASSED - 0 failures. Static checks (CSP line, 4 zone marker pairs, 22 unique anchors, JSDoc on all 58 functions, no banned APIs, no storage/network text, every script id exists in the HTML) plus 60 pure-logic checks.
- Worked numbers match the live tool: loan $582.08/mo, $44,775.16 interest, $104,775.16 paid; HELOC draw $437.50, repayment $784.62, $60,000.00 balance, $86,654.57 interest, $146,654.57 paid; difference $41,879.42; jump $347.12 (79.3%). P&I draw balance after draw $42,307.52. 0% rates, $0 amount, whitespace/comma padding, 33-char input, range errors and big values handled.
- `node dom-test.js`: ALL PASSED - 0 failures. Stub-DOM run of the whole controller: first render, invalid input blanks results and disables Copy/Download, slider<->field sync, radio change (P&I balance cell), clipboard copy with feedback, download Blob + revoke, reset defaults, theme toggle, 0 amount calm callout, file:// hides site-only links.
- Not run here: the repo gate (Playwright/offline suite) and a real browser; the router runs the gate after the build.

## Notes for review
- [IMPROVE] QA/lead may recheck 320 px on the comparison table: it sits in a `.tbl-wrap` with horizontal scroll and wraps cells (`overflow-wrap:anywhere`), so the page itself should not scroll sideways.
- [DECISION] Money is shown with `Intl.NumberFormat('en-US', USD)`; the amount cap keeps values far inside safe-integer range.
- [ASSUME] Monthly convention (APR / 12) and constant rate within each period, as in the live tool; no closing costs, fees or taxes.
