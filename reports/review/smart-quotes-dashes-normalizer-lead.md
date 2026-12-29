# Lead review — smart-quotes-dashes-normalizer (batch-16, Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet)

Scope: JS blocks (lines 245-769) read in full; markup/CSS Design B not opened or rendered. Tag table checked: lines 246, 254, 335, 374, 443, 444, 558, 624, 692 match the code; Grep shows 18 [SEC:] anchors, all in the table.

Checks
- No eval/new Function/innerHTML; output goes through textarea .value and textContent only. No storage, no network. Pass.
- Limit named (MAX_TEXT_CHARS) and refused before transform; messages in one MSG object; download name fixed constant. Pass.
- Number handling: counts through Number()+isFinite in formatCountLabel/formatCountsSummary. No unit math on this page. Pass.
- JSDoc present on every function read; anchors match code. Pass.

| ID | Sev | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L3-1 | Low | [SEC:download] line 658 | handleDownload shows MSG.copyFail ("Copy failed...") when the download cannot start | add MSG.downloadFail and use it | Open |
| L3-2 | Low | [SEC:events-input] line 693 | Escape anywhere on the page clears typed text with no undo | Keep, builder [DECISION] documented, status says "Cleared." | Open (Accept) |

Not verified here: Design B visual checks (contrast, 320/768/1280 px, saved-copy), left to Step 4/5 QA.
