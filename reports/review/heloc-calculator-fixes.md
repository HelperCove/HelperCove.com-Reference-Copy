# Fixes: heloc-calculator (batch-07, Step 3 FIXER / DEPENDENT_REVIEW)

- L3-1 / S2-1 (Med): `pmt` in [SEC:compute-loan] now uses `Math.log1p` and `Math.expm1`, with a P/n fallback if the result is not finite. Tiny APRs no longer give Infinity. Verified by reading the formula only (no Node or browser run in this session); the limit as r goes to 0 is P/n. Fixed. Needs a rerun of the tiny-APR check at Step 4/5.
- S2-2 (Low): runtime labels in render-hero, render-table and theme are outside MSG. Accepted: the text is fixed copy, not user input, and moving it touches three DOM blocks for no safety gain. Revisit in a polish pass.
- L3-2 (Low): repayment start year is drawYears + 1, correct for whole-year draws. Accepted, no change.
- L3-3: tag table matches the page. No finding. No shared-file change needed.
