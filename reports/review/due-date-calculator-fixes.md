# Fixes: due-date-calculator (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
- S2-1 (Low): `legacyCopy` ([SEC:copy]) now creates `ta` outside `try` and calls `ta.remove()` in `finally`. Checked by re-reading the block; no browser run. Fixed.
- L3-1 (Low): status line may outlive a changed input. It only confirms a Copy or Download, and the next action or Reset replaces it. Accepted.
- L3-2 (Low): withdrawn. The length cap before the anchored regex is correct, so no change is needed.
- Build report tag table: correct, all 17 anchors match.
