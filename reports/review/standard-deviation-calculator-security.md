# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-02

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:format]+356-357; [SEC:formula]+384-388 | Formula operands are rounded to 6 dp instead of preserving the input numbers required by the spec. Node reproduction: input `0.0000001, 0.0000002` displays `Mean: μ = (0 + 0) / 2 = 0`, misrepresenting both supplied values. | Preserve full parsed numeric values in substituted input terms; apply the specified rounding to result displays only. | Open |

Static checks: exact P0 CSP at L25; all 16 SEC anchors match the tag table; no network/storage or executable HTML sinks found. User output uses textContent; clipboard is user-triggered; download name is fixed.
Parsing: strict spec regex, Number conversion and finite checks; token-length check precedes regex; dataset/value bounds enforced; no prototype mutation. Raw input is split before the count check (allocation scales with pasted text).
Math: two-pass variance, population/sample denominators, default data, empty/single-value states and named limits/messages reviewed. Labels and native button/keyboard wiring reviewed statically.
Validation: Node executed the actual pure-logic block for S2-1. Browser, assistive technology and layout checks not run in this step.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Med | [SEC:format]+363-366; [SEC:formula]+393-394 | The original tiny-number case is fixed, but toPrecision(10) still rounds substituted operands. Actual changed-function Node output: 123456789.123456 => 123456789.1 (valid 16-character input below 1e12). Formula terms therefore still misrepresent the supplied numbers. | Preserve parsed numeric precision with String(x), retaining finite/zero handling; do not impose an invented significant-digit limit on operands. | Open |
Rechecked only changed format/formula blocks against S2-1. Node also confirmed 1e-7 => 1e-7 and 2e-7 => 2e-7. No source edits; no browser/full audit rerun. FAQ fix L3-2 is outside the fixed security blocks.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-02
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Med | [SEC:format]+363-366; [SEC:formula]+394 | Input precision is now preserved, but the changed deviation expression rounds the mean to 10 significant digits. For constant input 123456789.123456, 123456789.123456, actual changed-code terms are (123456789.123456 − 123456789.1)² + (123456789.123456 − 123456789.1)², contradicting the correct zero squared-deviation sum. | Remove the toPrecision(10) conversion from the substituted mean; use formatValue(s.mean), with specified rounding confined to result displays. | Open |
Node executed the actual changed formatValue function and devTerms statement. Assertions passed for 1e-7, 2e-7, 123456789.123456, 0, -0, 1, 2, 4 preserving String(x). Remaining mean truncation reproduced as above. Scope: fixed security blocks only; no source edits or broader audit rerun.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2027-01-02
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Med | [SEC:formula]+394 | Removed mean truncation confirmed: devTerms now uses formatValue(s.mean). Actual changed statement passed four Node regression assertions with the unchanged previously reviewed formatValue helper. | Fixed |
Node results: constant 123456789.123456 values produce (123456789.123456 − 123456789.123456)² for both terms; 1e-7, 2e-7 retain mean 1.5e-7; 1, 2, 4 retain mean 2.3333333333333335; default values retain mean 5. No precision cap remains in the changed expression.
Scope: S2-1 / L3-1 fixed security block only. No source edits, browser checks, full audit or gate/stamp rerun.
CLEAN
