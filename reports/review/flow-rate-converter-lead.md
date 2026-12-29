# Lead review — flow-rate-converter (batch-18 Step 3, Sonnet, effort low)

Scope: Zone 3 (lines 346-652) and events block (919-1014) read in full; render/copy/theme/web-only blocks not re-read. Tag table lists all 17 [SEC:] anchors (Grep matches lines 346-1065).

## Rubric
- Parse: trim, 64-char cap, anchored pattern before Number(), finite checks, overflow/underflow codes. PASS.
- Formulas: 13 factors via m3/s, direct-ratio retry for tiny values, -0 normalised. PASS.
- Formatting: Auto 12/10 digits, scientific limits, fixed 0-10, 1e21 switch. PASS.
- Safety: no eval/new Function/innerHTML seen in read blocks; MSG object single; constants named. PASS.
- JSDoc/tags: every function in the read blocks has JSDoc; anchors match the build report. PASS.
- Design B visual checks (contrast, 320/768/1280, saved copy): not re-run here; builder reports Playwright pass. UNVERIFIED by me.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | [SEC:events] 1000 | Escape anywhere on the page runs Reset, so it also wipes the input when a select list is open or focus is elsewhere. | None; documented, kept by brief ("keep shortcuts"). | Accepted |

No High or Medium findings.
