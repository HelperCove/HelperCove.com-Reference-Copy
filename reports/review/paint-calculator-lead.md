# Lead review: paint-calculator (batch-06, Step 3 REVIEWER / BLIND_AUDIT)

Reviewer: Claude Sonnet, 2026-12-26. Read: build report, Zone 3 and Zone 4 of `src/paint-calculator.html` (lines 306-1035). Security report not opened yet when this was written.

## Checks
- Tag table: all 7 listed line numbers match the code (403, 584, 589, 728, 756, 858, 890). Grep `\[SEC:` finds 23 anchors, matching the build report (events-input appears twice, as listed).
- JSDoc: every named function has a header; anchors match the code they sit on.
- No eval, new Function, innerHTML, outerHTML, document.write; no network, storage or timers. All output uses textContent.
- Formulas: walls = 2(L+W)H, openings clamp at 0, optional ceiling, quart round-up with 1e-9 epsilon, cost on exact gallons. Worked example in the build report agrees with the code by reading.
- Inputs: read with `parseNumber` (regex, Number, isFinite). Counts and coats need integers. Limits are named constants.
- Not checked (no browser): Design B look, contrast, 320/768/1280 layout, file:// run. Marked UNVERIFIED.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:parse-number] 404-405 | The 32-char cap is tested after trim and comma removal, so a long string of commas passes the cap before the regex. Comment at 403 says the cap comes first. | Test trimmed length before removing commas. | Open |
| L3-2 | Low | [SEC:messages] 354 | `coverageOutside` says "typical 350-400" but the warning fires outside 300-450. | Accept: wording copies the live tool; range is a soft warning. | Open |
| L3-3 | Low | [SEC:events-actions] 961 | Escape anywhere resets all fields, no undo. | Accept: kept feature, listed in the build report. | Open |

No High or Medium findings.
