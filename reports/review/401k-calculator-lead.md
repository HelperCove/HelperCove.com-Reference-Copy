# Lead review: 401k-calculator (batch-07, Step 3 REVIEWER / BLIND_AUDIT)

Reviewer: Claude Sonnet, 2026-12-26. Read: build report, Zone 3 (lines 416-860). Browser, contrast and layout checks not run (UNVERIFIED).

Notes check: tag table is current. Grep found 25 `[SEC:` anchors, matching the 25 in the build report. JSDoc is present on the functions read. Tag lines 443, 448, 450, 538 and 687 match the code. P0 CSP, storage and network were not re-checked beyond the build report.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute-projection] 672-676 | `growthFactor` uses `(Math.pow(1+rate,n)-1)/rate`. For a tiny positive rate, `1+rate` rounds to 1 or an off-step float, so the factor is wrong (0 or about 10% off) instead of near `n`. Inputs like 0.000000000000001 pass validation. | Use `Math.expm1(n*Math.log1p(rate))/rate`, which is stable. Keep the rate 0 and years 0 branches. | Open |
| L3-2 | Low | [SEC:messages] 463 | `high` text is built as `"..." + "."`, which is needless and fragile. | Make it one literal. Same text. | Open |
| L3-3 | Low | [SEC:compute-projection] 699 | `growth = balance - emp - er` can come out as a tiny negative from rounding. | Not needed after L3-1. Accept. | Open |

Same issue as S2-1 (found independently). Rows 1-7: Design B, contrast and layout UNVERIFIED (no browser here); Security and Big 5 logic read, no other defect found.
