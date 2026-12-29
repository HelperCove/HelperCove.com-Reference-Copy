# uuid-generator — Step 3 fixes
- S2-1 (Low): added copyLabel, themeToLight, themeToDark, themeBtnLight, themeBtnDark to MSG; renderList and applyTheme use them. Checked by code read. Fixed.
- L3-1 (Low): same-ms v7 IDs unordered within one batch; RFC 9562 allows it, live tool matches. Accepted.
- L3-2 (Low): CSSOM inline style on removed hidden textarea; allowed under P0. Accepted.
Shared changes needed: none. Note: build tag table line numbers after L262 shift by +5 (the tag table is not edited).
