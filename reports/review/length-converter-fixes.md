# Fixes: length-converter (batch-04 Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
- S2-1 / L3-1 (Med): `snapNearInteger` in [SEC:compute] now snaps only to a nonzero integer, so tiny nonzero results (1 nm to km = 1e-12) keep their value and Swap no longer writes 0. Verified by reading the code path (convertValue, buildAll and onSwap all use it); no Node or browser run. Fixed.
- L3-2 (Low): "0 ft 0 in" for lengths under 1e-9 in. Readout row only; main result and table are correct. Accepted.
- L3-3 (Low): possible double announcement of result and status. Needs a screen reader to confirm; not run. Accepted.
- Shared files: no change needed.
