# Lead review: calorie-tdee-calculator (batch-06, Step 3, Claude Sonnet)
Blind pass written before opening the security report. Read: the whole page (1,198 lines), build report, ledger.

## Checks
- CSP: exact P0 meta line; no network, storage, innerHTML, outerHTML, document.write, eval or new Function (static read). The only DOM writes are textContent.
- Formulas: Mifflin-St Jeor 10w + 6.25h - 5a + 5/-161, five factors, NIST unit factors, half-up rounding; match the worked example in the prose (1,780 / 2,759 / 2,259). Not run in a browser.
- Inputs: parseNumber caps length, uses an anchored regex and Number(); blank, NaN and out-of-range inputs give messages from MSG. Limits are in LIMITS and MSG texts match them.
- Notes: JSDoc is on every named function; the 27 [SEC:] anchors in the file are unique and sit above the code they name. Tag table lines match the source for all 14 listed tags.
- Design B (static read only): band, workspace, .keep, prose and footer with ledger link and 2 closed panels are in order. Hue class on body, tokens only, no gradients, shadows or web fonts. Contrast of the token pairs looks fine in both themes. Not rendered at 320/768/1280 px or from file://.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | build report tag table | Table lists no [SEC:] anchors (merged with S2-1 from the security report; map in fixes.md) | Full anchor map written in fixes.md; build report not edited | Accepted |
| L3-2 | Low | [SEC:events-inputs] 1163-1169 | First click on a unit or sex chip shows "Check these fields" errors for fields the user has not reached yet | None; matches live behavior, no data risk | Accepted |
| L3-3 | Low | markup 218 | `aria-labelledby` on a plain div (no role) is ignored by screen readers; the h2 still names the area visually | None; harmless | Accepted |
| L3-4 | Low | [SEC:events-actions] 1187 | Escape anywhere clears all fields | Kept: brief says keep shortcuts | Accepted |

No High or Medium findings. No source edits needed.
Not verified: browser rendering, theme button, file:// saved copy, clipboard, Blob download (Step 4/5).
