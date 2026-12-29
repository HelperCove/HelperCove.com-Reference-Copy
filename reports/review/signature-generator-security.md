# Signature Generator — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26 | Model: Codex | Fixes: none
Scope: All 35 build-table anchors; CSP and markup sink/label search. No network requests or source edits.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:events-draw]+1013-1020 | Pointerdown checks only MAX_STROKES and appends a point even at MAX_POINTS; repeated new strokes exceed the 12,000-point limit (overshoot remains bounded by 200 strokes). | Before mutating stroke state, reject when pointCount >= MAX_POINTS and show MSG.limitHit. | Open |
Verification: Isolated execution of the actual pointerdown handler with canvas/render stubs at pointCount=12000 produced 12001.
Static checks: P0 CSP exact; no network/storage APIs, HTML injection sinks, eval/new Function or prototype writes found; regexes are simple and input lengths bounded.
Numeric checks: Number conversion plus finite checks/finite size allowlist on UI inputs; 2x export, canvas bounds, rounding and fixed safe PNG name verified by code inspection; Intl.NumberFormat not used.
Controls: input labels, aria-pressed and native button keyboard activation wired; Escape preserves field editing. Clipboard uses plain text; export uses locally generated PNG URLs.
Limitations: Browser behavior and runtime zero-network were not independently exercised; remaining rubric values UNVERIFIED.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 (Codex, 2026-12-26)
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:events-draw]+1013-1020 | Point cap now checked before stroke mutation; rejection shows MSG.limitHit. | Fixed |
Verification: actual handler (1009-1025), stubbed canvas/render; four boundary cases passed: 12000/12001 points rejected unchanged with limit message; 11999 accepted to 12000; 200 strokes rejected unchanged with limit message.
Scope: only the changed security block; L3-1/L3-2 unchanged and previously Accepted. No source edits, browser run, network requests, or receipt-only fix to verify.
CLEAN
