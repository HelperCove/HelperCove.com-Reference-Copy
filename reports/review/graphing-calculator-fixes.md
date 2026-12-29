# graphing-calculator — fixes (Step 3 FIXER, Claude Sonnet, 2026-12-27)
- L3-1 High: `fromRad` in [SEC:eval-call] is now a function of the result. Checked by reading the code; not run. Fixed.
- S2-1 Med: `parseExpression` rejects text over MAX_EXPR_LEN (200) before tokenizing; new `MSG.errTooLong`. Not run. Fixed.
- S2-2 Med: `parseShareHash` rejects hashes over new `SHARE_HASH_MAX` (4000) before regex and decode. Not run. Fixed.
- L3-2 Low: covered by the S2-1 gate. Accepted.
- Scope: build tag table lacks the 55 [SEC:] anchors (found by grep); no shared-file change needed. DOM, canvas and Design B blocks were not reviewed.
