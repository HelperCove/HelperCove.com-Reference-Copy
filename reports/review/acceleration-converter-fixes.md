# Fixes — acceleration-converter (batch-17, Step 3)

- S2-1 (Med): `convertValue` and `averageAcceleration` now return code "small" when a nonzero value becomes 0 at any stage; `updateMain` and `updateHelper` show MSG.small. Valid zero and equal-speed results are unchanged. Checked by code read only (no test run). Fixed.
- L3-1 (Low): "Out of range" is now the named constant OUT_OF_RANGE_TEXT in [SEC:constants]. Fixed.
- L3-2 (Low): speed factors equal the mph/s and km/h/s unit factors; different quantities, no coupling wanted. Accepted.
- Build report tag table: correct (17 anchors, lines match). Shared changes needed: none.
