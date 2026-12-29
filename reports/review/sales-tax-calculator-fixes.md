# Fixes: sales-tax-calculator
## Step 3 FIXER / DEPENDENT_REVIEW (Claude Sonnet, 2026-12-26)
- L3-1 / S2-1 (Med): [SEC:parse-amount] 278-279. Raw length is now checked before the comma strip, with the same MSG.tooLong. Verified by reading only (not run). Fixed.
- S2-2 / L3-2 (Low): build report says 14 anchors and lists none in the tag table; the page has 13 (lines 218-613). Builder report is not edited here and the page's own notes are accurate. Accepted. No shared-file change needed.
