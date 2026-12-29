# Lead review — ovulation-calculator (Step 3, REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)
Read: build report tag table; [SEC:] blocks constants, messages, parse-date, parse-cycle, compute, export-text start, events-input, events-actions, events-keyboard, copy, export-download (start). Not read: render, theme, web-only, markup/CSS, so Design B was not checked visually.
Tag table check: all 19 [SEC:] anchors (Grep) match the table list and line numbers; tags at 327/328/422/423/443/444/804/805/869 match the code.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Low | [SEC:parse-cycle] 435 | Regex allows "28.0" (decimal text that equals a whole number) and the pattern comment says "no loose Number() cast"; behavior is correct (floor check) but the EDGE note says decimals fail. | Accept; wording nit, behavior safe. | Accepted |
| L3-2 | Low | [SEC:copy] 817-819 | Fallback textarea uses inline style via CSSOM; fine under P0 (CSSOM is not blocked) but untested on the saved copy. | Accept. | Accepted |

No High or Medium findings. Formula (next period = LMP + cycle; ovulation = period - 14; fertile = ovulation - 5..0), limits (21..45, 1900..2200, 12 chars), textContent-only, no eval, no storage or network, fixed DOWNLOAD_NAME and MSG constants all match the notes.
Not verified by me: contrast, 320/768/1280 layout, theme button, file:// behavior (build report claims 70/70 browser checks; Step 5 QA should confirm).
