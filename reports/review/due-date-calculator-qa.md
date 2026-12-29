# QA report: due-date-calculator (batch-08 Step 5, TESTER / RE_VERIFY)
Tester: Antigravity (Gemini), 2026-12-26. Target: `src/due-date-calculator.html` (`file://` in Playwright Chromium); gate log `reports/review/batch-08-gate.txt` (74/74 passed, `GATE EXIT 0`).

## Findings verification
- S2-1 (Low, Fixed): Confirmed closed. `[SEC:copy]+871-886` declares `ta` outside `try` and calls `if (ta) ta.remove()` in `finally`. Browser `file://` Copy sets `"Results copied."` and leaves 0 `<textarea>` elements.
- L3-1 (Low, Accepted): Confirmed accepted. Status line only confirms Copy/Download and is cleared by Reset/Escape or overwritten by the next action.
- L3-2 (Low, Withdrawn): Confirmed withdrawn.

## Checks run
- CSP / 0-Net (PASS): Exact P0 CSP meta; 0 external requests, 0 console/page errors.
- Big 5 & worked numbers (PASS): Idle hint with disabled actions; LMP 2026-12-01 cycle 28 -> EDD 2027-09-07 (Tuesday · September 7, 2027), GA 2w 4d, 262 days remaining, First trimester, conception 2026-12-15; cycle 32 -> 2027-09-11 (+4 days note); as-of 2027-10-20 -> 42-week overdue warning; conception 2026-12-15 -> EDD 2027-09-07, cycle/conception row hidden; huge cycle & as-of-before-start show clear errors and hide results.
- A11y / Theme / Layout (PASS): Escape resets and focuses `#dateInput`; theme toggle switches light/dark; 0 horizontal overflow at 320/768/1280 px.
- Design B (PASS): `body.tool.hue-text`, skip link, theme button, `.keep`, footer with ledger link + 2 closed `<details>`, `[data-web-only]` hidden on `file://`.
- Size & Sync (PASS): `32,733 B raw / 10,720 B gzip` (within budget); all 17 `[SEC:]` anchors match.

Verdict: CLEAN
