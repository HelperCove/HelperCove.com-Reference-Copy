# Paint Calculator — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-26 | Scope: src/paint-calculator.html; build tag inventory.
| ID | Severity | Location | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:parse-number]+404-405 | The 32-character limit checks normalized text after trim/comma removal; `parseNumber(",".repeat(100) + "1")` returns 1. The documented raw input cap is bypassed, and normalization scans the entire input before checking length. Current DOM maxlength values mitigate normal UI exposure. | Check the original string length against MAX_NUMBER_CHARS before trim/replacement; retain the normalized numeric checks. | Open |
Verified: exact P0 CSP; all 23 [SEC:] anchors accounted for by the build inventory (events-input occurs twice).
Verified: no network/storage calls, HTML insertion, eval/new Function or user-controlled property writes; fixed field keys and own-property template lookup.
Verified: Number() plus finite checks, bounded numeric regex, ranges/integer checks, feet/square-feet formulas, four quarts per gallon, epsilon rounding, Intl.NumberFormat and bounded finite outputs.
Verified: input labels/error descriptions, native buttons, Enter submit prevention, Escape reset; textContent result/error sinks; click-only plain-text clipboard and fixed text/plain download name with URL revocation.
Validation: 11 Node assertions passed, including malformed inputs, the limit bypass, example/ceiling/quart cases, clamping, bounds, maximum finite outputs and formatting.
Limits: static audit and pure-logic execution only; browser keyboard/clipboard/download behavior remains for QA. No source fixes made.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1
Model: Codex | Date: 2026-12-26 | Scope: fixed [SEC:parse-number] block only (lines 400-410).
| ID | Severity | Location | Recheck result | Required fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Low | [SEC:parse-number]+404-405 | Partial fix: comma-heavy input is rejected, but trim still precedes the length check; `parseNumber(" ".repeat(100) + "1")` returns 1. The original raw-length cap bypass remains for whitespace, and trim scans the full raw input. DOM maxlength continues to mitigate normal UI exposure. | Check String(value).length against MAX_NUMBER_CHARS before trim or comma removal, then retain numeric validation. | Open |
Validation: executed the current parseNumber block in Node with MAX_NUMBER_CHARS=32; 6/7 checks passed (comma regression, 32/33-character boundaries, grouped decimal, Infinity, exponent); whitespace raw-length rejection failed.
Fixes: none. No source edits, browser checks or checks of unrelated blocks. This recheck supersedes the earlier Fixed status for S2-1 / L3-1.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2
Model: Codex | Date: 2026-12-26 | Scope: fixed [SEC:parse-number] block only (lines 400-410).
| ID | Severity | Location | Recheck result | Status |
| --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Low | [SEC:parse-number]+404-406 | Original string length is checked against MAX_NUMBER_CHARS before trim/comma removal; both comma and whitespace padding bypasses are rejected. | Fixed |
Validation: executed the actual source parser and constant in Node; 15/15 focused checks passed, including both regressions, leading/trailing whitespace padding, 32/33-character boundaries, valid grouped decimals/whitespace, invalid/nonfinite forms, blank/null, numeric zero and guard ordering.
Fixes: none. No source edits, browser checks, receipt validation or unrelated block checks. This round supersedes round 1's Open status for S2-1 / L3-1; no remaining findings in the rechecked block.
CLEAN
