# hvac-btu-room-load-estimator — Step 3 fixes (Claude Sonnet, 2026-12-30)

- S2-1 (Low): moved the over-capacity message, the over-size summary text, "Check the fields marked in red." and the copy-no-result text into MSG (overSize, overSizeShort, fixFields, copyNoResult); call sites use MSG. Text is identical. Checked by re-reading the edits. Fixed.
- L3-1 (Low): Escape reset kept. The build report and the events comment name it, the spec lists no shortcut, and nothing leaves the page. Accepted.
- L3-2 (Low): empty-note wording after a unit switch kept; the status line says to press Calculate. Accepted.
- Shared files: none needed.
- Note: the Step 2 report says 19 [SEC:] anchors; a grep finds 18, matching the build tag table.
