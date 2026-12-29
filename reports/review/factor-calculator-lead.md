# factor-calculator — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Read: build report, Zone 3 (L239-555), events/copy blocks (L687-836). Tag table checked: all 23 `[SEC:]` anchors from Grep match the table; tag line numbers match the code.
Not run: browser, gate, Design B visual checks (read-only code review; build report cites 116 browser checks).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:parse-input] L354 | Commas and whitespace are stripped anywhere, so "1 2 3" and "1,00" parse as 123 and 100 | None: matches the live copy's lenient grouping; result shows the parsed number | Accepted |
| L3-2 | Low | [SEC:events-copy] L738-753 | Anchor name `events-copy` also covers `onExamplesClick` (chips), not only copy | None: the anchor is findable and the JSDoc is true | Accepted |
| L3-3 | Low | [SEC:copy] L775 | `copyFallback` sets inline `style.position/top` on the temporary textarea | None: CSP governs `style-src` for markup, and CSSOM writes are allowed; element removed at once | Accepted |

Checked and fine: BigInt parse after length cap, sign and digit regex; `Number(n)` only after the 10^12 limit with finite and safe-integer checks; trial division is at most 500k steps; tau and sigma formulas are exact in BigInt; classification and the n=1 case are right; MSG is the single message object; results and errors use textContent; no eval, storage or network; Copy has an API path and a fallback; the Escape decision is documented.
No High or Medium findings. No code edits needed from this review.
