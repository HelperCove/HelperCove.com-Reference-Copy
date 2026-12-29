# percentage-calculator — fixes (Step 3 FIXER, Claude Sonnet, 2026-12-26)
- S2-1 (Med): Fixed. Added MAX_RESULT_PCT = 1e15 and MSG.resultRange; calculateChange and calculateMargin return a field error when the percentage is non-finite or above the limit. Checked by reading only; no shell was available, so node --check and probes did not run (UNVERIFIED).
- L3-1: Accepted. "1e5" is intended and documented.
- L3-2: Accepted. Focus shift in the copy fallback is cosmetic; the status message reports the result.
- L3-3: Accepted. Percent digits are now bounded by MAX_RESULT_PCT.
- Build report tag table: not wrong, only partial (15 tags, 21 anchors). No shared-file change needed.
