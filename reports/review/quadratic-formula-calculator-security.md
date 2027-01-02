# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-02

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:roots]+374-399 | Valid inputs 1e-320, 1, 1 produce root and vertex −Infinity; finite inputs do not ensure finite derived values. | Guard derived arithmetic and handle the allowed numeric range without displaying non-finite results; keep spec limits. | Open |
| S2-2 | Med | [SEC:format-number]+330 | Trailing-zero trimming corrupts scientific notation: inputs 1e-21, -1e9, 0 display the large root as 1.0000000000000002e+3 instead of approximately 1e30. | Trim fractional zeros only in the mantissa or use a formatter that preserves the exponent. | Open |
| S2-3 | Med | [SEC:equation]+348-356 | Inputs 0.00001, 1, 1 display 0x² + x + 1 = 0 although a is nonzero and roots are quadratic. | Preserve coefficient precision in equation text independently of result rounding. | Open |

Static review: exact P0 CSP at L25; all 19 SEC anchors match the index. No network/storage or executable DOM sinks found; clipboard writes plain text, download names are fixed, labels and Enter/reset wiring present. Bounded input and fixed regexes; no user-key object merges.
Node: extracted pure engine run through stdin; self-test 52/52; all three finding examples reproduced. No browser checks run. Build report CSP line reference is inaccurate (L25, not L32).
Fixes: none.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02
Scoped review: Step 3 diff, round 1 fixes and affected engine blocks only. Node executed through stdin; no script file created.
| ID | Severity | Where | Result / required action | Status |
|---|---|---|---|---|
| S2-1 | Med | [SEC:roots]+424-427; [SEC:solve-inputs]+511 | (1e-320,1,1) returns Result is too large to show; non-finite values blocked before rendering. Original defect closed; see S7-1 for guard scope. | Fixed |
| S2-2 | Med | [SEC:solve-inputs]+511 | (1e-21,-1e9,0) blocked; (1e9,1e9,1e9) displays D = −3000000000000000000. Exponent corruption cannot reach the normal display path; see S7-1. | Fixed |
| S2-3 / L3-1 | Med | [SEC:equation]+343-348 | Original (0.00001,1,1) and (0.00001,0.00001,0) now display correctly, but (1.234567e-7,1,1) displays coefficient 0.000000123457 instead of 0.0000001234567. Preserve coefficient precision rather than imposing 12 fractional places. | Open |
| S7-1 | Med | [SEC:constants]+267; [SEC:solve-inputs]+511 | New MAX_SHOWN = 1e20 and error add an output restriction absent from the spec. Valid (1e-12,-1e9,0) is rejected although roots 0 and 1e21 and vertex (5e20,−2.5e29) are finite. Support finite results across the specified input domain with exponent-safe formatting; retain non-finite protection. | Open |
Node: all seven examples above reproduced, including the large-coefficient control; no browser or full-suite run. No receipt-only finding identified. Fixes: none.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-02
Scoped review: diff-r1, latest fixes tail and affected numeric engine blocks. Node checks executed through stdin; no script file created.
| ID | Severity | Where | Result / required action | Status |
|---|---|---|---|---|
| S2-3 / L3-1 | Med | [SEC:format-number]+328-338; [SEC:equation]+354-357 | (1.234567e-7,1,1) now displays 0.0000001234567x² + x + 1 = 0. Both original 0.00001 coefficient examples remain correct. Exponent expansion is bounded by JavaScript numeric exponents; fixed regex receives numeric strings only. | Fixed |
| S7-1 | Med | [SEC:format-number]+317; [SEC:roots]+432-435; [SEC:solve-inputs]+519 | Original finite cases (1e-12,-1e9,0) and (1e-21,-1e9,0) now display plain-digit roots. Residual: valid (1e-305,1,0) is rejected although raw roots (approximately −1e305,0) and vertex (approximately −5e304,−2.5e304) are finite. roundTo multiplies by 10000 and overflows before the guard. Avoid overflow when rounding large finite values; retain genuine non-finite protection. | Open |
Regression controls: (1e-320,1,1) remains blocked; (1e-300,1,0) solves. Node confirms roundTo(1e305) = Infinity while raw arithmetic for (1e-305,1,0) is entirely finite. Eight solver cases checked; no browser or full-suite run. No receipt-only fix identified. Fixes: none.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2027-01-02
Scoped review: diff-r2, latest fixes tail and affected numeric engine blocks; no full-page or browser review.
| ID | Severity | Where | Verification | Status |
|---|---|---|---|---|
| S7-1 | Med | [SEC:format-number]+316-320 | Large finite values bypass scaling in roundTo. (1e-305,1,0) solves with roots −1e305 and 0, vertex (−5e304,−2.5e304). (1e-300,1,0), (1e-12,-1e9,0), (1e-21,-1e9,0) solve with finite values and plain-digit summaries. Genuine non-finite (1e-320,1,1) remains blocked. | Fixed |
Node: 26 assertions passed via stdin, no script file created. Includes positive/negative 1e305, threshold and below-threshold rounding, half-up 1.23455 → 1.2346, negative-zero normalization, coefficient precision, default roots 1/2 and large-coefficient complex control. No receipt-only fix identified. Fixes: none. Browser, CSP and full suite not rerun.
CLEAN
