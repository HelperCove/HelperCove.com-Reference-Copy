# paver-calculator — Step 3 fixes (2026-12-30)
- S2-1 (Med, [SEC:events-units] loadUnitDefaults): unit switch now also sets waste to DEFAULT_WASTE (5) and clears price; JSDoc and the DEFAULTS comment updated. Checked by reading the code path (setUnit calls loadUnitDefaults, then clears errors and result). Fixed.
- L3-1 (Low, same block): same change as S2-1. Fixed.
- Build report note: its [DECISION] line saying waste and price are kept on a unit switch is now out of date; the builder's report was not edited.
- Shared changes needed: none.
