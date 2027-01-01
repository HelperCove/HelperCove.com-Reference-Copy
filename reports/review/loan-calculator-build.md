# Loan Calculator — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/loan-calculator.html` — 820 lines, 46,120 bytes raw / 13,750 bytes gzip.
- Zones: all 4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller).
- Functions: 23 named functions (9 in Zone 3, 14 in Zone 4) + the `$` helper + 2 init IIFEs (`initTheme`, `hideWebOnlyOnFile`); JSDoc on every function.
- Anchors: 18 unique `[SEC:]` anchors: constants 268, messages 278, format 305, compute-rate 349, compute-payment 361, compute-simulate 378, parse-number 417, compute-validate 445, controller 517, render-errors 558, render-summary 593, render-table 621, state 650, events-run 688, events-reset 697, events-keys 717, theme 756, web-only 805.
- CSP: P0 line copied from `src/template-master.html` (`connect-src 'none'`). P0 only, no library, no storage, no network, no AI.
- Design B "Signs": `body class="tool hue-money"`, category band (link to `money-tools.html`), workspace `.controls` card, `.keep` (Download + Inspect Annotated Source), prose with 3 FAQ `<details>`, footer with ledger link and 2 closed `<details>`. Light/dark themes from the template tokens only.

## Tag table (line numbers)
| Tag | Line | Note |
| --- | --- | --- |
| `[SEC:constants]` | 268 | named limits and defaults |
| `[LIMIT]` | 269 | `MAX_PRINCIPAL` 100,000,000 dollars |
| `[LIMIT]` | 270 | `MAX_RATE_PCT` 50 percent |
| `[LIMIT]` | 271 | `MAX_MONTHS` 600 (50 years) |
| `[LIMIT]` | 272 | `SIM_MONTH_CAP` 1200 safety cap |
| `[LIMIT]` | 273 | `ZERO_BALANCE` 0.005 dollars |
| `[DECISION]` | 275 | defaults 25000 / 6.5% / 5 years / extra 100 (spec defaults) |
| `[SEC:messages]` | 278 | one `MSG` object holds all user text |
| `[SEC:format]` | 305 | USD + month formatters, `fill` |
| `[SEC:compute-rate]` | 349 | `monthlyRate` |
| `[SEC:compute-payment]` | 361 | `basePayment` |
| `[SEC:compute-simulate]` | 378 | `simulate` |
| `[PERF]` | 400 | simulation loop bounded at 1200 steps |
| `[DECISION]` | 413 | total paid = principal + total interest (spec) |
| `[SEC:parse-number]` / `[SECURITY]` | 417 / 418 | strict number patterns; `Number()` only, nothing evaluated |
| `[SEC:compute-validate]` / `[ASSUME]` | 445 / 446 | limits + messages; unknown unit falls back to years |
| `[SEC:controller]` | 517 | `$` helper, field id maps |
| `[SEC:render-errors]` / `[SECURITY]` | 558 / 580 | inline errors from `MSG`, textContent only |
| `[SEC:render-summary]` | 593 | six result cards + schedule note |
| `[SEC:render-table]` / `[SECURITY]` / `[PERF]` | 621 / 629 / 630 | 600-row cap, textContent, one fragment |
| `[SEC:state]` | 650 | `run()` hides results on any bad field |
| `[SEC:events-run]` | 688 | `#run-btn` click, Enter in inputs |
| `[SEC:events-reset]` | 697 | `#reset-btn` click, Escape outside a field |
| `[SEC:events-keys]` | 717 | key handlers |
| `[SEC:theme]`, `[SEC:web-only]` | 756, 805 | template theme toggle and saved-copy hiding |
| `[TODO-REVIEW]` | — | none |

## Built vs the spec
- Inputs and defaults: amount 25000 (0–100,000,000), rate 6.5 (0–50%), term 5 with unit Years (default) / Months (1–600 months), extra 100 (blank = 0, 0–100,000,000). Commas allowed (`25,000`). All validation messages are the exact spec strings, shown inline under the field; no results are shown on error.
- Pure module (Zone 3, Node-testable, no DOM): `monthlyRate`, `basePayment`, `simulate(principal, annualRatePct, months, extra)`, `parseNumber`, `calculate(input) -> {ok, errors, values}`, `formatCurrency`, `formatShortMonths`, `formatLongMonths`.
- Outputs: six cards (base payment + "With $100.00 extra: $589.15/mo.", payoff time vs baseline, total interest vs baseline, interest saved, time saved, total paid vs baseline), the accelerated schedule table (Month, Payment, Principal, Interest, Balance) and the estimate-only / not-financial-advice note.
- Test cases run (Node on the extracted Zone 3): T1 $489.15 / 60 mo / $4,349.22 / $29,349.22; T2 $489.15, planned $589.15, 49 mo ("4 years 1 month"), interest $3,483.78, saved $865.44, 11 months, paid $28,483.78; T3 $1,231.43 / 360 mo / $243,316.38 / $443,316.38; T4 $500.00 / $0.00 / $12,000.00 / 24 rows; T5 $444.24, planned $494.24, 11 mo, interest $298.19; T6 24 mo, $438.71, $529.13; T7 `25,000` accepted; T8 negative amount message; T9 rate 60 message; T10 term 0.08 y = 1 month, $1,010.00 on 1000 at 12%; T11 term 51 y message; T12 3 months, final payment $4,259.39 smaller than planned, balance $0.00, no negative principal. All 12 match. Extra checks: zero loan = $0.00 / 0 months / no schedule; blank extra = 0; blank, malformed, term 0, term 0.04 y and bad extra messages.

## Self-check done
- Extracted Zone 3 run in Node (`node`) — 12/12 spec cases plus edges; full script `node --check` OK.
- Chromium (Playwright) on the page from `file://`: defaults render ($489.15, 49 rows, row 1 `$589.15 $453.74 $135.42 $24,546.26`); T6, T4 rows, T10, zero-loan; negative amount inline error and results hidden; Enter in rate field; unit select change; reset; theme toggle to dark; 320 px viewport has no sideways overflow; 0 non-file requests; 0 page or console errors.
- `scripts/test_T42_accessibility.py --root <temp copy>`: 1 page, 0 failing. `scripts/check_site_quality.py --root <temp copy of src + deploy>`: 0 problems. `scripts/test_T53_escape_guard.py`: 0 failing (167 pages).
- No `innerHTML` / `outerHTML` / `document.write` / `eval` / `new Function` / storage / fetch anywhere in the page.

## Decisions and notes
- [DECISION] The "with extra" note always shows, including `With $0.00 extra: $489.15/mo.` when extra is 0, so the card is never empty.
- [DECISION] `parseNumber` rejects bad thousands groups (`1,2,3`) and scientific notation (`1e3`); `+5`, `5.` and `.5` are accepted.
- [DECISION] The schedule table sits in an `overflow-x:auto` wrapper so the 5 numeric columns never push the page sideways at 320 px.
- [ASSUME] An unknown term unit falls back to years; the page only offers "years" and "months".
- [IMPROVE] Results update on button, Enter, unit change and reset only; live recalculation on each keystroke was left out to keep the table from rebuilding while typing.
