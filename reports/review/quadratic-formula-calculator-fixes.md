# quadratic-formula-calculator — fixes (batch-41, Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet)

Merged lead (L3-1..L3-3, written blind) with security (S2-1..S2-3). L3-1 is the same defect as S2-3.

- S2-1 | [SEC:roots]/[SEC:solve-inputs] | Added `resultTooLarge(res)` and `MSG.errResult` ("Result is too large to show"); `solveInputs` returns that error when D, a root or the vertex is non-finite or above `LIMITS.MAX_SHOWN` (1e20). Node: (1e-320, 1, 1) gives "Result is too large to show", no Infinity shown. Fixed.
- S2-2 | [SEC:format-number] | Same guard keeps every displayed value below 1e20, so `toFixed` never returns exponent text and the zero-trim cannot corrupt it. Node: (1e-21, -1e9, 0) gives "Result is too large to show"; (1e9, 1e9, 1e9) still solves, D = -3e18 shown in plain digits. Fixed.
- S2-3 / L3-1 | [SEC:equation] | New `formatCoefficient` (12 decimals, trimmed, String() fallback for tiny values); `formatEquation` uses it instead of the 4 dp `formatNumber`. Node: (0.00001, 1, 1) gives `0.00001x² + x + 1 = 0`; (0.00001, 0.00001, 0) gives `0.00001x² + 0.00001x = 0`. Fixed.
- L3-2 | Low | `Number()` accepts 0x/0b/0o text; values stay inside the 12-char and 1e9 limits, no safety effect. Accepted.
- L3-3 | Low | Repeated real part when imaginary part rounds to 0; existing build-report [DECISION], tiny negative D only. Accepted.

Regression: `runSelfTest()` 52/52 after the change; default (1, -3, 2) still `x² − 3x + 2 = 0`, D = 1.
Not done: no browser check, no gate run. A temp test script remains at `%TEMP%\qfc_t.js` (outside the repo; deletion was blocked by the sandbox, safe to remove).
Shared change needed: none.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet, 2027-01-02)

- S2-3 / L3-1 | [SEC:equation] | `formatCoefficient` now uses new `plainDigits` (String() digits with exponent expanded), no 12 dp limit. Node: (1.234567e-7,1,1) gives `0.0000001234567x² + x + 1 = 0`; (0.00001,1,1) gives `0.00001x² + x + 1 = 0`; (0.00001,0.00001,0) gives `0.00001x² + 0.00001x = 0`. Fixed.
- S7-1 | [SEC:format-number]/[SEC:solve-inputs] | Removed the 1e20 cap; `resultTooLarge` keeps only the non-finite check; `formatNumber` prints values >= 1e21 as plain digits. Node: (1e-12,-1e9,0) gives x = 0, x = 1000000000000000100000; (1e-21,-1e9,0) gives x = 0, x = 1000000000000000200000000000000; (1e-320,1,1) gives "Result is too large to show"; (1e9,1e9,1e9) gives complex roots. Fixed.

Regression: runSelfTest 52/52; (1,-3,2) still `x² − 3x + 2 = 0`.
Note: LIMITS.MAX_SHOWN is now unused; MSG.errResult kept for non-finite results. Temp scripts `%TEMP%\qfc_t2.js` and `qfc_t.js` remain (deletion blocked by sandbox, outside repo, safe to remove). No browser check, no gate run. Shared change needed: none.

## Step 6 FIXER / DEPENDENT_REVIEW round 2 (Claude Sonnet, 2027-01-02)

- S7-1 | [SEC:format-number] roundTo | `roundTo` now returns non-finite or abs >= 1e15 values unchanged (no fractional digits exist there), so the x10000 multiply cannot overflow; `resultTooLarge` still blocks genuine non-finite results. Node: self-test 52/52; (1e-305,1,0) solves, x = 0 and x = -1e305 in plain digits; (1e-300,1,0) solves; (1e-12,-1e9,0) gives x = 0, x = 1000000000000000000000; (1e-21,-1e9,0) gives x = 0, x = 1000000000000000200000000000000; (1e-320,1,1) gives "Result is too large to show"; (1e9,1e9,1e9) complex roots; (1,-3,2) unchanged. roundTo(1e305) = 1e305; roundTo(-0.00001) = 0. Fixed.

Note: temp script %TEMP%\qfc_t3.js (outside the repo) could not be deleted by me; safe to remove. Shared change needed: none.
