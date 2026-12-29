# Step 2 SECURITY / BLIND_AUDIT — Mortgage Refinance Calculator
Model: Codex | Date: 2026-12-26 | Scope: P0 plain page; source and build tag table.
All 20 source [SEC:] anchors match the build report inventory.
Static checks: exact stated P0 CSP; no automatic network/storage APIs, HTML injection sinks, eval/new Function, or user-key object merges.
Parsing: Number() plus finite checks, 64-character cap, bounded patterns and 600-month loops; labels, error ARIA and native keyboard/event wiring inspected.
Export: fixed plain-text summary/name, clipboard fallback and revoked Blob URL; constants hold limits and messages.
Local Node VM checks: defaults, malformed/overlong rejection, tiny positive rate, and rolled-cost cash arithmetic. Browser interaction not run.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:payment]+781-784; [SEC:calculate]+1140-1142; [SEC:format]+543-546 | Accepted current rate 0.000000000000001 makes 1+r round to 1: payment is Infinity, calculate returns ok:true, and currency output silently becomes $0.00. | Use numerically stable log1p/expm1 amortization (with zero-rate limit), and reject non-finite derived results before rendering/export. | Open |
| S2-2 | Med | [SEC:analyze]+841,856,868,875-882 | Rolled closing costs increase financed principal and payments, but are also subtracted as upfront cash; default rolled case reports $21,339.17 net instead of $25,839.17 payment cash savings, understating cash savings by $4,500 and delaying cash break-even. | Use upfrontCosts = rollCostsIn ? 0 : closingCosts consistently in cumulative cash and cash break-even; align explanatory copy with that definition. | Open |
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1
Model: Codex | Date: 2026-12-26 | Scope: fixed `[SEC:payment]` block only, source lines 769-787.
| ID | Severity | Location | Recheck | Current status |
|---|---|---|---|---|
| S2-1 / L3-1 | Med | [SEC:payment]+779-786 | Isolated source function passes original tiny-rate reproduction, default parity, zero-rate limit, invalid arguments, and 168 boundary combinations. Tiny-rate payment with source defaults is $987.65; finite fallback present. | Fixed |
S2-2 was Accepted, not fixed; not rechecked, existing Accepted status unchanged.
No new scoped findings. Browser, network/CSP and other blocks not rechecked; no source edits.
CLEAN
