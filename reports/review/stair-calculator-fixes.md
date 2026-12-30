# stair-calculator — Step 3 FIXER / DEPENDENT_REVIEW (Claude Sonnet, 2026-12-30)

- S2-1 (Med, security report): Fixed. `setFieldError` in [SEC:render] now maps the maxRiser field to `err-riser`, the id the markup uses (lines 168–170). The JSDoc EDGE line is updated. I checked this by reading the markup ids (`in-maxRiser`, `hint-riser`, `err-riser`) against the code. No browser run.
- S2-2 (Low): Accepted. The build report is immutable and its tag table lists only the 6 risk tags. Full anchor scope (checked by Grep, 19 unique): constants 268, messages 289, parse-input 334, validate 359, compute 382, rounding 410, format 434, comfort-text 460, formula 473, summary 493, state 528, render 556, render-queue 640, events-unit 686, events-reset 724, export 739, events-input 789, theme 811, web-only 860 (line numbers before the S2-1 edit; the page is unchanged in line count).
- L3-1 (Med): Accepted. Spec test 7 (63.57 cm "within") contradicts the spec's own metric range of 61–63.5 cm. The page keeps the range constants. The spec owner should correct test row 7 to "outside the usual 61–63.5 cm comfort range", or restate the metric range. One constant (`UNITS.metric.comfortMax`) controls it.
- L3-2 (Low): Accepted. Escape resets the form; no spec rule, and defaults are one click away.
- L3-3 (Low): Accepted. The anchor name `render-queue` is naming only; a rename is not worth the anchor-check risk.
- Shared files: no change needed.
- RECEIPT (Step 6, round 1): Fixed. reports/stair-calculator.json `steps.3_lead_fix` was "FIXED 1", which fails the pattern. It is now "OK FIXED 1". `6_fix` is "OK FIXED 1" and `7_recheck` is "CLEAN" to match the ledger. No source edit; receipt not re-validated here.
