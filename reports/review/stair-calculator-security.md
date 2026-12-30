# Stair Calculator — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-30 | Review: static; no browser or full gate run.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:render]+568 (markup 168–170) | maxRiser error lookup uses err-maxRiser, but markup defines err-riser; early return skips both inline error and aria-invalid for an invalid maximum riser. | Map maxRiser to err-riser in setFieldError, preserving the existing markup hook. | Open |
| S2-2 | Low | [SEC:constants]+268 through [SEC:web-only]+860; build report Tag table | Tag table lists six risk comments but none of the 19 SEC anchors or their block ranges; its claim that the table matches the file does not provide the required audit scope. | Record all 19 anchors with current line ranges in the authorized follow-up review artifact; builder report is immutable. | Open |
Checks: exact P0 CSP at line 25; Number() plus finite/range validation; linear decimal regex; bounded numeric outputs; fixed field keys; no user-controlled prototype writes; textContent/createElement sinks; clipboard plain text; fixed offline download name; no executable HTML, eval, network or storage sinks found.
Spec: defaults, limits, computation and half-up/Intl formatting match stated rules. Metric case 7 conflicts with the explicit 61–63.5 cm range; implementation follows that range. Numeric input text has no explicit length cap; regex has no nested ambiguous repetitions.
Coverage: anchor enumeration and targeted logic/controller blocks; labels, SEO and API/sink searches. Runtime accessibility, visual behavior and full gate remain unverified.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30
- Scope: Step 3 diff first; round 1 fixes; changed [SEC:render] lines 556–572 only. No source edits.
- S2-1: Fixed. Current setFieldError maps maxRiser to err-riser. Isolated Node execution with DOM stubs passed 8 cases: set/clear inline text and aria-invalid for all four fields. No browser run.
- S2-2: Accepted. Round 1 fixes document all 19 anchor locations, consistent with the prior enumeration; the diff changes neither anchors nor line counts. Builder report remains immutable.
- No open security findings in this recheck scope. No receipt-only finding listed; receipt validator not applicable. Full gate and unrelated blocks were not rerun.
CLEAN
