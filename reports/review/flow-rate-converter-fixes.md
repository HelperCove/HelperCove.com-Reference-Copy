# Fixes — flow-rate-converter (Step 3, Claude Sonnet)

- S2-1 (Med): [SEC:convert] convertValue now uses the direct factor ratio when abs(base) is below the new SUBNORMAL_LIMIT (2.2250738585072014e-308) as well as when base is 0. Checked by reading the code (1e-315 mL/min to mL/min: ratio is 1, so the result is exact). No tests were run. Fixed.
- L3-1 (Low): Escape = Reset on the whole page is a kept shortcut. Accepted.
- Shared-file changes needed: none. Build report line numbers after line 359 are now one line later.
