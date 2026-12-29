# Fixes - mortgage-calculator (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
Verified by code reading only; nothing was run (no node, no browser).
- S2-1 / L3-1 (Med) [SEC:compute] monthlyPayment: pow-1 now `Math.expm1(n*Math.log1p(r))`; falls back to P/n if the payment is not finite. Fixed.
- S2-3 / L3-2 (Med) [SEC:compute] amortize: the last month (m === n) pays off the remaining balance. Fixed.
- S2-2 / L3-3 (Med) [SEC:compute]+[SEC:render] calculate total now includes extra; result sub-line adds "+ $X extra". Copy text uses res.total so it follows. Fixed.
- L3-4 (Low) unused `warnings` array duplicates the render-time rate warning. Accepted: harmless, no behavior change.
Shared-file needs: none.
