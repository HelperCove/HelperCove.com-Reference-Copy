# Lead review: 1099-quarterly-tax-calculator (batch-07, Step 3 REVIEWER / BLIND_AUDIT)
Claude Sonnet, 2026-12-26. Written before opening the security report. Read: tag table, Zone 3 and Zone 4 script (lines 340-1444). Markup/CSS (Design B, contrast, 320/768/1280) not read or run: UNVERIFIED.

Tag table check: Grep found 23 `[SEC:]` anchors; the build report lists the same 23. Tag line numbers match (344, 346, 371, 498, 499, 730). OK.
JSDoc: every function in the script has a header. `[SEC:]` anchors match the code that follows them. No innerHTML/eval/new Function/storage/network in the script.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:parse-money] line 492 `roundHalfAway` | `Math.abs(n)*factor` is a float product, so ties like 1.005 (x100 = 100.49999999999999) round down. Display and parsed input then differ by a cent from half-away-from-zero, which the JSDoc promises. | Snap the product with `Number(x.toPrecision(15))` before `Math.round`. | Open |
| L3-2 | Low | [SEC:parse-money] line 510 | The 40-character field cap is a bare literal; the brief wants limits in named constants. | Add `MAX_FIELD_CHARS = 40` in [SEC:constants] and use it. | Open |
| L3-3 | Low | [SEC:events-actions] line 1432 | Escape resets the form from any focus, so a stray Escape while typing wipes inputs. Matches the live tool and is a kept shortcut. | None. | Accepted |
| L3-4 | Low | [SEC:export] line 1282 | Blob URL is revoked right after `click()`. Works in current browsers; not verified in a real browser. | None; leave for QA. | Accepted |

Rubric: CSP/0-net PASS by static read (no network or storage APIs in the script; CSP meta not re-read). Big 5 and Design B UNVERIFIED (no browser run).
