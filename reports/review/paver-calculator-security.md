# paver-calculator — Step 2 SECURITY / BLIND_AUDIT
Model: Codex · Date: 2026-12-30 · Scope: static review; no fixes.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:events-units]+632–656 | Switching units retains waste and price; the spec Inputs section requires numeric fields to reset to the selected defaults and clear the result. Reproduce: enter waste 20 and price 1, switch to Metric; both remain. | Reset waste to DEFAULT_WASTE and price to blank on unit switch; keep clearing results. | Open |
Checks: all 18 anchors match; exact P0 CSP at line 26; no network/storage, dynamic HTML/code or prototype pollution sinks found.
Parsing: Number plus finite/range checks; linear decimal regexes, no explicit string-length cap; no superlinear regex found. Formula factors, epsilon, volumes and display formatting match the spec by static inspection.
Labels/error descriptions, native keyboard controls, submit/Escape handlers, clipboard text and fixed download name checked; runtime/browser tests not run.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30
- Scope: Step 3 diff and round 1 fixes, [SEC:events-units] 632–660 only; source unchanged.
- S2-1 (Med): Fixed. Isolated Node test of actual loadUnitDefaults/setUnit functions confirms both unit directions restore waste to 5, price to blank and all unit defaults, and call error/result clearing.
- L3-1 (Low, duplicate): Fixed by the same tested change. Invalid unit is ignored. DOM collaborators stubbed; no browser/full-page test run.
- No new findings in the fixed blocks. No receipt-only finding supplied; receipt validator not applicable.
CLEAN
