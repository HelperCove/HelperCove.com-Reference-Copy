# Mortgage Calculator — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-26 | Scope: P0 plain page; source and build tag table.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute]+423-424 | Accepted rate 0.00000000000001 makes 1+r round to 1: payment becomes Infinity, output shows dashes and falsely claims payoff in one month. | Use numerically stable log1p/expm1 payment math and check computed results are finite before amortizing/rendering. | Open |
| S2-2 | Med | [SEC:compute]+493 | Total monthly payment omits extra while payoff and schedule include it: standard loan with $500 extra and $180 escrow shows $2,202.62 instead of $2,702.62 in UI and copied text. | Include extra in the total monthly outlay and corresponding breakdown/copy wording. | Open |
| S2-3 | Med | [SEC:compute]+441-452 | At accepted caps ($10bn price, 20% down, 30%, 50 years), loop ends with $2.08 unpaid but reports payoff and totals as if fully repaid. | Reconcile the final scheduled payment and balance with a documented rounding policy; derive totals from actual payments. | Open |
Verification: Node syntax compilation and isolated source logic execution; standard P&I $2,022.62, zero-rate case, extra payments, tiny rate, caps, malformed numeric input.
CSP equals supplied P0 profile; no executable network/storage calls, dynamic code evaluation, HTML assignment or document.write found.
DOM output uses textContent/value; fixed field keys prevent user-controlled property writes; numeric parsing uses Number() plus finite checks and bounded regex/maxlength inputs; amortization <=600 iterations.
Labels, described errors, native button keyboard activation, Escape/reset, clipboard fallback, fixed copy label and download filename inspected statically; browser behavior remains UNVERIFIED.
Limits/messages reviewed: numeric caps and MSG constants exist; maxlength literals and some display strings remain inline.
Build tag table does not enumerate every SEC anchor; all 14 source anchors were independently enumerated and read.
Verdict: FAIL 3


## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed [SEC:compute] and [SEC:render] blocks only; fixes report read.
| Finding | Current source location | Recheck evidence | Status |
|---|---|---|---|
| S2-1 / L3-1 | [SEC:compute]+420-425 | Tiny rate 0.00000000000001 produces finite $888.89 P&I, 360 months and zero closing balance. | Fixed |
| S2-2 / L3-3 | [SEC:compute]+494; [SEC:render]+642-643 | $500 extra + $180 escrow produces $2,702.62 total; render shows total and extra breakdown. | Fixed |
| S2-3 / L3-2 | [SEC:compute]+442-450 | $10bn price / 20% down / 30% / 50y closes at zero after 600 months; summed payments reconcile within $0.001. | Fixed |
Executed current extracted blocks in Node; all assertions passed, including standard, zero-rate and no-loan regression cases. Render used minimal DOM stubs; browser and clipboard not rerun.
No source edits; no new findings in the rechecked blocks.
CLEAN
