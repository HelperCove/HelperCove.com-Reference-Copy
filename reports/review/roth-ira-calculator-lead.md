# Lead review: roth-ira-calculator (batch-07, Step 3 REVIEWER / BLIND_AUDIT), Claude Sonnet, 2026-12-26

Scope: Zone 3 and Zone 4 script (lines 375-1349) read in full, plus a grep of the whole page for gradients, shadows, web fonts, links and imports. Security report not opened at the time of writing. CSS and markup were not read line by line; the Design B check was grep-only and no browser was run.

## Notes vs code
- The 18 [SEC:] anchors on the page match the build report list. The tag table is correct: lines 390, 402, 404, 406, 415, 475, 618 and 842 hold the tags it names.
- JSDoc is present on every function I read, including nested helpers. No innerHTML, outerHTML, document.write, eval or new Function. No storage or network calls. The download name is fixed.
- All messages live in MSG; limits are named in CONFIG and MAX_INPUT_CHARS.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute] 589-594 | `futureValue` computes `(1+g)^N - 1` directly. For a tiny valid rate (about 1e-10 % and below, above the 1e-12 cutoff) the subtraction cancels and the balance is wrong (Math.pow(1+g, N) rounds to a multiple of 2^-52; size of the error not measured by me). | Use `Math.expm1(years * Math.log1p(g)) / g`. It is stable for small g and equals the same formula otherwise. Keep the 1e-12 guard. | Open |
| L3-2 | Low | [SEC:controller] 1278-1280 | Escape resets the whole form from anywhere on the page, including while typing in a field. This is intended behaviour from the live tool and is documented in the JSDoc. | None. | Accepted |

Design B: grep found no gradient, shadow, web font, @import, link tag or external request. Only the two GitHub links (Inspect Annotated Source and the ledger link) and the SVG namespace string appear. Contrast, 320/768/1280 px layout, theme and saved-copy behaviour are UNVERIFIED (no browser run; QA Step 5 owns those).
