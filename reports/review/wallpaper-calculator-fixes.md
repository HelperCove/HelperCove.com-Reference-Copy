# Fixes — wallpaper-calculator (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-29)

- S2-1 / L3-1 (Med): added `roundHalfUp` (decimal-string shift, in [SEC:format-number]); `formatNumber` and `formatTrim` use it. Checked by reading only (10.075 → 10.08); Node/browser not run (Bash disabled). Fixed.
- S2-2 / L3-2 (Med): `computeWallpaper` returns new `MSG.tooBig` when cost is not below 1e300; formatter no longer scales large values by float. Fixed.
- S2-3 / L3-2 (Med): `computeWallpaper` returns `MSG.tooBig` when the cut length is not finite (tiny repeat overflow). Fixed.
- S2-4 (Low): unit-change and calculate-first texts moved to `MSG.unitsSet` and `MSG.calcFirst`. Fixed.
- L3-3 (Low): no issue; Accepted.
- Note: anchors after line 257 moved down about 4 to 20 lines, so the build report tag table line numbers are now stale (builder report not edited). Page anchors and tags are still true.

## Step 6 FIXER / DEPENDENT_REVIEW — round 1 — Claude Sonnet — 2026-12-29
- S2-1 / L3-1 (Med): `roundHalfUp` no longer uses toPrecision(15); it shifts the shortest round-trip decimal string (exponent form handled), so 10.075 gives 10.08 and 1000.0049999999998 gives 1000.00. Checked by reading only (Bash disabled); not run. Fixed, pending recheck.
- S2-2 / L3-2 (Med): removed the invented 1e300 cap; `computeWallpaper` now returns MSG.tooBig only when cost is not finite, so 6e300 passes and 1e308 still fails safely. Formatter does no float scaling. Fixed, pending recheck.
