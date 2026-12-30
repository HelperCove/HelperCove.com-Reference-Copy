# Fence Calculator — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-29 | Scope: static security/spec review and isolated Node engine checks.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:rounding]+396–397 | Adding 1e-9 changes values below the half-cent boundary: L=1.004999999 ft, H=1 ft produces 1.01 ft²; half-up requires 1.00. Confirmed in Node. | Implement half-up rounding without shifting legitimate values across the boundary; retain epsilon only for section counting. | Open |
| S2-2 | Med | [SEC:parse-input]+345–346; [SEC:constants]+263 | Invented 12-digit cap rejects otherwise valid nonnegative prices, e.g. 1000000000000, and valid precise measurements. Spec supplies no digit cap. Confirmed price rejection in Node. | Accept spec-valid finite numeric values; keep computational safety checks without inventing business limits. | Open |
| S2-3 | Low | [SEC:constants]+260 and remaining 21 anchors; build report tag table | Tag table lists seven risk comments but none of the 22 SEC anchors, so required scoped reads cannot be driven by that table. | Publish a complete SEC anchor/range map through the authorized review workflow. | Open |
Checks: CSP has P0 directives including connect-src 'none'; no forbidden HTML/code execution sinks or network/storage APIs found; user-derived rendering uses textContent/value.
Checks: Number conversion and finite checks, bounded counts, linear digit regexes, fixed field keys, labels/error associations, Enter/Escape handlers, clipboard fallback and fixed download filename reviewed.
Limits: static review plus targeted engine checks; browser, theme and full gate not run. No source changes or fixes.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-29
Scope: Step 3 diff, round 1 fixes and changed security blocks; targeted Node checks, no browser/full gate rerun. Fixes: none.
| ID | Severity | Where | Recheck result | Required fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 / L3-2 | Med | [SEC:rounding]+393–394 | Original cases pass, but 1.004999999999 returns 1.01 (expected 1.00); 1000000000000.01 loses .01. toPrecision(12) truncates permitted inputs. | Preserve half-up behavior and meaningful cents across accepted magnitudes without precision truncation. | Open |
| S2-2 / L3-1 | Med | [SEC:compute]+477–478 | 13-digit price accepted and nonfinite numeric input rejected, but price 1e304 rejected by worst-case multiplier although a valid one-section/two-post run costs finite 2e304. | Validate actual computed arithmetic for finiteness rather than invented worst-case price bounds. | Open |
S2-3 remains Accepted; documentation-only issue, no changed source block. Receipt-only validator not applicable.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-29
Scope: diff-r1, latest fixes tail and changed rounding/actual-cost blocks only. Node checks used the changed expressions; cost presentation helpers stubbed. Fixes: none.
| ID | Severity | Where | Recheck result | Required fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 / L3-2 | Med | [SEC:rounding]+393–397 | Prior examples pass, but 10000000000000.01 returns 10000000000000; 1.004999999999999 returns 1.01 instead of 1.00. toPrecision(15) still truncates valid inputs. | Preserve meaningful cents and half-up boundaries across accepted numeric values without significant-digit truncation. | Open |
| S2-2 / L3-1 | Med | [SEC:compute]+479,489–500 | Finite two-post cost 2e304 accepted; post and rail product overflow and combined-sum overflow each return field errors; default cost 324 and zero price pass. | None for this finding. | Fixed |
S2-3 remains Accepted. Browser/full gate not rerun; receipt-only validator does not apply because source changed.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-29
Scope: diff-r2, latest fixes tail and actual source round2 lines 393-397 executed in Node. Fixes: none.
| ID | Severity | Where | Recheck result | Required fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 / L3-2 | Med | [SEC:rounding]+393–397 | Prior regressions pass, but round2(999999999999999.9) returns 999999999999999.8. Two posts at 499999999999999.94 produce this valid finite cost: expected display 999,999,999,999,999.90 becomes 999,999,999,999,999.80. | Preserve accepted large finite values when shifting and rounding; avoid precision loss in the scaled intermediate. | Open |
Twelve other targeted cases passed, including prior regressions, 0.005, 1.005, 2.675, 1e15 and 2e304. S2-2 remains Fixed; S2-3 remains Accepted. Browser/full gate not rerun; receipt-only validator not applicable.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 4 — Codex — 2026-12-30
Scope: diff-r3, latest fixes tail and actual source round2 lines 393-406 executed in Node. Fixes: none.
| ID | Severity | Where | Recheck result | Required fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 / L3-2 | Med | [SEC:rounding]+393–406 | All 18 targeted checks pass: prior regressions, half-up boundaries, carry, large finite values and repeated rounding/Intl formatting. 999999999999999.9 stays unchanged; two posts at 499999999999999.94 display 999,999,999,999,999.90. BigInt operates on bounded decimal strings. | None. | Fixed |
S2-2 remains Fixed; S2-3 remains Accepted. No open security findings. Browser/full gate not rerun; receipt-only validator not applicable because source changed.
CLEAN
