# Cooking Converter — Step 2 SECURITY / BLIND_AUDIT
Model: Codex · Date: 2027-01-01 · Static review only; no browser/runtime claims.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:parse-density]+497; [SEC:constants]+344 | The invented 40-character density limit rejects valid positive finite densities: `1.` followed by 39 zeros is 41 characters and represents 1, but returns densityNaN. The spec sets only the amount limit (80), and requires density > 0. | Remove the unsupported density rejection or obtain a spec change; preserve finite and positive checks. Verify that example converts 1 US cup to 1 g. | Open |
| S2-2 | Low | [SEC:parse-amount]+453 | `[ -]+` accepts malformed mixed numbers such as `1--1/2` and `1 - 1/2` as 1.5; the spec names a space or a hyphen separator. | Restrict the separator to the specified forms; verify both named valid forms and reject the malformed examples with MSG.badNumber. | Open |
Static checks: all 17 SEC anchors match the tag table; CSP matches the stated P0 directive string with connect-src 'none'.
Reviewed named logic/controller blocks: Number conversions, finite checks, exact factors, formatting, bounded regexes, static lookup writes, textContent/DOM rendering, clipboard fallback, mode/reset/swap/keyboard/theme wiring.
No network/storage calls or executable HTML sinks found; download filename is fixed. Lookup writes use static keys; no user-controlled prototype mutation found.
Labels/status hooks inspected by targeted search. Full visual/accessibility verification and runtime CSP/network checks remain for later steps.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — Round 1 — Codex — 2027-01-01
- Scope: Step 3 diff, round 1 fixes, changed parse-amount / parse-density blocks only; source unchanged.
- Node executed actual source lines 432–503 with MAX_AMOUNT_CHARS=80 and symbolic MSG fixtures; no files created for testing.
| Finding | Current status | Evidence |
| :--- | :--- | :--- |
| S2-1 / L3-1 | Open (Med) | [SEC:parse-density]+495 and density markup 186 still impose an unsupported 80-character density cap. `1.` + 39 zeros => value 1; `1.` + 79 zeros => densityNaN, although Number(input)=1. The amount limit does not authorize a density limit. Remove that restriction or change the authoritative spec. |
| S2-2 / L3-4 | Fixed | [SEC:parse-amount]+452: `1 1/2` and `1-1/2` => 1.5; `1--1/2` and `1 - 1/2` => badNumber. |
- Regression: `2 1/2` => 2.5; `0` => 0; `-1` => negative; `1/0` => zeroDen; `abc` => badNumber; blank => blank. Error names refer to the source MSG keys.
- No receipt-only finding; receipt validation not applicable. Browser/network/other blocks were not re-audited.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — Round 2 — Codex — 2027-01-01
- Scope: S2-1 / L3-1 only; r1 diff read first. Source unchanged by recheck.
- Fixed: [SEC:parse-density]+492–501 no longer limits text length; density input line 186 has no maxlength. Amount parser still enforces MAX_AMOUNT_CHARS=80 at line 445.
- Node executed actual density parser lines 484–502 with symbolic MSG fixtures: 9/9 assertions passed. 41-, 81- and 502-character `1.000...` => value 1; `125` => 125; `0`, `-1`, blank => densityZero; `abc`, `1e400` => densityNaN.
- S2-1 / L3-1: Fixed. S2-2 / L3-4 remains Fixed from round 1; unchanged block not retested. No open security finding remains.
- No test files created. Receipt-only validation condition not applicable; broader browser/network checks not repeated.
CLEAN
