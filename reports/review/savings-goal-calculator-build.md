# Build report — savings-goal-calculator (batch-37, Step 1)

- **Builder / Annotator:** Freebuff (Step 1 BUILDER / SELF_SMOKE)
- **Date:** 2027-01-01
- **File:** `src/savings-goal-calculator.html` — 64,889 B raw, 18,000 B gzip, 1,194 lines
- **Zones:** Zone 1 receipt Y · Zone 2 CSS Y · Zone 2 markup Y · Zone 3 pure logic Y · Zone 4 DOM controller Y
- **Functions:** 35 (all with JSDoc headers) · **`[SEC:]` anchors:** 39 (unique)
- **CSP:** P0 (`connect-src 'none'`), exact line from `src/template-master.html` · no external resources, no storage, no worker/wasm

## Spec coverage

- Plain P0 page, body `tool hue-money`, Design B "Signs": category band (link `money-tools.html`), workspace card, `.keep` with Download + Inspect Annotated Source, prose, assumptions block, 3 FAQ details, footer with ledger link and 2 closed details.
- Inputs and defaults: goal 100000 (max $100,000,000.00, > $0), starting 10000 (blank = 0), years 10 (1–80 whole), inflation 3 (-10..20, 2 dp, `%` accepted), nominal 7 (-20..30, 2 dp, `%` accepted). Money accepts plain, comma-grouped and `$` amounts.
- Buttons: Calculate, Reset example, Print / Save as PDF (`window.print()` + print-only area), Copy summary (Clipboard API + textarea fallback).
- Results: future nominal target, monthly contribution (rounded up), exact Fisher real return, inflation multiplier, starting future value, total contributions, monthly in today's dollars, projected balance, $1,000 basket cost, purchasing power of $1,000, simple Fisher estimate, covered note with surplus.
- Table: Year, Balance (future $), In today's $, Contributions so far; one row per year (1–80).
- Assumptions block has the exact dated note + estimate disclaimer; print area has only inputs, results, assumptions, table and disclaimer (no HelperCove name, URL, logo or watermark).
- Messages: all validation strings are exactly the spec strings and live in one frozen `MSG` object. Years 0 gives the blank-years message; 81 and 2.5 give the whole-years message (test 8 order).

## Risk tag table (line numbers)

| Tag | Line | Purpose |
| --- | ---: | --- |
| [LIMIT] | 290 | $100,000,000.00 cap in cents |
| [LIMIT] | 291–292 | years 1 to 80 (80 table rows max) |
| [LIMIT] | 294–295 | inflation -10% to 20% |
| [LIMIT] | 296–297 | nominal return -20% to 30% |
| [DECISION] | 303 | one frozen MSG object for all user-facing text |
| [SECURITY] | 350 / 376 / 401 | strict regex parsers for money, percent, years; numbers only, never throw |
| [DECISION] | 550 | monthly = shortfall / annuityFactor (equals spec formula; covers r = 0) |
| [ASSUME] | 551 | extreme 80 years @ 20% inflation on $100M passes 2^53 cents (cent-level float noise) |
| [DECISION] | 636 | example defaults kept as raw strings for exact Reset example |
| [SECURITY] | 725 / 758 | summary and table written with `textContent` only |
| [SECURITY] | 932 | print area built with `createElement` + `textContent` only |
| [SECURITY] | 1048 | copy fallback textarea gets plain text only, off-screen, read-only, removed |
| [TODO-REVIEW] | — | none |

## Self-check (run on temp copies outside the repo)

- **Node unit harness** (Zone 3 extracted from the page, 65 assertions): ALL PASS. Observed spec cases:
  - T1 default: target $134,391.64; monthly $670.68; real 3.88%; starting FV $19,671.51; total $80,481.60; projected $134,392.49; multiplier 1.3439; monthly today $499.05; basket $1,343.92; power of $1,000 $744.09; simple 4.00%.
  - T2: target $1,000.00; covered; monthly $0.00; surplus $500.00; projected $1,500.00.
  - T3: monthly $833.34; total $10,000.08; projected $10,000.08.
  - T4: monthly $100.00; projected $12,000.00; real 0.00%.
  - T5: target $1,020.00; real -1.96%; simple -2.00%.
  - T6: target $180,611.12; power of $1,000 $553.68.
  - T7: blank starting = $0; monthly $79.75.
  - T8/T9: every validation message matches exactly (blank/0 goal, -5 starting, 0/81/2.5 years, inflation 21, nominal -21, nominal abc, target 1000000000, bad money, blank rates).
  - T10: monthly $24.10; projected $1,000.37 (>= $1,000.00 and < $1,000.00 + 12 x monthly); one cent less projects $999.96 and misses.
  - Edge runs: negative inflation/nominal, max 80 years, tiny 0.01% nominal.
- **Playwright harness** (Chromium, `file://`, 37 checks): ALL PASS — defaults render, live update quiet, covered note, exact errors, aria-invalid, Calculate focuses bad field, Escape resets, print fills print area (no HelperCove text) and calls print once, copy text + status, no sideways scroll at 320 px (scrollWidth 320), theme toggle, 0 network requests, 0 console/page errors.
- **Repo checks:** `scripts/test_T42_accessibility.py` -> 194 pages, 0 failing; static scan: no HTML-string writes, no eval/new Function, no storage, no fetch, CSP line exact; `node --check` on the script passes.
- **Not run:** `build_and_stamp.py` (left to the router gate); site quality header check expects `fill_receipt_headers.py` later.

## Notes

- [DECISION] Monthly contribution uses `shortfall / annuityFactor(r, months)` with `Math.ceil(raw - 1e-9)`; it is algebraically the spec formula and covers `r = 0` (factor = months) in one branch.
- [ASSUME] For the extreme allowed case (80 years, 20% inflation, $100M goal) the inflated target passes 2^53 cents, so the last cents can carry float noise; normal ranges are exact to the cent.
- [IMPROVE] None required for this page.
