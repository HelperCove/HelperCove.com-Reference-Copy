# csv-cleaner — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet)

- L3-1 (Med): `addFiles` now reads `state.loadToken` instead of incrementing it, so overlapping picks or drops no longer drop the earlier batch; Clear and Sample still bump it. Checked by code read only (File reads not run). Fixed.
- S2-1 (Med): dedupe key is now `JSON.stringify` of the normalized parts (`KEY_SEPARATOR` removed). Node: rows `"x\0y",z` and `x,"y\0z"` give rowsAfter 2, duplicates 0. Spec cases 5 (dups 1, names First,Second,Fourth), 6 (dups 2, First,Fourth), 7 (dups 1, rowsAfter 2) unchanged. Fixed.
- S2-2 (Med): select values for columns are now `"col:" + header` (`DEDUPE_COL_PREFIX`); `readOptions` turns the pick into a column index, so a header named `__all__` can be chosen and `__all__` stays All columns. Node on the logic: `__all__,n` with key index 0 gives rowsAfter 2, duplicates 1. The select wiring was not run in a browser. Fixed.
- S2-3 / L3-2 (Low): spec case 2 conflicts with header-excluded cases 4, 8, 10. Page keeps 2 / 1 / 1; spec wording needs a clarification. Accepted.
- Shared files: none needed.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet, 2027-01-01)

- Q5-1 / S2-2 (Med): `readOptions` in `[SEC:compute-ui]` (line 1004) now looks the stripped `col:` name up with `unionHeaders(state.tables, $("opt-merge").checked).indexOf(...)` instead of `resolveKeyIndex`, so a header named `__all__` is a real column and only the bare `__all__` value means All columns. Node on the real `readOptions` + `processTables` source (csv `__all__,n / a,1 / a,2 / b,3 / c,4`): pick `col:__all__` gives key 0, rowsBefore 4, duplicatesRemoved 1, rowsAfter 3; pick `__all__` (All columns) gives 4 / 0 / 4; pick `col:n` gives key 1, 4 / 0 / 4; unknown `col:zzz` falls back to All columns, 4 / 0 / 4. Browser select path not re-run here; Step 7 recheck should cover it. Fixed.
- Shared files: none needed.
