# Step 2 Security — Sleep Calculator
Date: 2026-12-27 | Model: Codex | Mode: BLIND_AUDIT

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:constants]+253 through [SEC:web-only]+868; reports/review/sleep-calculator-build.md:12-18 | Tag table lists risk tags but omits all 19 SEC anchors and their block ranges, so it cannot supply the required bounded review scope. | Add all 19 SEC anchors and accurate block ranges to the review scope documentation. | Open |

Static review: P0 CSP exact; no automatic network/storage, dynamic code execution, HTML parsing sinks, or user-controlled object keys found.
Numeric fields use Number(), finite/integer checks and named bounds; clock digit captures use bounded parseInt. Minute factors, rollover and two-decimal hour rounding checked; Intl.NumberFormat is unused.
DOM output uses textContent; clipboard receives generated plain text; download filename is fixed. Labels, native keyboard controls and polite status regions are wired.
Verification: 38 targeted Node engine assertions passed, including defaults, midnight rollover, boundary combinations and malformed/non-finite/decimal inputs.
Native time/number fields constrain ordinary input; regex is linear and output is fixed at six rows. Browser interaction was not run.
Verdict: FAIL 1
