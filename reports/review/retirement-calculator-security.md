# Step 2 SECURITY / BLIND_AUDIT — Retirement Calculator
Date: 2026-12-26; Model: Codex; scope: P0 static security and numeric/DOM review.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Low | [SEC:parse-number]+418–423; [SEC:parse-number]+434–438 | Raw numeric text has no length limit before replacement, regex and Number conversion; each input event processes the entire value. Regexes have no catastrophic backtracking, but work/allocation is unbounded by a named text limit. | Add a named maximum raw input length and MSG error; reject before trimming, replacement or numeric parsing in both parsers. | Open |
| S2-2 | Low | [SEC:parse-money]+456–464; [SEC:parse-rate]+483–491; [SEC:coverage]+616; [SEC:busy-ui]+815; [SEC:export-download]+894 | Validation message fragments, coverage tolerance and timer limits remain inline despite the named messages/limits requirement. | Move validation templates into MSG and tolerance/timer values into named constants. | Open |
Static checks: CSP at line 25 matches the stated P0 profile; all 20 anchors exist (tag-table line offsets drift after parse-number).
Reviewed script: no HTML/eval/Function/document.write sinks, network or storage calls; fixed field keys avoid user-controlled prototype writes.
Number conversion and range checks reject non-finite age values before calculation; money/rates explicitly check finiteness. Percentage /100, monthly x12, inflation discount and Fisher real return are consistent; loops are age-bounded/capped.
Money formatting uses manual US grouping and cent rounding, rather than Intl.NumberFormat; no security issue identified in its bounded numeric output.
Labels, aria-describedby/aria-invalid, native buttons, live status, input handlers and Escape exclusions are wired. Copy is plain text; download uses text/plain Blob and fixed SUMMARY_FILE.
Verification: static review only; browser/runtime checks and repo gate were not run. Fixes: none.
Verdict: FAIL 2
