# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Scope: full src/compound-interest-calculator.html; brief facts/rules; build tag table. Source unchanged.
| ID | Severity | Location | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:compute]+379 | Valid fractional years silently round to whole months: 0.01 years at 5% monthly on $10,000 returns $10,000 and no rows, whereas the displayed formula gives $10,004.99; summary still claims 0.01 years. | Preserve fractional final-month growth and define deposit timing, or explicitly validate and disclose whole-month durations with a named message. | Open |
| S2-2 | Low | [SEC:constants]+246 (build report tag table) | The tag table lists risk tags but none of the page's 16 SEC anchors; the build report also claims 17 anchors. It cannot support scoped review. | List all 16 actual SEC anchors with current line references and correct the count. | Open |
Checks: CSP line 25 is default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';. No separate canonical P0 definition was available within authorized reads, so independent exact-profile comparison is UNVERIFIED.
Checks: no executable innerHTML/outerHTML/document.write/eval/new Function, network, storage, dynamic URLs, or prototype writes; frequency uses own-property allowlist. Clipboard writes fixed-format summary; download name is literal (217).
Checks: Number() plus finite validation, 24-character parser cap, bounded regex and 1,200 iterations; named limits and MSG errors; labels/descriptions, native buttons/select, input/change and Escape wiring reviewed statically.
Executed extracted pure logic in Node: $16,470.09 / APY 5.12%; invalid syntax, non-finite text, overlength, range limits and inherited frequency keys rejected; seven frequencies finite at maximum bounds. Fractional-duration discrepancy reproduced.
Browser, clipboard permissions and keyboard interaction were not executed; visual/a11y behavior remains UNVERIFIED.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed S2-1 / L3-1 only: [SEC:compute]+375-399 and [SEC:render]+512 partial-row label, as named in the fixes report.
| ID | Severity | Location | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Med | [SEC:compute]+379; [SEC:render]+512 | Whole months plus fractional final-month growth; deposits only at completed month ends; partial duration rendered through formatNum and textContent. | Fixed |
Executed the extracted compute block in Node: 63 cases across seven frequencies and nine durations (0 through 100 years), checking formula equivalence, zero-rate deposit timing and row bounds. All assertions passed.
Regression: 0.01y / $10,000 / 5% monthly gives $10,004.99, 0 deposits and a 0.12-month row; 10y remains $16,470.09 and APY 5.12%.
Changed blocks introduce no network, storage, dynamic evaluation or HTML parsing sinks; finite guards remain. Rendering was inspected statically; browser interaction was not rerun.
S2-2 remains Accepted per the fixes report and ledger; its unfixed report table was not re-audited. No new findings within the fixed blocks. Source unchanged.
CLEAN
