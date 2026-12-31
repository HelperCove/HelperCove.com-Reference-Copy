# bank-statement-to-csv — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-31)

- S2-1 (High): Fixed. New `neutralizeFormula` in [SEC:export-matrix]; `rowsToMatrix` applies it to date and description cells in all three layouts. Text starting with = + - @ tab or CR gets a leading apostrophe in CSV, TSV and the print table. Amount cells are untouched. Checked by reading the code; not run in a browser.
- S2-2 (Med): Fixed. `makeRow` in [SEC:row-model] now calls `validateRowDate(row)`, so an imported date that does not parse (02/30/2026) sets dateError. `computeSummary`, `exportBlockReason` and the print filter already read dateError. Empty dates stay allowed (flagged Check). Checked by reading the code.
- S2-3 (Med): Accepted. The spec sets only the 25 MB file cap and says not to invent numbers. A page, item or row limit needs an owner decision and a new message; Step 5 QA should try a large text PDF and report how it behaves.
- L3-1 (Low): Fixed by the S2-1 change.
- L3-2 (Low): Accepted. Wrong-password path, 320/768/1280 layout and saved-copy run were not browser-tested in Steps 1 to 3; left to Step 5 QA.
- Shared files: no change needed. Build report tag table: line numbers after 988 moved by about +20 lines from these edits (the 1241, 1822 and 1823 tags are now near 1263, 1844, 1845).
