# Step 2 SECURITY / BLIND_AUDIT — Calorie / TDEE Calculator
Date: 2026-12-26 | Model: Codex | Profile: P0
Scope: complete source, brief facts/rules, builder tag table; no other review files opened.
| ID | Severity | Location | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:messages]+297; [SEC:controller]+820 | Build report tag table lists risk tags but none of the 27 actual [SEC:] anchors, so it cannot establish block read scope. | Publish the complete anchor-to-line mapping in the Step 3 lead/fixes outputs; preserve the builder report. | Open |
Checks: exact supplied P0 CSP at line 27; no automatic network/storage APIs, dynamic code execution or HTML injection sinks found.
DOM: numeric values/messages use textContent; fixed-key objects and allowlisted sex/activity prevent user-controlled prototype writes.
Parsing: Number() plus finite checks, bounded decimal regex, named MAX_INPUT_LEN/LIMITS/MSG; normal form maxlength limits apply.
Math: exact conversion factors, activity multipliers, positive-BMR/target guards, half-up rounding and en-US built-in number formatting checked.
Actions: plain-text clipboard/textarea fallback and Blob export; fixed DOWNLOAD_NAME, object URL revocation; native buttons, labels and Escape wiring reviewed.
Verification: 24 focused Node assertions passed, including worked examples, hostile inputs, prototype-name rejection, conversion and rounding checks.
Limits: browser clipboard/download, accessibility behavior and network observation not run; gate not run.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1
Date: 2026-12-26 | Model: Codex
Scope: S2-1 documentation fix only; source anchor declarations compared with the fixes report map.
| Finding | Location | Verification | Current status |
| --- | --- | --- | --- |
| S2-1 | [SEC:messages]+297; [SEC:controller]+820 | All 27 anchor names, order and exact line numbers match; no omissions or duplicates. | Fixed |
No source edits; no broader audit, browser checks or gate rerun.
CLEAN
