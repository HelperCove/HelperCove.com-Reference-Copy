# GPA Calculator — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-27 | Model: Codex | Fixes: none
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
No security findings.
Static scope: all 24 [SEC:] anchors matched the build report; only named page ranges reviewed.
CSP: L28 matches declared P0 exactly; connect-src 'none'. No network/storage or eval/new Function/markup sinks found.
Parsing: [SEC:parse-decimal] L556-580 uses bounded BigInt decimal fractions, rejects invalid/exponent/negative text and non-finite numeric arguments; Number() is unnecessary for this exact representation.
Math: [SEC:weighted] L843-899, [SEC:final-exam] L911-946, [SEC:gpa] L960-1057 enforce ranges and nonzero divisors; percentage factors and GPA weighting are consistent.
Rounding: [SEC:format-number] L647-705 uses exact half-up/ceiling formatting rather than Intl.NumberFormat; no floating-point conversion.
Bounds: [SEC:constants] L505-514 and [SEC:events-form] L1584-1627 cap rows/cells; regexes are simple and UI text is bounded; no user-controlled prototype assignment path found.
DOM/exports: [SEC:rows] L1287-1320 and [SEC:render-results] L1402-1451 use value/textContent; [SEC:csv] L1085-1128 quotes and guards fields; [SEC:actions] L1491-1558 uses local text and a fixed-prefix dated filename.
Controls: labels/aria, native button activation, input listeners and guarded Escape handler inspected at L194-220, L1291-1306, L1721-1751.
Limits and validation messages reside in constants/MSG (L310-441, L505-514).
Validation: static inspection only; browser/runtime zero-network, clipboard, download, print and assistive-technology behavior not run.
Verdict: CLEAN
