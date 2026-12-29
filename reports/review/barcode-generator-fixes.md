# barcode-generator — Step 3 fixes (Claude Sonnet, 2026-12-26)
- S2-1 (Med): Fixed. `parseBatch` now cuts the text at `LIMITS.batchTextMaxChars` before splitting and sets `truncated` when it cuts; JSDoc EDGE line updated. Checked by reading the edited block; no browser or tests run.
- L3-1, L3-2, L3-3 (Low): Accepted. Live parity and harmless; no change.
- Tag map: the build report tag table matches the code line for line. The security report said it missed some anchors, but all 47 `[SEC:]` anchors are found by Grep and each risk tag points at the right block. No repair needed.
- Shared changes: none.
- Note: the `batchCut` message names the 500-line cap even when the text cap cut the input. Accepted as is (wording only; the MSG constant is kept).

## Step 6 FIXER (Claude Sonnet, 2026-12-27, round 1)
- Q5-1 (High): Fixed. `checkDigitItf14` in `[SEC:checksum]` now uses weights `[3, 1]` from the left (rightmost of 13 data digits has weight 3); JSDoc EDGE line updated. Checked by reading the edited block only; no browser or tests run. Hand check: `0001234560001` gives sum 3*0+0+3*0+1+3*2+3+3*4+5+3*6+0+3*0+0+3*1 = 48, check digit 2 (QA expected 2).
- Shared changes: none.
