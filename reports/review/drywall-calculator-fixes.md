# Drywall Calculator — Step 3 fixes (Claude Sonnet, 2027-01-02)
- L3-2 / S2-1: switchUnit, populateSheets and matchSheetPreset no longer re-round to 2 dp; preset match tolerance 0.01 -> 0.0001. Node: 12 ft -> 3.6576 m (was 3.66); 1.2x2.4 matches m1.2x2.4; 1.2192x2.4384 stays custom. Fixed.
- S2-2: computeDrywall returns MSG.errTooBig when sheet area is zero/non-finite or the count is non-finite. Node: sheet 1e-200 x 1e-200 -> ok:false "One value is too large". Fixed.
- S2-3: Accepted. Caps are named LIMITS constants ([LIMIT] tag) that guard arithmetic; they do not affect any spec case. Suggest a spec amendment listing the caps (shared change not needed).
- L3-1: Accepted, tag table is the builder's report and is not edited in this step.
- Regression in Node: case 1 walls 352, net 452, waste 497.2, sheets 16, cost 240; case 10 all four errors still raised (height 0, openings -5, sheet width 0, waste 31).

## Step 6 FIXER / DEPENDENT_REVIEW - round 1 (Claude Sonnet, 2027-01-02)
- S2-1: matchSheetPreset tolerance 0.0001 -> 1e-9 (float noise only), so nearby custom sizes are no longer overwritten by a preset. Node: 1.20005x2.4 -> custom (was m1.2x2.4); 1.2x2.4 -> m1.2x2.4; 1.2+1e-12 x 2.4 -> m1.2x2.4; imperial 4x8 -> 4x8. Fixed.
- S2-2: computeDrywall now computes costRaw = sheets x price and returns MSG.errTooBig when costRaw or the rounded cost is not finite. Node: sheet 1e-150 x 1e-150 price 1e6 -> ok:false "One value is too large"; sheet 1e-160 x 1e-160 price 1e6 -> ok:false; 12x10x8 room, 4x8 sheet, 10% waste, price 15 -> ok:true, 13 sheets, cost 195. Fixed.
- Note: temp test script dwt.js in the system temp folder could not be deleted (delete outside the repo was not permitted); it is outside the repo.
