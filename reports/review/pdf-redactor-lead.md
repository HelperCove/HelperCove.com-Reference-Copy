# pdf-redactor — Step 3 lead review (blind, 2026-12-31)

Read: brief, spec, build report tag table, page blocks constants/messages/geometry (391-657), state (661-687), file-load (802-930), drawBoxesOn (1124), triggerDownload (1632), export (1644-1710), head (26-28), FAQ headings. Security report not opened yet when this was written.

Tag table: lists all 14 `[SEC:]` anchors found by Grep (lines 392, 425, 449, 661, 665, 789, 802, 1644, 1712, 1783, 1806, 1898, 1944, 1961). Table is correct.

Spec check (no live copy):
- Test cases 1-8 traced by hand against the code: all match (case 4 gives 0.212 − 0.2 = 0.012; case 3 gives 0.9; case 7 gives 1.5 KB / 1 MB / 0 B).
- Constants EXPORT_SCALE 3.0, EXPORT_MAX_DIM 4500, JPEG 0.92, MIN_BOX_SIZE 0.012, MAX_BASE_NAME 120: match.
- Messages: all spec strings present in MSG, word for word.
- Export: updateMetadata:false, per page render, outward floor/ceil paint, JPEG, full-bleed at original points, page.cleanup, yield 10 ms: match.
- CSP is P0 (connect-src 'none'); title and meta description match the spec; three FAQ headings match.
- No innerHTML, outerHTML, document.write, eval, new Function, storage or fetch call outside the inlined engines.

Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:file-load] line 885 | Dead statement `$("pendingPw") ? null : null;` (no such id, does nothing, misleads readers) | Delete the line | Open |
| L3-2 | Low | [SEC:geometry] formatBytes line 616 | A value like 9.97 KB prints "10.0 KB" (toFixed rounds up to 10) | Accept: cosmetic, outside spec cases | Open |

No High or Medium findings. Not run: browser tests (not in scope for this step; build report records them).
