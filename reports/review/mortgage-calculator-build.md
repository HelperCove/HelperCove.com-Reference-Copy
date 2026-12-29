# Build report - mortgage-calculator (batch-04, Step 1 BUILDER / SELF_SMOKE)
Builder: Claude Sonnet, 2026-12-26. File: `src/mortgage-calculator.html`.

## Size and structure
- Size: 803 lines; raw/gzip bytes NOT measured (no shell in this session) - the gate will report them.
- Zones 1-4 present: Y (4 markers as in the template; Zone 2 has CSS and markup parts).
- Functions: 17 named (parseAmount, validateInputs, monthlyPayment, amortize, yearly, calculate, money, formatMonths, payoffLabel, summaryText, status, showErrors, renderSchedule, render, update, copyResults, applyTheme) + 3 IIFEs (wireEvents, initTheme, hideWebOnlyOnFile). All have JSDoc headers.
- [SEC:] anchors: 14 (constants, messages, parse-number, parse-inputs, compute, format, state, render, render-queue, busy-ui, copy, events-inputs, theme, web-only).
- CSP: exact P0 meta line from template. No network, storage, worker, wasm, eval, innerHTML.

## Tag table (line numbers in src/mortgage-calculator.html)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 282 | caps named in constants (term 1-50 y, rate 0-30%, rate warn 25%, money max 1e10) |
| [LIMIT] | 436 | amortize loop bounded by 600 months |
| [DECISION] | 293 | copied text starts with fixed label, no user text |
| [DECISION] | 303 | one MSG object |
| [DECISION] | 567 | state in memory only |
| [DECISION] | 691 | no busy UI, work is synchronous |
| [SECURITY] | 297 | strict number pattern before Number() |
| [SECURITY] | 602 | schedule cells via createElement + textContent |
| [SECURITY] | 698 | copy text from numbers and fixed words |
| [ASSUME] / [TODO-REVIEW] | - | none |

## Features vs live copy
- Kept: price, down payment ($/% toggle, default 20%), rate (blank default, warn above 25%), term 1-50 with 15/20/30 presets, extra payment, tax, insurance, HOA, PMI; live results (loan, P&I, total monthly, total interest, total payments, payoff time and date, first-month split, extra-payment savings); yearly schedule; Copy results with selected-text fallback; Reset (plus Escape).
- Added: theme button, per-field aria-invalid/errors, money cap 1e10, Intl.NumberFormat formatting.
- Dropped: ads, tracking, shared site header/footer, JSON-LD/OG meta, FAQ section (shortened to prose + assumptions table), breadcrumb, print CSS, Node test files.
- Changed: down-payment mode is two pressed-state buttons instead of radios; amortization uses same logic as live calc.js (ported, not re-derived).

## Self-check
- Reviewed code by reading only. NOT run: no shell tool was available, so no node --check, no browser, no Big 5 run, no 320/768/1280 screenshots. All scores UNVERIFIED.

## Notes
- [IMPROVE] Step 2/QA should run: price 400000, rate 6.5, 30 y -> P&I about $2,022.62 (loan 320000); rate 0 -> loan/360; down >= price -> no-loan message; extra 500 -> fewer months.
- [IMPROVE] Payoff date uses the device clock (same as live tool).
- [DECISION] Blank price or rate shows a prompt, not a red error, until the user types.
