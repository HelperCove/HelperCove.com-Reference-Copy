# Step 2 SECURITY / BLIND_AUDIT — rent-vs-buy-calculator
Date: 2026-12-26. Model: Codex. Scope: complete source, brief rules digest, build tag table.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute]+758 | Valid mortgageRate 0.000000000000001 (17 characters) makes factor round to 1 and monthlyPI become Infinity; principalPaid then consumes the entire loan in month 1, corrupting costs and net worth. No computed-result finite gate exists at [SEC:render-verdict]+1504. | Use numerically stable amortization (log1p/expm1 with a zero-rate limit), and reject nonfinite computed results before rendering/export. | Open |
Checks: exact P0 CSP at line 25; no executable markup/eval/new Function, automatic network calls, storage, or user-controlled object keys found.
All 23 unique [SEC:] anchors match the build report inventory; full source read independently.
Number() plus finite/range checks gate inputs; term is allowlisted; 16 numeric text fields have maxlength=20; regex has no evident catastrophic backtracking at this bound.
Percent/month/year conversions reviewed; money uses Math.round and manual US grouping, not Intl.NumberFormat; rounding remains at display boundaries.
DOM uses textContent/created nodes; SVG attributes have fixed names and numeric values; copy is explicit clipboard text with selectable fallback.
Download is text/plain with fixed MSG.downloadName and revoked blob URL (lines 1588-1599).
Labels/error descriptions, native button keyboard activation, input/change listeners, and Escape fallback wiring reviewed statically.
Local Node VM: actual Zone 3 validates the tiny rate and yields monthlyPI=Infinity; default, zero-rate, and maximum-rate simulations remain finite; malformed parser cases rejected.
No browser, gate, or live network checks run. Fixes: none.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 (Codex, 2026-12-26)
- Scope: fixed security finding S2-1 / L3-1 only; [SEC:compute]+753-760 and its simulation outputs. Read fixes report; no unrelated blocks re-audited.
- Stable log1p/expm1 amortization at line 759 removes the factor-minus-one cancellation; explicit zero-rate and all-cash branches remain.
- Local Node VM executed the actual Zone 3 engine: 36 cases, terms 15/30, down payments 0/20/100%, rates 0, 0.000000000000001, 0.000000000000000001, 0.000001, 6.25, 30. All returned numeric outputs recursively finite.
- Tiny-rate payments match the zero-rate limit within $0.0000001 and retain a loan balance after year 1; ordinary-rate payments agree with independent conventional amortization within stated numeric tolerance.
- S2-1 / L3-1: Fixed. A separate computed-result finite gate was not added; the corrected formula resolves the reported nonfinite path within the existing bounded input domain.
- Fixes: none. No browser, full gate, network, or source edits.
CLEAN
