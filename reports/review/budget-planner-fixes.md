# budget-planner — fixes (batch-14, Step 3 FIXER, Claude Sonnet)
Verification: code read only. No shell was available, so `node --check` and the browser smoke were not run.
- S2-1: validateGoal returns an error for a null saved amount; the form handler still maps a blank field to 0. Fixed.
- S2-2: MAX_MONEY_CENTS lowered from 9e13 to 9e10, so 100,000 rows sum to at most 9e15, below 2^53. Amount help text updated. Fixed.
- S2-3: parseCSV rejects text over MAX_CSV_BYTES, keeps at most MAX_CSV_COLUMNS (100) fields per row and stops after IMPORT_CAP + 1 rows. setupMapping shows the guard message. Fixed.
- S2-4 / L3-2: parseBackup adds nested income and categories to the row count. Fixed.
- S2-5 / L3-1 / L3-3: parseBackup requires version === VERSION (new MSG.backupWrongVersion), planned cents >= 0 and real calendar dates through parseDateToISO. Fixed.
- S2-6: csvCell guards formula prefixes after leading whitespace or control characters, and tab/CR/LF starters. Fixed.
No shared-file change needed. Build report tag table checked against 37 anchors: matches.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1, security recheck) — Claude Sonnet
Verification: code read only. No shell was available, so `node --check` and the browser smoke were not run.
- S2-2: confirmImport and the add-transaction handler refuse to grow state.txs past MAX_BACKUP_ROWS (new MSG.txsFull), so cumulative sums stay below 2^53. Fixed.
- S2-3: parseCSV counts UTF-8 bytes before parsing instead of string length; same MSG.csvTooBig. Fixed.
No shared-file change needed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2, security recheck) — Claude Sonnet
Verification: code read only. No shell was available, so `node --check` and the browser smoke were not run.
- S2-2: the add-income and add-category handlers refuse to add when income + category rows across all months reach MAX_BACKUP_ROWS (new MSG.plannedFull), so planned sums stay below 2^53. Fixed.
- S2-3: parseCSV byte counter now counts a valid surrogate pair as 4 bytes and a lone surrogate as 3. Fixed.
No shared-file change needed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 4, security recheck) — Freebuff (lead)
Verification: `node --check` pass; Playwright file:// run on dist/budget-planner.html: restored a backup with 99,998 categories + 1 income (99,999 planned rows), clicked Add starter categories 5 times with renames between clicks; every click was refused with MSG.plannedFull and the row count stayed 99,999. Source diff: `reports/review/budget-planner-diff-r4.md`.
- S2-2: `applyTemplate` click now counts the full batch with new `templateAddCount()` and refuses (MSG.plannedFull) when `plannedRowCount() + willAdd > MAX_BACKUP_ROWS`. The copy-previous-month handler also refuses when the copied plan would pass the cap. All plan-growth paths now share the one cap, so planned sums stay exact (100,000 x 9e10 < 2^53). Fixed.
No shared-file change needed.
