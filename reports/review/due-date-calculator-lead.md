# Lead review: due-date-calculator (batch-08 Step 3, REVIEWER / BLIND_AUDIT)
Reviewer: Claude Sonnet (effort low), 2026-12-26. Read: build report, lines 286-1000 of src/due-date-calculator.html (Zone 3 and Zone 4 JS). Markup/CSS not re-read; no browser run.

## Checks
- Anchors: Grep found 17 `[SEC:]` anchors; all match the build tag table lines (289...988). Table is correct.
- Rubric 1-7 (code side): no innerHTML/outerHTML/document.write/eval/new Function; output via textContent; no storage or network; fixed TEXT_NAME; limits in named constants; every function has JSDoc.
- Formulas: EDD = LMP + 280 + (cycle - 28), conception + 266, GA from conception + 14, trimesters at 14w and 28w, overdue > 294. UTC day math, strict date regex after a length cap, cycle digits-only 1-2 chars. Matches ACOG 700 and the build report.
- Design B (markup, contrast, 320/768/1280 px, saved copy): UNVERIFIED here, not read or run.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Low | [SEC:events-input] 791 | Status line ("Results copied.") stays after the inputs change, so it can describe an older result. | None needed for a Copy/Download confirmation; the next Copy replaces it and Reset clears it. | Open |
| L3-2 | Low | [SEC:parse-date] 375 | Withdrawn: the 16-char cap runs before the anchored regex, so longer text fails and nothing is wrongly accepted. | None. | Withdrawn |

No High or Medium findings.
