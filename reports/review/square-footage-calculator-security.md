# Step 2 SECURITY / BLIND_AUDIT — square-footage-calculator
Model: Codex; Date: 2026-12-26; Scope: full source, brief facts/rules, build tag table.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
No security findings in the reachable page workflow.
CSP: exact P0 (line 25); no network/storage calls, dynamic code evaluation or HTML parsing sinks.
[SEC:parse-number]+340: decimal grammar, Number() and Number.isFinite; UI input caps bound regex work to 20 characters.
[SEC:constants]+280: unit factors and named limits checked; 20 rows and 40-character labels bound normal UI work.
[SEC:compute]+404: geometry, conversions, waste bounds, optional price and cent rounding checked; maximum UI-sized values stay finite.
[SEC:format]+508: en-US Intl.NumberFormat with two fractional digits.
[SEC:row-build]+597: fixed attribute keys, textContent/value sinks; no user-key object writes or prototype pollution path.
[SEC:copy-text]+528 and [SEC:copy]+849: plain text, user-triggered clipboard write and selectable fallback; fixed download filename at line 228.
[SEC:events-main]+892: native keyboard controls, Escape reset, labels, live messages and focus wiring reviewed in source.
Coverage: all 16 source SEC anchors match the build inventory; the tag table itself lists risk tags rather than SEC anchors, so full source was read.
Verification: 23 focused Node assertions passed (formulas, units, rounding, parsing, bounds, formatting, exact CSP); browser behavior unverified.
Fixes: none. No source edits; no network requests.
Verdict: CLEAN
