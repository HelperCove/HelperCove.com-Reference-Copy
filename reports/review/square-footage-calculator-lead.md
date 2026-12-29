# Lead review: square-footage-calculator (batch-06, Step 3 REVIEWER / BLIND_AUDIT)

Reviewer: Claude Sonnet, 2026-12-26. Written before opening the security report. Read: full page source (977 lines), build report, ledger.

## Checks
- [SEC:] anchors: 16 in code (Grep), build report lists 16. Tag table lists risk tags, not anchors; every tag line number (274, 275, 279, 292, 301, 331, 332, 393, 470, 471, 482, 587) matches the code. Table is correct.
- JSDoc: every named function and the 3 IIFEs have headers; anonymous listeners only. Anchors sit on the code they name.
- CSP: exact P0 meta line. No fetch/XHR/storage/innerHTML/eval/new Function. All shown text uses textContent or value.
- Formulas: unit factors, /9 for sq yd, x0.09290304 for m2, circle from diameter, cost rounded once at the end. Limits and messages are in named constants and MSG. Inputs go through a strict regex, then Number(), then a finite check.
- Design B: shell order (skip, head, band, workspace, keep, prose, footer with ledger link and 2 closed panels); `hue-home` on body; tokens only; no gradients, shadows, tints, purple or web fonts; theme button in memory only; `[data-web-only]` hidden on file://. Contrast tokens are the template pairs. Layout at 320/768/1280 px not run here (grid uses minmax(0,1fr), single column below 860 px, row-dims one column under 360 px).
- Keyboard and labels: every input has a label, errors are linked with aria-describedby, focus returns after shape/unit/remove/add.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:parse-number] line 331 | Comment says "No Number() on arbitrary text" but Number() runs after the regex. Reads as untrue. | Reword: Number() runs only after the strict regex. | Fixed |
| L3-2 | Low | Zone 1 receipt lines 13-16 | Lead/Security still say pending. | Later steps stamp the receipt. | Accepted |

No High or Medium findings. Not run: browser, Playwright, 320/768/1280 px (gate and QA).
