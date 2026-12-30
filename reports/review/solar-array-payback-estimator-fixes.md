# solar-array-payback-estimator — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-30)

- S2-1 (Med): `parseNum` pattern changed to `^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$` (disjoint alternatives, linear). Checked by reading the line; timing not rerun here. Fixed.
- S2-2 (Low): `roofOver` now `over > 0 ? over : null`; PANEL_EPS stays only on the panel ceiling. Checked by reading the line. Fixed.
- L3-1 (Low): `runCalculate` status line now uses `checked.errors[firstKey]`, so roof field errors show text. Checked by reading the line. Fixed.
- L3-2 (Low): Escape resets the whole form; documented behaviour in the build report and brief. Accepted.
- Build report tag table: correct (24 anchors, 7 risk tags). Line numbers did not move (edits were in place).
