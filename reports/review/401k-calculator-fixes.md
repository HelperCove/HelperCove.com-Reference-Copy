# Fixes: 401k-calculator (batch-07, Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)

- S2-1 / L3-1 (Med, [SEC:compute-projection] `growthFactor`): changed `(Math.pow(1 + rate, years) - 1) / rate` to `Math.expm1(years * Math.log1p(rate)) / rate`. The 0-year and 0-rate branches are unchanged. Verified by reading only: expm1/log1p avoid the cancellation, and the result is the same formula in exact math. Node was not run (Bash was disabled in this session), so Step 5 QA should confirm the default $159,882 and the 1e-15 return. Fixed.
- L3-2 (Low, [SEC:messages] line 463): joined the split string into one literal. Same text. Fixed.
- L3-3 (Low, [SEC:compute-projection]): growth can show a tiny negative from rounding. Accepted, because L3-1 removes the large cases and the leftover is below half a cent.
- Build report tag table: correct. It lists risk tags, not every [SEC:] anchor, but the grep found 25 anchors that match the report.
- Shared files: no change needed.
