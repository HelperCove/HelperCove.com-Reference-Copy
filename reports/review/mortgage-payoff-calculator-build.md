# Mortgage Payoff Calculator — Build Report (Step 1, Freebuff)

- Slug: `mortgage-payoff-calculator` · batch-37 · CSP P0 (`connect-src 'none'`) · no AI, no storage, no network.
- File: `src/mortgage-payoff-calculator.html` — 1,207 lines, 65,820 B raw, 18,410 B gzip (level 9). Under the 3 MB budget.
- Zones: Zone 1 receipt Y · Zone 2 CSS + markup Y · Zone 3 pure logic Y · Zone 4 DOM controller Y.
- Functions: 31 named functions + 6 documented arrow helpers. Anchors: 20 unique `[SEC:]`.

## Tags (line numbers)

| Tag | Lines | What |
|---|---|---|
| `[SECURITY]` | 422, 524, 788, 837, 1063 | strict number parse; field validation; results textContent; table textContent; copy fallback |
| `[LIMIT]` | 374, 378, 380, 382 | term 1–600 months; balance cap 1e12; payoff cap 1,200 months; table first 12 rows |
| `[DECISION]` | 391, 394, 590 | blank extra fields count as 0 / month as 1; half-cent stop rule; override above interest allowed |
| `[ASSUME]` | 392 | float dollars are accurate enough; spec allows ±$1.00 on totals |
| `[TODO-REVIEW]` | none | — |

## What was built vs the spec

- Inputs: current balance (200,000), annual rate % (6), years (30) + months (0), optional monthly payment override, extra monthly (0), one-time extra (0) in month 1, first payment month (current month). Defaults match the spec.
- Outputs: baseline monthly payment, months left, payoff date, total interest; with-extra monthly outlay, months left, payoff date, total interest, interest saved, time saved (years + months), total paid; no-extra note; plain-text summary + Copy summary; Reset.
- Amortization table: first 12 / all months toggle, with extra column; year summary table. Chart: canvas lines for baseline (dashed) and with extra (solid) with money axis labels; no library.
- Formulas follow the spec: `r = annual/1200`, `P = B*r/(1-(1+r)^-n)`, `P = B/n` at 0%; unrounded payment used in both schedules; simul
  interest = balance*r, principal = payment + extra − interest, stop at balance ≤ 0.005 or cap 1,200 months; payoff date = start month + months − 1 in UTC.
- Validation messages live in one `MSG` object; the payment error uses the exact spec text "Payment does not cover monthly interest".
- Prose: how it works, formula and limits, worked example table, the 3 spec FAQs, privacy note; `.keep` block and footer details as in the template.

## Self-check done

- Node v26.13.1 on the extracted Zone 3 logic:
  - Case 1: 200,000 · 6% · 30y → payment $1,199.10, 360 months, interest $231,676.38. PASS.
  - Case 2: + $200/month → 252 months, interest $151,875.87, saved $79,800.51, 108 months sooner. PASS.
  - Case 3: 200,000 · 0% · 20y → payment $833.33, 240 months, interest $0. PASS.
  - Case 4: 100,000 · 5% · 30y, override 700 → 218 months, no error. PASS.
  - Case 5: override 300 → error "Payment does not cover monthly interest". PASS.
  - Case 6: one-time $10,000 in month 1 → 316 months, interest saved $43,624.20. PASS.
  - Case 7: start March 2026, 360 months → payoff February 2056. PASS.
  - Case 8: balance 0, rate −1, extra −50, term 0 / 51 years, bad extra month → validation errors. PASS.
- Playwright (Chromium, temp copy opened from `file://`): 0 network requests, 0 page/console errors, no CSP violation. Loads with defaults; extra 200 → 252 months / $151,875.87 / $79,800.51 / 9 years; table 12 rows → 252 rows on toggle; bad payment shows error and `aria-invalid`; reset clears; copy falls back to selecting the summary; theme toggles; 320/375/768/1280 px no sideways scroll; all controls ≥ 24 px.
- `python -I scripts/test_T42_accessibility.py --root <temp copy>`: 1 page checked, 0 failing.
- Grep: single `<script>`, no innerHTML/outerHTML/document.write/eval/new Function/localStorage/fetch/XHR; the only external URLs are the two GitHub links (no requests).

## Notes

- [DECISION] A payment override above monthly interest is allowed even when below the calculated payment; it simply takes longer (spec edge case). Only payment at or below first-month interest gives the error.
- [DECISION] First payment month defaults to the current local month at load and at reset.
- [DECISION] No storage: values live only in the form and memory.
- [IMPROVE] The chart draws month lines only; a year grid toggle could help long loans later.
