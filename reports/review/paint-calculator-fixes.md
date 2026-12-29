# Fixes: paint-calculator (batch-06, Step 3 FIXER / DEPENDENT_REVIEW)

Claude Sonnet, 2026-12-26. Only `src/paint-calculator.html` edited.

- S2-1 / L3-1 (Low): `parseNumber` now checks the trimmed raw length against MAX_NUMBER_CHARS before removing commas, so `",".repeat(100) + "1"` is rejected. Verified by reading the edited block (lines 404-408); the [SEC:parse-number] anchor and JSDoc stay true. No browser or Node run. Fixed.
- L3-2 (Low): message says "350-400" while the warning range is 300-450. Copied from the live tool; soft warning only. Accepted.
- L3-3 (Low): Escape resets all fields with no undo. Kept feature named in the build report. Accepted.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1)
- S2-1 / L3-1 (Low): `parseNumber` now checks `String(value).length` against MAX_NUMBER_CHARS before trim and comma removal (lines 404-406), so `" ".repeat(100) + "1"` is rejected; numeric checks kept. Verified by reading the edited block only; no run. Fixed.
- Receipt: `reports/paint-calculator.json` steps.3_lead_fix `FIXED 3` failed the pattern; now `OK FIXED 3`, with 6_fix `OK FIXED 1` and 7_recheck `FAIL 1` to match the ledger. Fixed.
- No shared change needed; line count unchanged.

Note: the edit shifts later line numbers by +2 from line 406. The build report tag table lines 584, 589, 728, 756, 858 and 890 are now 586, 591, 730, 758, 860 and 892 (the [SECURITY] tag at 403 is unchanged). Build report left unedited as instructed.
