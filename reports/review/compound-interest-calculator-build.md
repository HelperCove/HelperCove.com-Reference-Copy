# Build report: compound-interest-calculator (batch-04, Step 1)
Builder: Claude Sonnet (BUILDER / SELF_SMOKE), 2026-12-26. File: `src/compound-interest-calculator.html`.

## Size and shape
- Lines: 675 (as counted by Grep). Raw/gzip bytes: NOT MEASURED (no shell in this session) [TODO-REVIEW: gate to record].
- Zones 1-4 present with exact markers: Y. SHA line `PENDING_STAMP`: Y.
- Functions: 20 (14 named top-level/inner incl. parseNumber, validateInputs, formatMoney, formatPercent, formatNum, calculate, run, summaryText, setStatus, showErrors, clearResult, renderRows, renderResult, recalc, copyResults, resetAll, applyTheme, plus theme/web-only IIFEs). Every one has a JSDoc header.
- `[SEC:]` anchors: 17 unique (constants, messages, parse-number, parse-inputs, format, compute, copy-text, state, busy-ui, render, render-queue, copy, events-input, events-buttons, theme, web-only; template anchors kept).
- CSP: exact P0 meta from the template. Body class `tool hue-money`.

## Tag table (line numbers from Grep)
| Tag | Line | Note |
| --- | --- | --- |
| [LIMIT] | 247 | LIMITS caps, rejected not clamped |
| [DECISION] | 257 | rate left blank by default (no market-rate default) |
| [SECURITY] | 295 | strict pattern before Number(), no eval |
| [PERF] | 379 | at most 1200 month iterations |
| [SECURITY] | 497 | table built with createElement/textContent |
| [SECURITY] | 562 | clipboard text is fixed-format numbers only |
| [ASSUME] / [TODO-REVIEW] | none | sizes above to be measured by gate |

## Features vs live copy
- Kept: 5 inputs (principal, rate, frequency, years, monthly contribution), 7 frequencies incl. continuous, live results (future value, contributions, interest, APY), year-by-year table with partial last year, copy results with textarea fallback, reset, same limits and messages, same formulas (monthly-equivalent rate, APY per CFPB Reg DD).
- Added: theme toggle, Escape resets, Download + Inspect block, ledger footer.
- Dropped: ads, JSON-LD, FAQ schema, shared header/footer/breadcrumb, canonical/og meta, service worker, copy-button "copied" animation, separate print styles. FAQ became prose; four FAQ details collapsed into prose text (footer keeps the 2 required details).
- Changed: rate input keeps no `maxlength`-only guard; length also checked in parseNumber (24 chars). Money uses Intl.NumberFormat (live used a manual formatter); rounding is display only.

## Self-check
- Done by reading only: no innerHTML/outerHTML/document.write/eval/new Function; no storage; no fetch/XHR; no external resource; textContent only; every user-facing string in MSG.
- NOT run: no browser, no node, no 320/768/1280 px visual check, no contrast tool, no numeric test against the live engine (Bash/PowerShell unavailable). All scores UNVERIFIED.

## Notes
- [IMPROVE] Step 2/QA: run the live calc test cases (10k, 5%, monthly, 10y -> 16,470.09; APY 5.12%) against the page.
- [DECISION] Result panel uses a `dl`; table `min-width:520px` scrolls inside `.tablewrap`, not the page.
- [TODO-REVIEW] Initial load shows "Enter the annual interest rate." error under blank rate (same as live); confirm acceptable.
