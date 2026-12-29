# Lead review: heloc-calculator (batch-07, Step 3 REVIEWER / BLIND_AUDIT)

Scope: Zone 3 (constants through summary) read in full. Tag table lists all 22 `[SEC:]` anchors found by Grep (matches). Zone 4 DOM blocks and the Design B visuals were not browser-checked here (no browser run).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute-loan] line 522-530 `pmt` | A tiny accepted APR (e.g. 0.00000000000001) makes `1+r` round to 1, so `f-1` is 0 and the payment is Infinity. `fmtMoney` then shows $0.00, a silent wrong result. | Compute `f-1` with `Math.expm1(n*Math.log1p(r))` so small rates stay finite and approach P/n. | Open |
| L3-2 | Low | [SEC:describe] line 853 | `repayYear = drawYears + 1` is shown in prose as the repayment start year; correct for whole-year draws. No change. | none | Accepted |
| L3-3 | Low | build report tag table | Tag table lines and anchors match the page (22 anchors, same names). No error. | none | N/A |

Rubric notes: formulas match the build report's worked numbers by reading (amortization, draw modes, final payment clears balance). parseNumber caps length first, strict pattern, finite check. No eval, innerHTML or storage seen in the blocks read. JSDoc present on every function read; anchors match the code.
