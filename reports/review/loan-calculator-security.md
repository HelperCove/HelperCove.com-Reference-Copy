# Loan Calculator — Step 2 SECURITY / BLIND_AUDIT

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-number]+439; [SEC:controller]+546 | Unbounded field strings reach a quadratic-backtracking numeric regex; a pasted digit run followed by x can stall calculation on the UI thread. No maxlength or parser length guard exists. | Replace the overlapping digit quantifiers with a linear-time numeric check and add a named input-length limit checked before regex work, preserving specified number syntax and messages. | Open |

Evidence: isolated exact regex in Node rejected 5,000 / 10,000 / 20,000 digits plus x in 29 / 113 / 468 ms, showing quadratic growth.
Static review: all 18 SEC anchors match the tag table; P0 CSP with connect-src none; no network/storage/evaluation APIs, dynamic HTML sinks or prototype writes. Labels, aria wiring, keyboard handlers, fixed download name, defaults, limits, messages, formulas and display formatting inspected against the spec. No browser smoke or full suite run.
Fixes: none.
Verdict: FAIL 1
