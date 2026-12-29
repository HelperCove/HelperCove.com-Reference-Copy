# Fixes — date-calculator (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)

- L3-1 (Low, [SEC:parse-break] 528): no change. Number() may accept "0x10"/"1e1", but the integer and 0-1,440 checks still hold and the number input blocks most such text. Accepted.
- Security report (Codex): no findings; nothing to merge. Build tag table is correct. No edits to src/date-calculator.html.
