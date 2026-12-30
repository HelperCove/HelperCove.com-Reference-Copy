# electricity-cost-calculator — Step 3 fixes (Claude Sonnet, 2026-12-30)

- S2-1 / L3-1 (Med): added `toScaled` and `roundScaled` ([SEC:exact-math]); `computeElectricity` now multiplies the typed digits as BigInt and rounds each figure half-up once. Checked by hand: 100 W x 1 h x $0.35 = 3500 / 10^5 (exactly 0.035) rounds to $0.04. No Node or browser run (Bash off). Fixed.
- S2-2 / L3-2 (Med): `parseDecimal(..., null)` for power and price; hours keep 2 dp; `INPUT_MAX_CHARS` 24 added; `MSG.price` no longer says "up to 4 decimals"; formula/summary display uses 20 dp caps (`POWER_SHOW_DP`, `PRICE_SHOW_DP`). Fixed.
- Tag table note for later: the build report lists 18 anchors; the page now has 19 (new `[SEC:exact-math]`), and line numbers after 401 have shifted. The build report is not edited here.
- Shared files: none needed.
