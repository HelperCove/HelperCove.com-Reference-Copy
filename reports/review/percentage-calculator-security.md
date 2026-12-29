# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Scope: tag-table engine/controller blocks, CSP and targeted markup/sink searches; static review plus Node numeric probes. No browser/network checks run.
All 21 SEC anchors matched the build report's inventory; exact P0 CSP at line 25.
No network/storage APIs, dynamic code execution, HTML injection sinks or prototype mutation found. User values use Number(), finite checks and a 32-character parser cap; DOM output uses textContent.
Labels, aria wiring, tab keys, fixed plain-text copy/download and named limits/messages reviewed.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:compute-change]+534; [SEC:compute-margin]+598-599; [SEC:format]+619-650 | Valid tiny denominators overflow derived percentages or rounding: A=1e-305, B=1 produces finite ~1e307, but round2 multiplies by 100 and displays ∞%; A=1e-320, B=1 returns ok:true with Infinity and displays an unexplained dash. Margin/markup share the issue. | Validate derived percentages before accepting results, report a named range error for unrepresentable results, and avoid overflow when rounding large finite values. | Open |
Verification: Node probes confirmed accepted non-finite percentage and finite-to-infinite rounding; source unchanged.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: Step 3 diff and S2-1 fixed constants/messages/change/margin blocks only; unchanged blocks were not re-audited.
| ID | Severity | Where | Recheck | Status |
| :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:constants]+392; [SEC:messages]+400-404; [SEC:compute-change]+535-537; [SEC:compute-margin]+603-608 | Non-finite or absolute percentages above MAX_RESULT_PCT=1e15 now return named field errors and null values before rendering. The cap also keeps the existing rounding multiplication finite. | Fixed |
Verification: source review plus 22 passing Node assertions on guards/formulas transcribed from the reviewed blocks: tiny positive/negative bases, subnormal denominators, margin/markup overflow, defaults, zero bases and guard boundary. Isolated harness only; no full-engine/browser/network checks rerun.
Fixes: none. No new findings in the rechecked blocks.
CLEAN
