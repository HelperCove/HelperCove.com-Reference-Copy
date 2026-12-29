# Step 2 SECURITY / BLIND_AUDIT — investment-calculator
Model: Codex | Date: 2026-12-26 | Source unchanged; fixes: none.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:compute-goal]+530–534 | Accepted annual return 0.000000000000001%, starting 0, goal 100000, 10 years yields growthFactor=1 and annuity=0; valid projection fails with Numbers are too large. Cancellation also distorts nearby tiny rates. | Compute the annuity with stable log1p/expm1 arithmetic and retain the zero-rate branch; verify tiny positive rates converge to goal/months. | Open |
| S2-2 | Low | [SEC:parse-number]+403–423; [SEC:events-input]+1037–1039 | No raw-text length limit or input maxlength: every keystroke/paste scans and copies arbitrarily long strings before numeric bounds apply. Numeric value caps do not bound input size. | Add a named raw-input length cap and MSG error before trim/replace/regex, with matching maxlength on numeric fields. | Open |
Checks: P0 CSP at line 25; all 24 anchors match the build table; Number and finite checks, bounded projection loops, unit conversions, Intl formatting, fixed plain-text download, text-only DOM output, fixed-key object access, labels/ARIA and native keyboard handlers reviewed.
No eval/new Function, HTML injection sinks, automatic network APIs, storage APIs, or prototype merges found. Decimal regexes have no nested ambiguous repetition; missing text-size bound is S2-2.
Verification: local arithmetic reproduced S2-1 (monthly rate 8.33333333333333e-19, growth factor 1, annuity 0; zero-rate limit 833.333333333333/month). Static review only; browser/clipboard checks not rerun.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 (Codex, 2026-12-26)
Scope: Step 3 diff and current [SEC:compute-goal] lines 516–536 only; round 1 fixes reviewed. No source edits.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:compute-goal]+533 | Current source uses expm1(n*log1p(i))/i; tiny annual rate 0.000000000000001% returns 833.333333333333/month for goal 100000 over 120 months. | Fixed |
Verification: 20 targeted Node arithmetic checks passed on the inspected function: zero/tiny rates, principal, beginning/end timing, forward projections at 1e-12%, 1e-9%, 0.01%, 6%, 30%, covered goals and zero goal. The first test run used an incorrect expectation for a goal already covered by principal growth at 30%; correcting that expectation passed without source changes.
S2-2 remains Accepted per Step 3; no fix or changed block to recheck. No new findings in scope. Browser, clipboard, network and full-suite checks were not rerun.
CLEAN
