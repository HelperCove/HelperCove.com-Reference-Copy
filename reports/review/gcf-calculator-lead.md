# gcf-calculator — Step 3 lead review (batch-18, Claude Sonnet low, 2026-12-27)

Blind: written before reading the security report. Scope: Zone 3 (L248-529) and Zone 4 (L531-891) read in full; CSS/markup not re-rendered (no browser run in this step).

- Tag table check: all 31 `[SEC:]` anchors in the page match the build report anchor table; risk-tag lines (250, 375, 382, 642, 666, 712, 420, 827) match the code.
- Logic: parseList (digit regexes, MAX_DIGITS, BigInt cap, MAX_COUNT, MAX_RAW), gcdPair/compute fold, factorizeNumber bound (<= 500k odd trials), copy fallback, events all read correct. No eval, innerHTML, storage or network found in the read blocks.
- Limits and messages: all in constants or the one MSG object. Hooks and ids used by the controller are consistent.

| ID | Sev | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L3-1 | Low | [SEC:parse-list] L388 | JSDoc WHY has stray text "[] lists are split on whitespace and commas only" | Reword to "lists are split on whitespace and commas only" | Open |
| L3-2 | Low | [SEC:gcd-big] L335 | gcdBig is a helper not called by compute (gcdPair does the fold) | Accept: harmless, documented, kept for the pure engine API | Open |

No High or Medium findings. Not verified in this step: Design B visuals, contrast, 320/768/1280 px scroll, saved-copy run (Step 5 QA covers them).
