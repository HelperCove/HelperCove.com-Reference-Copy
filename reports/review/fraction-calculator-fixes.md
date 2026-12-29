# Fixes — fraction-calculator (batch-17, Step 3 FIXER)

- L3-1 / S2-1 (Low): line 382 now uses `DIGITS_RE.test(rawDen) && rawDen.charAt(0) === "-"`, so the limit follows MAX_DIGITS. Checked by code read only (same result for -1 to -999999; "-" alone still gives the invalid-denominator message). Fixed.
- L3-2 (Low): Escape reset kept as the shared HelperCove shortcut from the template. Accepted.
- Note (security report): build report tag table omits all 18 [SEC:] anchors. Builder report not edited per brief; anchors verified in code by Grep. No shared change needed.
