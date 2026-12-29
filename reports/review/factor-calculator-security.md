# Factor Calculator — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-27 | Fixes: none

| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|

No security findings.
- Exact P0 CSP verified at L25; all 23 SEC anchors match the build table.
- [SEC:parse-input]+L349 and [SEC:factorize]+L373: digit validation and 40-character trimmed-input cap precede BigInt; range <= 10^12; Number conversion has finite/safe-integer checks.
- [SEC:divisor-formulas]+L488: exact BigInt count/sum/pair arithmetic; bounded trial division; no unit conversion or rounding; formatting uses bounded decimal strings rather than Intl.NumberFormat.
- [SEC:dom-helpers]+L594, [SEC:render]+L672: textContent and fixed element creation; no executable HTML sinks, dynamic code, prototype-key assignment, network or storage calls.
- [SEC:copy]+L775: plain clipboard text; fixed download name at L220; labels/ARIA and keyboard listeners checked statically (L149–160, L830–852, L939–944).
- Independent Node checks: 4 calculation cases (including 1 and 10^12), 9 malformed/over-limit inputs; all 13 passed. Browser checks not run.
Verdict: CLEAN
