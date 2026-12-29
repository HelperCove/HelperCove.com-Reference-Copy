# Step 2 SECURITY / BLIND_AUDIT — date-calculator
Model: Codex | Date: 2026-12-26 | Scope: static security review; no browser/runtime checks run.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| — | — | — | No security findings. | — | — |
Evidence: P0 CSP at line 26; all 19 [SEC:] anchors match the build tag table.
Parsing: [SEC:parse-date]+485 and [SEC:parse-time]+510 use fixed-width regexes and bounded numeric conversions; dates round-trip through UTC.
Numeric checks: [SEC:parse-break]+526 uses Number(), finite/integer checks and 0–1440 bounds; [SEC:compute-dates]+571 and [SEC:compute-shift]+629 keep arithmetic finite and bounded.
Formatting: [SEC:format]+388 uses UTC Intl.DateTimeFormat; [SEC:render]+813,+870 and [SEC:export]+672,+686 use two-decimal rounding. No Intl.NumberFormat is needed for these fixed-format outputs.
Sinks: [SEC:render]+728,+763 uses textContent/createElement; no HTML evaluation, prototype mutation, storage or network APIs found in source search/review.
Exports: [SEC:copy]+985 writes plain text locally; [SEC:download]+1020 uses a local Blob, fixed constants at lines 290–291 and URL revocation at 1036.
Controls: labels/ARIA at lines 156–203, validation marks at [SEC:render]+763, native buttons and event/keyboard wiring at [SEC:events-keyboard]+1071,+1084.
Limits/messages: [SEC:constants]+284 and [SEC:messages]+295 define calculation limits and validation/status messages; fixed-width regexes and the bounded day loop avoid ReDoS/unbounded computation.
Verdict: CLEAN
