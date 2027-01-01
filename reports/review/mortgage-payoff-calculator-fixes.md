# Fixes — mortgage-payoff-calculator (Step 3 FIXER, Claude Sonnet, 2027-01-01)

- L3-1 / S2-1 — Fixed. [SEC:compute-payment]: denominator is now `-Math.expm1(-n * Math.log1p(r))`. Node: 200,000 at 0.0000000000001% for 30 y gives payment $555.56, 360 months (was paymentLow).
- L3-2 / S2-2 — Fixed. [SEC:validate]: new `MIN_TERM_MONTHS = 12`; term below it gives MSG.termInvalid. Node: 0 y 6 m gives "Remaining term must be 1 to 50 years."; 50 y 0 m gives $1,052.81 / 600 months; 50 y 1 m rejected.
- L3-3 / S2-3 — Accepted. Balance, rate and start-year limits are safety guards (Date.UTC maps years 0-99 to 1900+; balance cap keeps floats sane). Start-year bounds now named `MIN_START_YEAR` / `MAX_START_YEAR`. Removing them needs a spec amendment.
- L3-4 / S2-4 — Accepted. Build report tag table is the builder's file; not edited. Grep shows all 20 [SEC:] anchors in the page.

Regression (Node on changed Zone 3, start Mar 2026): case 1 1199.10 / 360 / 231676.38; case 2 252 / 151875.87 / 79800.51 / 108; case 3 833.33 / 240 / 0; case 4 218; case 5 paymentLow; case 6 316 / 43624.20; case 7 2056-02; case 8 errors.
