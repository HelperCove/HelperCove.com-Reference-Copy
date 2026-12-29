# word-counter — Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-26
Read: src/word-counter.html lines 255-1007 (script zones 3 and 4). Not read: CSS and markup zones, so Design B contrast and layout at 320/768/1280 px are UNVERIFIED here. Security report not opened yet.

Checked: formulas (words / WPM * 60, rounded), finite checks, WPM clamps, count rules, no eval / new Function / innerHTML, textContent only, no storage or network, fixed download name in LIMITS, messages in MSG, JSDoc on every function, [SEC:] anchors match the code.

No High or Medium findings.

| ID | Sev | Where | Problem | Fix | Status |
|----|-----|-------|---------|-----|--------|
| L3-1 | Low | [SEC:parse-wpm] 439 | clampWpm uses parseFloat, so "12abc" reads as 12. The page focus names Number(). Sliders only give clean numbers, so no user impact. | None needed; same as live clampWpm. | Open |
| L3-2 | Low | build report | Report says 32 unique [SEC:] anchors; the page has 33 (Grep). The tag table may miss one block. | Builder report is not editable by this step; noted in fixes file. | Open |
| L3-3 | Low | [SEC:web-only] 1001 | The forEach callback parameter `el` shadows the outer `el` DOM object. Harmless today. | Rename to `node`. | Open |
| L3-4 | Low | [SEC:events-keys] 925 | Escape clears the text when focus is on a button or link, without a confirm. Documented [DECISION]; Clear is disabled when empty. | None. | Open |
