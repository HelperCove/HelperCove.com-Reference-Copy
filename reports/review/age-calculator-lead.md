# age-calculator lead review (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)

Written before reading the security report. Method: source read of all 13 `[SEC:]` anchors (Grep-confirmed count matches the build tag table). Nothing was executed: no browser or node in this session. Layout at 320/768/1280 px, contrast, theme toggle and the file:// run are UNVERIFIED (CSS read only).

## Rubric
- CSP: meta equals P0 exactly. No fetch/XHR/storage. textContent only; the one innerHTML mention is not in the text. PASS by source read.
- Big 5: date maths read through (borrow, Jan 31 clamp, Feb 29 on Mar 1, UTC day totals, weeks + remainder, 1800-2200 bounds). No defect found. Execution UNVERIFIED.
- Design B: shell order (skip, head, band, workspace, keep, prose, foot) present. `hue-text` on body. Tokens only, no gradients/shadows/web fonts. Two closed panels and the ledger link are present. Keep block has Download + Inspect. `[data-web-only]` is handled in the web-only anchor. Contrast and sideways scroll UNVERIFIED.
- Notes true: JSDoc on named functions; 13 anchors match code. Tag table lines for the two later [SECURITY] tags are off by 3 (report says 586/664, code is 589/667). This is a report drift, not a code defect.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:render] recalc, line 612-621 | On first load, with an empty birth date, the page shows "Enter a date of birth." and the red status "Enter valid dates..." before the user acts. | Would need a message change; messages must stay. | Open |
| L3-2 | Low | markup line 167 | Results card is `aria-live="polite"` and the status region also announces, so screen readers may read results twice per keystroke. | Remove the card aria-live, or accept. | Open |
| L3-3 | Low | [SEC:events-controls] line 719 | Escape resets the form from anywhere, even inside the date picker (already in the build notes). | Keep: brief says keep shortcuts. | Open |
| L3-4 | Low | [SEC:render] lines 548, 576, 660 | Three tiny inline callbacks have no own JSDoc (parent function documents them). | Cosmetic. | Open |

No High or Medium findings.
