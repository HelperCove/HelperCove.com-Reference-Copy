# percentage-calculator — Step 3 lead findings (BLIND_AUDIT, Claude Sonnet, 2026-12-26)
Scope read: [SEC:constants] through [SEC:summary] (385-717), [SEC:copy], [SEC:download] (1044-1151). Not read: render, events, theme, web-only, HTML/CSS. Design B visual checks were not run (UNVERIFIED).
Tag table: lists 15 tags; page has 21 [SEC:] anchors, all present in code. The table only lists tagged lines, so the table is not wrong, just partial.

Verified clean
- parseNumber: length cap, strict regex, Number(), isFinite; never throws. "1e400" becomes Infinity and is rejected as bad.
- No eval/new Function/innerHTML in the blocks read. Download name is fixed (MSG.sum.file). Limits and messages are in constants/MSG.
- Formulas match the notes: change uses |A| base, discount is price*(1-d/100), margin divides by price, markup by cost.
- round2 never returns -0; Intl formats are built once.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| L3-1 | Low | [SEC:parse-number] 480 | Hex/inf are rejected, but "1e5" is accepted in number fields; JSDoc EDGE lists it correctly. No defect, noted for QA. | none | Accepted |
| L3-2 | Low | [SEC:copy] 1088 | fallbackCopy calls area.select(), which moves focus off the Copy button; focus is not restored. | restore focus to the previously active element | Accepted (polish, keyboard users keep their place via the status message) |
| L3-3 | Low | [SEC:format] 616 | JSDoc says values up to 1e15 stay exact; a tiny A with B=1e12 gives a percent above 1e20 that Intl prints in full digits. Valid but long. | none | Accepted (wraps on screen per EDGE note) |

No High or Medium findings from the blocks read.
