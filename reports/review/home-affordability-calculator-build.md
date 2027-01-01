# home-affordability-calculator — Step 1 build report (Freebuff)

- **Builder:** Freebuff (Step 1 BUILDER / SELF_SMOKE), 2027-01-01. One plain P0 page, no library.
- **File:** `src/home-affordability-calculator.html` — 974 lines, 53,075 B raw / 15,278 B gzip.
- **Zones:** 1 receipt, 2 CSS + markup, 3 pure logic, 4 DOM controller — all markers present.
- **Functions:** 28 named functions (declarations and named function expressions); every one has a JSDoc header.
- **Anchors:** 21 unique `// [SEC:]` anchors (constants, messages, helpers, parse-number, compute-pi, compute-loan, compute-ceiling, compute-cost, binary-search, round, format, format-pct, validate, solve, format-summary, controller, events-form, events-copy, events-key, theme, web-only).

## Risk tag table

| Line | Tag | Note |
| :-: | :--- | :--- |
| 321 | [LIMIT] | MAX_LOAN = 1e9 dollars, top of the binary search range |
| 323 | [LIMIT] | SEARCH_STEPS = 100 |
| 325 | [LIMIT] | TOL = 1e-9 dollars for the ceiling comparison |
| 329 | [ASSUME] | PMI when loan/price > 0.8: spec text and test case 6 agree; the formula line in the spec shows "< 0.8" |
| 333 | [LIMIT] | Ranges: term 1–40 y, front/back 10–60%, tax 0–5%, PMI 0–2% |
| 339 | [DECISION] | Defaults kept as text so Reset restores exact field text |
| 454 | [DECISION] | Exact ceiling tie shows the front-end label |
| 492 | [DECISION] | Zero loan over ceiling shows the same "no affordable payment" message |
| 567 | [DECISION] | Custom term must be a whole number of years 1–40 |
| 275 | [DECISION] | "Amortization check" link goes to `loan-calculator.html`; the spec name `loan-amortization-calculator` has no page in this repo |
| — | [SECURITY] | none; no sinks, no files, no network |
| — | [TODO-REVIEW] | none |

## Built vs spec

- Inputs and defaults: income 120,000; debts 0; down 30,000 with % readout; rate 6.0%; term select 30/20/15/10 + custom 1–40; tax 1.2%; insurance 1,500; HOA 0; PMI 0.5%; front 28; back 36. $ and commas accepted.
- Outputs: estimated home price, loan, down payment, payment breakdown (P&I, tax, insurance, PMI if any, HOA, total), both ceilings and the binding one, PMI note / "No PMI assumed at this down payment", CSS stacked bar + legend, copy summary, Reset, disclaimer, loan-calculator link.
- Formula: M = income/12; ceiling = min(front, back); P&I annuity with rate 0 branch; binary search 100 steps on [0, 1e9] with 1e-9 tolerance; half-up display rounding to cents.
- Validation: blank/zero income, negative debts/down/rate, term outside 1–40, tax/PMI/front/back out of range, and "No affordable payment at these inputs" for C <= 0 or a zero loan over budget.
- Live recalculation on input/change plus the Estimate button; Escape outside a field resets (T53 guard); theme and file:// web-only hiding as in the template.

## Self-check

- Node smoke on the extracted Zone 3 code (temp script outside the repo): **49/49 passed**, covering spec test cases 1–9:
  - 1: PI(300000, 6, 30) = 1,798.65; 2: PI(200000, 0, 20) = 833.33; 3: loanFromPayment(2000, 6, 30) = 333,583.23.
  - 4/5: ceilings 2,800 (front) and 2,600 (back-end binds).
  - 6: price 386,845.47; loan 356,845.47; P&I 2,139.47; tax 386.85; insurance 125.00; PMI 148.69; total 2,800.00.
  - 7: price 359,862.83; loan 329,862.83; P&I 1,977.69; tax 359.86; PMI 137.44; total 2,600.00.
  - 8 (down 100,000): PMI 0, total = ceiling, price 468,093.50.
  - 9: income 0/blank, rate −1, term 0/41, negative down fail validation; debts over ceiling gives the no-payment message.
- Static: exact P0 CSP meta present; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/worker; `node --check` on the full script OK.
- **Not run:** no browser run (layout, themes, contrast, 320 px, copy button, file:// mode are UNVERIFIED).

## Notes

- [DECISION] The example "save offline copy" link, breadcrumb `money-tools.html` and audit link use the existing site pattern; the page is in the Money category.
- [IMPROVE] A `loan-amortization-calculator` page would make the spec's named link target available; today the link uses `loan-calculator.html`.
- [DECISION] Monthly income needed is not shown, as the spec v1 states.
