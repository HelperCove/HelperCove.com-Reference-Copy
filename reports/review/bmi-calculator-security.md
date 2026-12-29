# BMI Calculator — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-26 | Scope: full src/bmi-calculator.html; build tag table.
| ID | Severity | Location | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:parse-number]+301 | Parser length limit 40 is a literal rather than a named constant, contrary to the required limits rule. | Define a named maximum input length in [SEC:constants] and use it here. | Open |
| S2-2 | Low | [SEC:constants]+239 through [SEC:web-only]+599 | Build tag table lists risk tags but omits all 13 [SEC:] anchors; its preceding count/list has no anchor line references. | Add every [SEC:] anchor and its actual line to the build tag table. | Open |
Exact P0 CSP verified at line 25; no automatic network/storage calls or dynamic code execution found.
Full source inspected because the build tag table does not cover the security anchors.
DOM output uses textContent; clipboard fallback uses textarea.value; copy title and tool download filename are fixed (255, 203).
Number() and Number.isFinite guard parsing (304-305); 40-character cap bounds regex work; fixed-key objects expose no prototype-pollution path.
Node checks passed: script syntax, exact CSP, invalid parsing, metric/imperial examples, range boundaries, finite output, age threshold.
NIST conversions and Intl.NumberFormat rounding verified; category deliberately uses unrounded BMI (256, 377-402).
Labels, aria error associations, native controls, input/change/click and Escape wiring inspected; browser keyboard/clipboard behavior unverified.
Fixes: none. Source unchanged; both findings require Step 3 disposition.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed security blocks and replacement audit index only; no source edits.
| Finding | Location | Evidence | Current status |
| --- | --- | --- | --- |
| L3-1 | [SEC:constants]+266; [SEC:parse-number]+303-308 | Scoped Node checks accept 1,102.5 and reject 1,75, 9,5 and malformed grouping. | Fixed |
| L3-2 / S2-1 | [SEC:constants]+267; [SEC:parse-number]+303 | MAX_INPUT_LEN = 40 is used before regex; 40/41-character boundary, invalid types and nonfinite strings checked. | Fixed |
| L3-3 | [SEC:state]+435-442; [SEC:render]+462-470; [SEC:copy]+521-527; [SEC:events-main]+554-577 | JSDoc present on all five named helpers; documentation presence rechecked only. | Fixed |
| L3-4 / S2-2 | fixes report anchor index; [SEC:constants]+239 through [SEC:web-only]+637 | All 13 names and exact line locations match source by automated comparison. Replacement index accepted; original build report retained as history. | Accepted |
Scoped checks passed. Other page blocks, browser behavior and previously accepted findings were not re-audited.
CLEAN
