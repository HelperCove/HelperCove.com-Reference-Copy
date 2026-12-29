# Budget Planner — Step 2 SECURITY / BLIND_AUDIT
Static review of all 37 listed SEC anchors; targeted Node checks of Zone 3 functions. No browser smoke rerun.
CSP meta L25 matches stated P0; no network/storage APIs or HTML/eval sinks found. User strings use text nodes; maps avoid prototype-key writes. Labels, tab arrows, Escape and fixed download-name patterns reviewed.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:goals]+1163; [SEC:events-year]+2318 | Saved amount `abc` parses to null but validateGoal substitutes 0 and returns no errors; null is stored as saved cents. | Reject null/noninteger saved amounts with MSG; default only an actually blank field to zero. | Open |
| S2-2 | Med | [SEC:budget-math]+1039-1045,1115-1123 | Individually valid amounts overflow safe integer totals: 101 amounts of 9e13 cents plus 1 cent yields 9090000000000000 instead of 9090000000000001. | Enforce safe aggregate bounds on every mutation/import or sum and format with exact integer arithmetic; add named limit/message. | Open |
| S2-3 | Med | [SEC:csv-parse]+775-800; [SEC:import-ui]+1828-1830 | Pasted CSV has no size guard; parser accepts 8388609 characters, and row cap is checked only after full allocation. Wide headers also create unbounded mapping options. | Check named byte/column/row bounds before and during parsing, for both pasted and file data; report via MSG. | Open |
| S2-4 | Med | [SEC:backup]+1218-1223 | MAX_BACKUP_ROWS counts top-level budgets but omits income/categories; one budget with 100001 income rows is accepted and rendered despite the 100000-row cap. | Include nested rows in the bounded count before mapping/rendering; use MSG.backupTooMany. | Open |
| S2-5 | Med | [SEC:backup]+1215-1240 | Backup accepts version 999, negative planned cents, and date 2026-99-99 when month is 2026-01; it then derives invalid month 2026-99. | Validate VERSION, nonnegative planned cents, real calendar dates and consistent month/date using shared validators before replacement. | Open |
| S2-6 | Med | [SEC:csv-export]+935-938; [SEC:backup]+1230-1231 | csvCell leaves a leading tab plus =1+1 unchanged; backup text preserves the tab, bypassing the advertised spreadsheet formula guard on export. | Guard leading control/whitespace formula prefixes and tab/CR/LF starters before CSV escaping; verify backup-to-export cases. | Open |
Fixes: none. Checks reproduced all six findings locally; spreadsheet execution and browser UI were not run.
Verdict: FAIL 6

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
Scoped Node checks and fixed-block review; no source changes or browser rerun.
| ID | Severity | Where | Recheck result | Fix / next action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:goals]+1159-1170 | Null saved amount rejected; zero accepted. | Verified. | Fixed |
| S2-2 | Med | [SEC:constants]+438; [SEC:budget-math] | 3 permitted 50000-row imports at 9e10 cents plus 1 cent loses the cent: 13500000000000000 vs 13500000000000001. MAX_BACKUP_ROWS bounds one restore, not cumulative state. | Enforce cumulative safe aggregate bounds on all mutations/imports, or use exact integer totals. | Open |
| S2-3 | Med | [SEC:csv-parse]+779 | ASCII oversize, row and column caps pass; 3145728 CJK characters are 9437184 UTF-8 bytes and are accepted without errors. | Measure bytes for the 8 MiB pasted/file limit before parsing; retain bounded allocation and MSG errors. | Open |
| S2-4 / L3-2 | Med | [SEC:backup]+1220-1224 | 100001 nested income rows rejected. | Verified. | Fixed |
| S2-5 / L3-1 / L3-3 | Med / Med / Low | [SEC:backup]+1218-1248 | Version 999 rejected; negative planned cents and impossible calendar dates dropped. | Verified; month derived from validated date. | Fixed |
| S2-6 | Med | [SEC:csv-export]+937-942 | Tab/space/CR/LF/NUL formula prefixes guarded. | Verified at function level; spreadsheet execution not run. | Fixed |
Fixes: none. Receipt-only condition not applicable. Next blocker: round 2 fixes for S2-2 and S2-3.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-27
Scoped actual-function Node checks with DOM stubs; source unchanged. Step 3 diff remains the earlier diff; current fix blocks located from latest fixes and source matches.
| ID | Severity | Where | Recheck result | Fix / next action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-2 | Med | [SEC:import-ui]+1963; [SEC:events-transactions]+2186; [SEC:events-budget]+2077 | Transaction caps pass. Planned-income pushes remain unbounded: valid 99999-row restored plan + 82 maximum manual entries + 1 cent yields 9007290000000000; exact total is 9007290000000001. | Bound all planned aggregates/mutations across months, or use exact integer sums and formatting. | Open |
| S2-3 | Med | [SEC:csv-parse]+780-782 | CJK and paired-surrogate checks pass; 3145728 lone high surrogates encode to 9437184 UTF-8 bytes but are accepted because each is counted as 2 bytes instead of 3. | Count lone surrogates as 3 bytes and valid pairs as 4, using bounded UTF-8 counting. | Open |
Fixes: none. Fix Log #24/#25 records current Open status. Browser and receipt validator not run (source security fixes, not receipt-only).
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-27
Scoped actual-function Node checks with DOM stubs; source unchanged. Requested Step 3 diff still shows earlier edits; current fixed blocks located from latest fixes/source matches.
| ID | Severity | Where | Recheck result | Fix / next action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-2 | Med | [SEC:events-budget]+2063-2073; [SEC:budget-math] applyTemplate / summaryForMonth | Manual caps pass; template click skips plannedRowsFull. Valid 99999-category plan + four renamed starter batches produces 100107 rows. Set first 81 added rows to maximum and one other to 1 cent: actual total 9007200000000000 vs exact 9007200000000001. | Bound full starter-template batches and all other plan-growth paths before mutation; test subsequent amount edits. | Open |
| S2-3 | Med | [SEC:csv-parse]+781-783 | ASCII/CJK/paired-surrogate/lone-high/lone-low/mixed UTF-8 boundary cases pass against actual encoded byte counts; ordinary CSV still parses. | Verified. | Fixed |
Fixes: none. Fix Log #28/#29 records current status. Browser and receipt validator not run (source security fixes, not receipt-only).
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 4 — Codex — 2026-12-27
Scoped actual-source Node checks with DOM stubs, using round 4 diff and fixes only; no source changes.
| ID | Severity | Where | Recheck result | Fix / next action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-2 | Med | [SEC:budget-math]+998; [SEC:state]+1299; [SEC:events-toolbar]+2059-2064; [SEC:events-budget]+2101-2114 | Template batches rejected atomically at 99999; exact fit at 100000 accepted; rename/refill and manual additions at cap rejected. Month-copy exact fit accepted, overflow refused without target mutation. Global multi-month counts and duplicate-name counts verified; maximum aggregate matches exact BigInt reference. | Verified; continue to Step 8 PR review. | Fixed |
Fixes: none. Fix Log #31 records current Fixed status. Earlier closed findings unchanged; browser/full gate not rerun; receipt validator not applicable.
CLEAN
