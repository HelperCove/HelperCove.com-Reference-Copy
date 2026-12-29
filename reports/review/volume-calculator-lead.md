# Lead review — volume-calculator (Step 3 REVIEWER / BLIND_AUDIT), batch-20

Read: build report, constants..compute (255-615), errors, render, run, copy, events, theme, web-only, init (667-1066). Not read: CSS/markup, security report (blind).
Tag table check: all 21 `[SEC:]` anchors (Grep) match the build report; 4 [SECURITY] lines match the code.

Checks: parseNum strict decimal + 32-char cap + Number() finite (OK); hasOwn guards on SHAPES/UNITS (OK); no eval/innerHTML/storage/network in the blocks read (OK); formulas and NIST factors match notes (OK); textContent only in errors/render (OK); messages in one frozen MSG (OK); JSDoc present on every function read (OK).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:events-keys] 975 | Escape resets the whole form even while typing in a field; the user can lose typed numbers. | Documented [DECISION] in build report and matches the template shortcut; no change. | Accepted |
| L3-2 | Low | [SEC:copy] 867 | `ta.select()` in the fallback moves focus to the temp textarea; focus is not restored after removal. | Rare path (Clipboard API blocked); no change. | Accepted |

No High or Medium findings. CSS/markup (Design B) was not re-read; build report smoke covers contrast and 320/768/1280 px.
