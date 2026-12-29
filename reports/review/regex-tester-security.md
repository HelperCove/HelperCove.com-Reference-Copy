# Regex Tester — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26 | Model: Codex | Profile: P0
Scope: all 20 listed SEC anchors; targeted CSP, sink and input-markup searches; no network requests.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute]+482,488,501 | User regex executes synchronously on the UI thread; length and match caps cannot bound one exec/replace call, allowing a frozen tab during live edits. | Use execution with an enforceable work bound compatible with P0, or restrict unsupported patterns before execution; debounce and length caps alone are insufficient. | Open |
| S2-2 | Med | [SEC:compute]+501 | Global replacement bypasses MAX_MATCHES and has no output cap; allowed suffix tokens can expand a 20,000-character input into about 40 billion UTF-16 units, risking allocation failure or tab exhaustion. | Enforce a named output budget while constructing replacement output incrementally; stop with a named MSG before allocating beyond the budget. | Open |
Evidence S2-1: isolated Node RegExp test of `(a+)+$` against 40 a characters plus ! exceeded a 250 ms VM timeout; no page freeze test performed.
Evidence S2-2: arithmetic only, no allocation: `(?:)` with g and 200 suffix tokens (400-character replacement) yields 40,002,020,000 units on 20,000 characters.
Static checks: CSP matches supplied P0 declaration; no network/storage API or HTML-string/dynamic-code sinks found; user results use text nodes/textContent.
Flags use a null-prototype map and fixed keys; no user-controlled object merge found. No numeric inputs/unit formulas; finite count formatting checked.
Copy uses plain text; download uses text/plain, a fixed filename and revoked blob URL. Labels, live regions and keyboard listeners checked statically; runtime a11y/theme not run.
Limits and main messages are named constants. All 20 SEC anchors match the build report list.
Fixes: none. Step 3 must resolve the two open findings.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
- Scope: Step 3 diff, fixes tail, S2-2 budget/helper/error-render blocks; S2-1 existing acceptance reviewed. No source edits.
| Finding | Where | Recheck | Current status |
|---|---|---|---|
| S2-2 | [SEC:compute]+460-517,579-581; [SEC:render]+1078-1082 | Expansion throws OUTPUT_LIMIT; error text displayed and Copy preview disabled; 120 token parity cases passed in isolated Node tests. | Fixed |
| S2-1 | [SEC:compute]+519-520 | Unchanged main-thread regex risk remains documented; Step 3/5 acceptance retained, not claimed fixed. | Accepted |
- Boundary: 199,000 units accepted; 200,000-unit output rejected because original input also counts. Budget is conservative but bounds expansion.
- Tests used extracted changed functions and DOM stubs, with timeouts; no browser/full audit rerun, no large output allocated. No receipt-only fix present.
- No new or reopened security findings within this scope. Next: Step 8 PR review.
CLEAN
