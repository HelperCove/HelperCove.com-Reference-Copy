# random-picker — Step 3 fixes (2026-12-26)
- S2-1 (Med): `toCsv` now prefixes `'` to cells that start (after whitespace/control chars) with `=`, `+`, `-`, `@`, except plain integers (negative numbers stay as is). Checked by reading the code; not run. Fixed.
- S2-2 / L3-1 (Med): `parseRange` returns MSG.numWhole when Min or Max is blank or whitespace. Checked by reading; not run. Fixed.
- L3-2 (Low): blank How many already errors. Accepted.
- L3-3 (Low): unique pool bounded and declared [PERF]. Accepted.
- Shared files: no change needed.
