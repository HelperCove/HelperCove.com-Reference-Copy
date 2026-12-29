# Step 2 SECURITY / BLIND_AUDIT — Roth IRA Calculator
Model: Codex | Date: 2026-12-26 | Scope: P0 plain page, static audit and isolated numeric checks.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute]+589-593 | Valid return 0.0000000001%, contribution 1000000, years 80 produces $80,007,112.05 instead of $80,000,000.00; subtracting 1 from Math.pow loses precision near zero. | Use Math.expm1(years * Math.log1p(g)) / g with an explicit zero-rate branch; verify tiny-rate continuity. | Open |
Checks: exact P0 CSP (line 25); all 18 SEC anchors match the build report anchor inventory (the tag table itself lists risk tags).
Checks: Number() plus finite checks, 32-character pre-regex cap, bounded ranges, fixed field keys, no prototype-pollution path.
Checks: no network/storage APIs, eval/new Function, HTML parsing sinks or document.write; textContent and numeric SVG attributes only.
Checks: percent unit factors, zero years/contribution/rate, currency formatting, labels/aria, native buttons and Enter/Escape wiring reviewed.
Checks: clipboard is user-triggered plain text; Blob export uses fixed DOWNLOAD_NAME and revokes its URL.
Validation: isolated Node CSP/parser/range assertions passed; numeric reproduction confirmed S2-1. Browser/clipboard interaction not run.
Fixes: none.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — Round 1
Model: Codex | Date: 2026-12-26 | Scope: fixed [SEC:compute]+579-630 only.
| ID | Severity | Location | Recheck | Status |
|---|---|---|---|---|
| S2-1 (also L3-1) | Med | [SEC:compute]+590-594 | expm1/log1p removes cancellation; original reproduction now returns 80000000.00316 ($80,000,000.00). | Fixed |
Validation: 16 isolated Node assertions passed, including an independent annual recurrence at zero/tiny/default/maximum rates, guard continuity, zero contribution/years, default balances/difference, equal-cost tie and nominal balance.
No source changes; no browser checks or unrelated security blocks rechecked. Historical Step 2 findings above are preserved; this section records current status.
CLEAN
