# Fixes: auto-loan-calculator (batch-05, Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
- S2-1 / L3-1 (Med): `monthlyPayment` now uses `Math.expm1(n*Math.log1p(r))`; `amortize` clears the balance on the final month (`m === n`). Checked by reading the algebra only (node not run). Fixed.
- S2-2 (Low): `MSG.tooBig` now derives the max from MONEY_MAX via MONEY_FMT (same text). Length caps (maxlength) and the 0.005 display threshold stay literals: HTML attributes cannot read JS constants and the threshold is a rounding rule. Accepted.
- L3-2 (Low): same as S2-2 message part. Fixed.
- L3-3 (Low): build tag table omits SEC anchor rows; the page has all 15. Accepted, no page change.
- L3-4 (Low): neutral state only when price and APR are both blank; matches the build's [DECISION]. Accepted.
- Shared changes needed: none.
