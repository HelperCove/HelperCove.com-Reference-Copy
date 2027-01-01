# Lead review — savings-goal-calculator (batch-37, Step 3 REVIEWER / BLIND_AUDIT)

- Reviewer: Claude Sonnet 5.5, 2027-01-01. Read: brief, spec, build report, page lines 286-620 (Zone 3) plus head/CSP/FAQ grep. Not read: Zone 4 DOM blocks, CSS.
- Tag table check: all 39 `[SEC:]` anchors grep-listed; tag table line numbers (LIMIT 290-297, MSG 303, parsers 350/376/401, DECISION 550, ASSUME 551) are off by 0-1 lines at most, content true. Table does not list `[SEC:]` anchors, only risk tags: OK.
- CSP line equals P0 (`connect-src 'none'`); title and meta description match the spec exactly; 3 FAQ details present.
- Constants, limits, and all 11 validation messages match the spec strings exactly; NOTE string matches the spec note word for word.
- Formulas: future target, starting FV, Fisher real, monthly rate, annuity factor (r<1e-12 -> months), ceil(raw - 1e-9), monthly today, basket and purchasing power, schedule row all match the spec. Monthly = shortfall / factor equals the spec form (algebraic identity), recorded as DECISION.
- Validation order matches test 8: years 0 -> blank message; 81 and 2.5 -> whole-years message; "-5" starting -> `$0.00 or more`.
- Parsers are regex-strict, use Number() on digit strings only, never throw; no eval/new Function; no storage/network seen in the blocks read.

## Findings

| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | [SEC:parse-money] 364 | Goal "-5" or "$-5" reports "Enter an amount greater than $0.00." (spec-correct); no defect, noted only. | none | Accepted |
| L3-2 | Low | [SEC:compute] 551 | Float noise above 2^53 cents at 80 years / 20% / $100M already declared as [ASSUME]; spec allows the range. | none | Accepted |

No High or Medium findings. Zone 4 (DOM, print, copy, theme) was not re-read by this reviewer; the build report Playwright run covers it.
