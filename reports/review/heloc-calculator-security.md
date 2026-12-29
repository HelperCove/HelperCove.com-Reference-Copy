# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Scope: src/heloc-calculator.html; brief facts/rules and build tag table only; no other review files opened.
Static audit: P0 CSP matches the supplied profile; no automatic network/storage calls, dynamic code execution, HTML injection sinks, or user-controlled object keys found.
All 22 SEC anchors match the build report inventory; numeric strings are capped at 32 characters, regex work is bounded, terms are allowlisted, and DOM output uses textContent/value.
Native controls, labels, numeric error descriptions, clipboard fallback, fixed download name and Blob URL cleanup inspected; no browser accessibility test run.
Node VM checks: default payments $582.08/$784.62, zero-rate payment, malformed/oversize input rejection; tiny positive APR reproduces S2-1.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute-loan]+528–529; [SEC:format]+796; [SEC:validate-inputs]+748 | Accepted APR 0.00000000000001 with default $60,000/15 yr makes 1+r round to 1; pmt returns Infinity and fmtMoney silently shows $0.00; shared formula also affects HELOC. | Use numerically stable log1p/expm1 amortization and reject non-finite computed results before rendering/export; verify tiny positive APR approaches the zero-rate payment. | Open |
| S2-2 | Low | [SEC:render-hero]+1140–1146; [SEC:render-table]+1172–1179; [SEC:theme]+1509–1510 | Runtime user-facing labels are hardcoded outside MSG despite the one-message-object rule. | Move runtime wording into MSG and interpolate validated values. | Open |
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed [SEC:compute-loan] only, lines 522–568, per heloc-calculator-fixes.md; no source edits or broader audit.
S2-1 / L3-1: Fixed. Lines 528–531 use log1p/expm1 and a finite-result fallback; tiny positive APR no longer collapses the denominator.
Verification: Node VM executed only the compute-loan block with injected standard APR/100/12 and Number.isFinite helpers; no browser test.
Original reproduction: $60,000 at APR 0.00000000000001 gives 333.3333333333336 over 180 months and 500.0000000000003 over 120 months.
90-case sweep: principal 0.01/60,000/100,000,000, APR 0/1e-28/1e-14/0.001/8.25/30, term 60/120/180/240/360 months; payments/totals finite, balances clear, paid equals principal plus interest within tolerance.
Defaults still round to $582.08 (8.25%, 180 months) and $784.62 (9.75%, 120 months); zero-rate and zero-principal checks pass.
S2-2 remains Accepted per the fix report and existing ledger; unchanged blocks were not rechecked. No open findings in the fixed-block scope.
CLEAN
