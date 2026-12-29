# Lead review: sales-tax-calculator (batch-05, Step 3 REVIEWER / BLIND_AUDIT)
Claude Sonnet, 2026-12-26. Read: brief, build report, full page. Security report NOT read before writing this section. Nothing was run (no shell); all checks are by reading.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:parse-amount] 278-279 | Length cap runs after commas are stripped, so "1,,,,...(any length)" skips the 32-char cap that the comment and constants promise (rate checks raw length). | Check raw.length before the replace; same line count. | Open |
| L3-2 | Low | build report tag table / anchors | Report says 14 [SEC:] anchors; the page has 13 (lines 218-613) and the report lists 13 names. Table line numbers for tags are correct. Builder report is not edited by this step. | Accepted: note only. | Open |

## Rubric by reading
- CSP: meta equals P0 text; no network, storage, CDN, ads. UNVERIFIED in browser.
- Security: textContent only; no innerHTML/eval/new Function; Blob URL revoked; fixed download name. BigInt math, half-up rounding correct by hand (100 at 7.125 gives 7.13; reverse 107.13 gives 100.00).
- Big 5: empty, negative, letters, exponent, huge all rejected by NUM_RE and caps. UNVERIFIED in browser.
- A11y: labels, aria-describedby ids exist (rateHint, amountErr, rateErr), role=alert, live status, 44px targets, focus ring. Theme button and file:// hiding wired.
- Design B: shell order, hue-money body, tokens only, no gradients/shadows/web fonts, .keep with Download + Inspect, footer with ledger link and 2 closed details. Contrast and 320/768/1280 layout UNVERIFIED (not rendered).
- JSDoc and anchors match the code.
