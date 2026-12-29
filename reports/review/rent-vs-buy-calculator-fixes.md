# Fixes: rent-vs-buy-calculator
## Step 3 FIXER / DEPENDENT_REVIEW (Claude Sonnet, 2026-12-26)
- S2-1 / L3-1 (Med): [SEC:compute] monthlyPI now `L * r / -expm1(-n * log1p(r))` (exact for tiny r; equals the old formula for normal r; zero-rate branch kept). Checked by reading the algebra only; I could not run Node here. Not run: finite gate on computed results (not needed once the formula is stable). Fixed, pending Step 4/5 re-run.
- L3-2 (Low): "Copy results" and "Year " literals stay in JS (not moved into MSG); text is fixed, no user data. Accepted.
- L3-3 (Low): JSDoc of formatCurrency and formatSignedCurrency now says em dash. Fixed.
- Shared-file needs: none.
