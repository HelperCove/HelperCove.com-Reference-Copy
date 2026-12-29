# pdf-to-excel — Step 3 fixes (Claude Sonnet, 2026-12-28)
Edits only in src/pdf-to-excel.html. Nothing was run: no shell this session, so no syntax check or browser test.
- L3-2 (Med): `loadFile` now bumps `extractionSeq` and clears `scanning`/`cancelRequested` when a scan is running. Checked by reading the seq guards in `extractRange`. Fixed.
- S2-1 (Med): `columnsFromBlock` cuts rows to 2,000 and columns to 200 before allocating; `normalizeItems` keeps at most `LIMITS.maxItemsPerPage` (50,000) items; `analyzePages` checks the table cap before conversion. Page-range expansion is bounded by the page count. Checked by reading; Fixed.
- S2-2 / L3-1 (Low): build report line numbers are about 105 late (e.g. constants 386, file-load 1543 before my edits). Report is not editable here; a shared refresh is for the builder. Accepted.
- L3-3 (Low): up to 400,000 preview inputs at the caps; limits must stay as the live copy. Accepted.
- L3-4 (Low): CSV guard skips leading tab/CR; rare in PDF text. Accepted.
Shared-file changes needed: none.

## Step 6 round 2 (Claude Sonnet, 2026-12-28)
Edits only in src/pdf-to-excel.html. Nothing was run: no shell this session (Bash disabled), so no syntax check, Node or browser test.
- Q5-1 / S2-1 (Med): `normalizeItems` now checks the item cap inside the split-token loop, truncates one raw item to `LIMITS.maxCharsPerItem` (20,000) and stops at `LIMITS.maxCharsPerPage` (2,000,000) per page; the array carries `truncated`, and `extractRange` shows `MSG.textCapped` when any page was cut. Page-range enumeration is bounded by the real page count (ranges above it are rejected). `content.items` is built by PDF.js before our code runs; that part is a library limit and stays. Fixed by reading; needs a run to confirm.
- Q5-2 (Low): L3-4 rationale corrected: the CSV guard uses trimStart, so tab/CR-prefixed formulas ARE flagged (tab+=1 and CR+=1 true; -12.50 false). The earlier "not guarded" claim was wrong. No source edit. Fixed (record).
Shared-file changes needed: none.

## Step 6 round 3 (Claude Sonnet, 2026-12-28)
Edit only in src/pdf-to-excel.html. Nothing was run: no shell this session (Bash disabled), so no syntax check, Node or browser test.
- S2-1 / Q5-1 (Low): `normalizeItems` now clips each item to `min(maxCharsPerItem, maxCharsPerPage - chars)` before counting it and sets `truncated` whenever text is cut, so the final item can no longer push a page past 2,000,000 characters and the cut is flagged at once (99 x 20,000 + 19,999 + 20,000 now gives 2,000,000 with truncated true). The existing `extractRange` warning already reads the flag. Fixed by reading; needs a run to confirm.
Shared-file changes needed: none.
