# Tip Calculator — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26 | Model: Codex | Scope: complete source and build tag table.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:constants]+183 through [SEC:events-init]+337; reports/review/tip-calculator-build.md:17 | Build tag table lists risk tags but omits all 14 SEC anchors, so it cannot establish the advertised block read scope. | Add every SEC anchor and its source line to the build tag table. | Open |
Static review: exact P0 CSP at line 25; no network/storage APIs, dynamic code, HTML sinks, regex or user-controlled property keys/selectors.
Input checks: Number conversion, finite checks, money/percentage/party bounds, tax <= bill, and rounding allowlist; fixed-size numeric computation and output.
Node assertions passed: invalid/blank/nonfinite/over-limit inputs, party bounds, tax and percent bounds, rounding allowlist, tax subtraction, splits, both rounding modes, cent display and finite extreme results.
DOM review: textContent/textarea output, associated labels, aria-invalid and status, native button keyboard activation, Enter/Escape wiring, fixed download name and calculated-summary-only clipboard.
Limits and messages use frozen named constants; no prototype-pollution path or ReDoS pattern found. Native numeric controls have value bounds; no application text-size cap, with no growing output or repeated parsing loops.
Browser clipboard, focus, file:// behavior and actual network recording were not run; no browser claims made.
Fixes: none.
Verdict: FAIL 1
