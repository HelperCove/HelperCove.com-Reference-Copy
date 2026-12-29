# Lead review — debt-payoff-calculator (batch-11 Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)

Scope read: constants (318-358), parseAmount/normalizeInput (535-617), amortize (667-763), copy/download (1406-1470); all 30 `[SEC:]` anchors listed by Grep. Not read: markup/CSS, render blocks, theme (not named by focus).

Tag table check: lines 321, 331, 342, 351, 536, 668 match the code exactly; 908, 993, 1070 sit one line below their anchors (907, 983, 1069), which is consistent with the table. Table lists tags, not every anchor; all 30 anchors exist in the page.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-- |
| L3-1 | Low | [SEC:download] 1465 | `revokeObjectURL` runs in `setTimeout(0)` right after `click()`; some browsers can cancel the download if revoked too early | Leave as is: the builder's headless run saved the file; a longer delay is a polish change | Accepted |

Checks that passed by reading: strict decimal regex before Number(); finite check; 40-char cap; no eval/new Function/innerHTML in read blocks; limits in LIMITS/MAX_INPUT_CHARS; fixed download name SUMMARY_FILE; loop bounded by MAX_MONTHS x MAX_DEBTS; copy has manual fallback; no storage or network in read blocks.
Not verified here (not run): Design B contrast, 320/768/1280 layout, theme, saved-copy behaviour.

No High or Medium findings.
