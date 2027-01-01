# net-worth-tracker — Step 3 fixes (FIXER / DEPENDENT_REVIEW), Sonnet, 2027-01-01

Node check ran on Zone 3 of the changed page (temp script outside the repo).

- S2-1 Fixed: new `MAX_TOTAL_CENTS` (half of Number.MAX_SAFE_INTEGER) and `sumAbsCents`; `validateSnapshot` adds `Amount is too large.` when a month's summed absolute cents exceed it; `parseBackup` drops such months. Per-item limit (1e15) unchanged. Result: 10 x 1e15 + 1 cent on save -> ["Amount is too large."]; 4 x 1e15 on save -> [] and totalAssets of 4 x 1e15 + 1 = 4000000000000001 exact (true); import of 10 x 1e15 -> "The backup file has no valid monthly snapshots."
- S2-2 Fixed: `sanitizeImportedItem` now drops labels over 60 chars. Result: 61-char label -> null; 60-char label -> accepted; import of a lone 61-char item -> "The backup file has no valid monthly snapshots."
- S2-3 Accepted: tag table scope is report wording, not a source defect. Lead grep found 61 `[SEC:` anchors before the fix (62 now, with the new `[SEC:sum-abs]`); all blocks were readable by range. Build report not edited.
- L3-1 Fixed: CHART_COLORS purple `#6d4bd8` -> `#7a5b00`.
- L3-2 Fixed: leftover donut arc now uses the last row colour.
- L3-3 Fixed: `MSG.loadedPrefix` added and used in `onMonthChange`.
- L3-4, L3-5, L3-6 Accepted: see lead report.
- Spec cases re-run after the change: case 10 `{}` -> "This is not a Net Worth Tracker backup file."; valid one-snapshot import -> ok true.
- Not run: browser, contrast and 320/768/1280 checks (UNVERIFIED). Temp script `nwt-check.js` could not be deleted by this session (outside allowed folders); it sits in the user Temp folder.
- Shared-file needs: none.

## Step 6 round 1 (2027-01-01)

- S2-1 Fixed: removed MAX_TOTAL_CENTS, sumAbsCents and both checks; per-item 1e15 and 200-item limits unchanged. summarizeSnapshot sums in BigInt (`toBigCents` added; formatCents and centsToDecimalString accept BigInt); chart converts to Number for drawing only. Node results: ten 1e15 + 1 cent -> totalAssets 10000000000000001 (exact, true), net $100,000,000,000,000.01, CSV 100000000000000.01; change vs a 1e15 month -> -9000000000000001 = -$90,000,000,000,000.01; 200 x 1e15 -> $2,000,000,000,000,000.00, percent 100; small values: 350000 -> $3,500.00, -2500 -> -$25.00, +2500 with sign -> +$25.00, CSV -25.00, NaN -> $0.00.
- Q5-1 Fixed: 3 FAQs added to Zone 2 `.prose`.
- Not run: browser checks (UNVERIFIED). Temp script nwt-r1.js stays in the user Temp folder (delete needed approval).
- Shared-file needs: none.
