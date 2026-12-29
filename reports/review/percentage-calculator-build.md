# Build report: percentage-calculator (batch-08, Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-26)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/percentage-calculator.html`, 1,345 lines, 71,048 B raw / 19,070 B gzip (source).
Dist simulation on a temp copy (minify + stamp from scripts/build_and_stamp.py, outside the repo): 45,880 B raw / 12,996 B gzip, sha256_dist 7bc3b8d010b8…; stamp verify OK; CSP still P0 after minify.
Zones: Y (Zone 1 receipt with PENDING_STAMP, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). CSP profile: P0 exact. Models: none.
Functions: 44 named functions, each with a JSDoc header (5 are the template's theme / web-only / applyTheme helpers); 4 short inline callbacks follow the template's style. Anchors: 21 unique `[SEC:]` anchors (constants, messages, parse-number, validate, compute-change, compute-discount, compute-margin, format, summary, state, render, render-results, select-tab, copy, download, events-tabs, events-fields, events-actions, init, theme, web-only). MSG: one frozen object for every string the script writes. Limits: MAX_VALUE, MAX_INPUT_CHARS, MIN_DISCOUNT, MAX_DISCOUNT, RESULT_DP.

## Tag table (line numbers in src/percentage-calculator.html)

| Line | Tag | Text |
| :-: | :--- | :--- |
| 386 | [DECISION] | Results show 2 decimals (RESULT_DP) with en-US Intl formats, same as the live tool. |
| 387 | [LIMIT] | MAX_VALUE = 1000000000000: largest accepted input in any field. |
| 388 | [LIMIT] | MAX_INPUT_CHARS = 32: longest field text before parsing stops. |
| 394 | [DECISION] | Every string the script writes lives in MSG; static headings, labels, hints and prose stay in the HTML. |
| 466 | [SECURITY] | User text enters in parseNumber: length cap, strict pattern, finite check; never throws. |
| 467 | [DECISION] | "$", "%" and spaces are removed before checks; commas are rejected (number fields). |
| 512 | [ASSUME] | Negative starting value uses its absolute value as the base, as the live tool does. |
| 544 | [ASSUME] | Discount is a percent of the original price (0 to 100), as the live tool defines it. |
| 575 | [ASSUME] | Cost and price are per unit; margin divides by price, markup divides by cost. |
| 721 | [DECISION] | Live example values are the defaults; Reset restores the active tab only. |
| 752 | [SECURITY] | Results reach the page only through textContent; no HTML string is built. |
| 1045 | [SECURITY] | Clipboard write with a textarea fallback; the temporary node is removed at once. |
| 1113 | [SECURITY] | Blob download made in the browser with a fixed file name; no server involved. |
| 1114 | [DECISION] | Live tool had Copy only; Download summary (.txt) uses the fixed name in MSG.sum.file. |

[TODO-REVIEW]: none. [PERF], [MODEL], [FALLBACK]: not used (plain P0 page, no loops over data, no model).

## Features vs the live tool (PercentageMarginCalculator)

- Kept: three modes (% Change, Discount & Final Price, Cost/Price/Margin), the live formulas and limits (abs value ≤ 1,000,000,000,000; price/cost ≥ 0; discount 0–100), defaults (100→125, 80 & 25%, 60 & 100), every input and result id, live wording for notes, summaries and errors, 2-decimal Intl output, Reset and Copy summary (async clipboard + textarea fallback), tab click and arrow-key navigation, live guide, benchmarks table, sources and FAQ prose.
- Added: Download summary (.txt) with fixed name `helpercove-percentage-calculator.txt`; Escape resets the active tab; hint text and aria-describedby on every field; aria-invalid marks the bad fields; one live status line per panel (`copyStatus-change|discount|margin`).
- Dropped: ad slots, ad script, site-wide header/footer, breadcrumb, JSON-LD schema, related-calculator links, `savings-box` styling (replaced by `.summary-line` + `.metrics-grid`), duplicated `id="copyStatus"` (now unique per panel).
- Changed: band category stays "Work & Business" linking `index.html#work`; body hue class is `hue-money` as the build prompt names.

## Self-check done (temp copy under v1-site\hc-scratch\sbx-percentage)

- Static: P0 CSP exact; 4 zone marker pairs; 21 unique [SEC:] anchors; 44 JSDoc headers; no banned text (innerHTML/outerHTML/document.write/eval/new Function/storage/network/worker/wasm); PENDING_STAMP once; all JS-referenced ids exist in the HTML; node --check OK.
- Minify + stamp simulation with the repo build functions: CSP survives, stamp verifies, script block intact.
- Headless Chrome on file://, source copy and stamped dist copy: 124/124 checks passed on each. Covers defaults on all 3 tabs, edge cases (0, equal, negative base, 1→1e12, price 0, 0%/100% off, discount 150/-5, price -1, loss, zero cost, zero price, both 0, break-even), empty/invalid/long/huge text errors, aria-invalid set and cleared, arrow/Home/End tabs, Escape and Reset, copy status, download name and text, theme toggle and label, file:// hides [data-web-only], no sideways scroll at 320/768/1280 with extreme values, 0 console errors, 0 http requests, parseNumber unit cases.
- Not run: the repo gate (Playwright spec) and build_and_stamp on the real dist repo; the router runs them. Big 5 in a real browser are covered only as the numeric edge cases above.

## Notes

- [DECISION] MSG holds every string the script writes (errors, notes, summaries, status); static prose stays in the HTML so the page reads fine without JS. Live text was kept word for word on the default path.
- [IMPROVE] The live tool showed one error box without marking fields; this build adds aria-invalid and field hints, as docs/01 asks.
- [IMPROVE] Live `parseNumber` stripped commas silently; this build rejects commas and caps field text at 32 characters.
