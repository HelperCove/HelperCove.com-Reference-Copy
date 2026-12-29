# Step 2 SECURITY / BLIND_AUDIT — fraction-calculator
Date: 2026-12-27 | Model: Codex | Fixes: none

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Low | [SEC:parse-input]+382 | Negative-denominator validation hard-codes the six-digit limit, duplicating MAX_DIGITS (252). | Derive this check from MAX_DIGITS or reuse a named regex. | Open |

Checks: exact P0 CSP (25); bounded ASCII regex then BigInt (356–389), exact arithmetic and half-up rounding (432–447, 530–569); Number()/finite checks are unnecessary for bounded BigInt inputs; no unit conversions.
Checks: textContent DOM sinks (682–735); own-property operator lookup (459); no eval/new Function, HTML parsing sinks, network or storage APIs found.
Checks: labelled inputs (153–178), live status (184), submit/Escape listeners (875–908), fixed download name (211), plain-text clipboard only (628–636, 830–864).
Verification: 14 isolated Node logic checks passed, including invalid numeric forms, million-character rejection, prototype-key operators, zero division, rounding carry and maximum arithmetic; exact CSP matched. Browser/0-network behavior not rerun.
Scope note: build tag table lists five LIMIT/DECISION/SECURITY tags but omits all 18 SEC anchors (250–971); Step 3 should repair the table. Targeted SEC blocks and sink/markup searches supplied the audit scope.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 (2026-12-27, Codex)
- S2-1 / L3-1: Fixed. Diff and current [SEC:parse-input]+382 confirm DIGITS_RE replaces the literal six-digit limit.
- Verification: 20 isolated Node checks of actual toImproper lines 373–390 passed with dependency stubs from reviewed contracts at limits 6 and 3; negative boundary, over-limit digits, lone minus, zero, empty, exponent, Infinity, markup and valid maximum covered.
- Scope: fixed security block only; no source edits or new findings. Browser/network and receipt checks not run; this is not a receipt-only fix.
CLEAN
