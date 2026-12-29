# Split PDF — Step 3 lead review (BLIND_AUDIT, Claude Sonnet, 2026-12-27)

Scope: Zone 3 (273-578) and Zone 4 (580-1083) read in full. Tag table checked: all 24 `[SEC:]` anchors from Grep match the build report's anchor table; the 7 risk tags sit on the lines listed. Zone 1/2 (CSS, markup, CSP) not re-read; Design B contrast and 320/768/1280 layout not measured here (builder ran the scroll checks; contrast is UNVERIFIED).

Rubric: JSDoc present on every function incl. nested helpers; anchors true; one MSG object; textContent only (no innerHTML/eval/document.write found in Z3/Z4); no storage, no fetch; file bytes reach pdf-lib only after type, size, empty, header checks; size checked before arrayBuffer(); output names sanitized; blob URL revoked.

| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | [SEC:errors] 440-447, [SEC:render-queue] 847 | `explainPdfError` always returns text, so `MSG.errSaveFailed` in `runWithBusy` is dead; a failed split (e.g. out of memory) shows "damaged" text. | Use `MSG.errSaveFailed` for split-time errors except encryption. | Open |
| L3-2 | Low | [SEC:errors] 444 | `MSG.errEmptyFile("That file")` reads `"That file" is empty.` (quotes around a generic phrase). | Cosmetic; keep. | Open |
| L3-3 | Low | [SEC:events-select] 972-983 | While the range box shows an error, the grid keeps the last valid selection highlighted. Buttons are disabled and the hint says to fix the range, so no wrong output. | Keep (same as live tool). | Open |
| L3-4 | Low | [SEC:file-load] 772 + 778 | Page count parse plus a second parse per job (builder's `[IMPROVE]`); memory on very large PDFs unmeasured. | Accept; note for QA. | Open |

No High or Medium findings. No bug that changes output bytes or file names.
