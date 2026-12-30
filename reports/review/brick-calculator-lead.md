# brick-calculator — Step 3 LEAD (BLIND_AUDIT), Claude Sonnet, 2026-12-30

Read: brief, build report, spec, page lines 255-898 (Zone 3 logic, Zone 4 controller). Zone 2 CSS/markup not re-read beyond Grep checks (CSP, title, description).

## Checks
- Tag table matches code: [SECURITY] 384/575/620, [LIMIT] 267/272, [DECISION] 264/277 all at the stated lines. 30 `[SEC:]` anchors found by Grep, all in the build report count; risk-tag anchors (parse-input 383, compute 401, rounding 320, render-result 619) correct.
- CSP is the exact P0 line (connect-src 'none'). No innerHTML/outerHTML/eval/new Function/document.write/storage/fetch hits. Title and meta description match the spec word for word.
- Formulas match spec: cell = (L+j)(H+j); bricks = max(0, ceil(net x (1+waste/100) / cell - 1e-9)); per area = areaFactor / cell (144/21 = 6.86; 1e6/cell metric). Counts use unrounded values; display uses half-up round2.
- Limits and defaults match spec for both unit systems. Openings checked against gross (EPS tolerance), negative openings and price < 0 give field errors, no result on any error.
- Spot arithmetic: t1 160 ft2, 1,097.14 -> 1,098; t2 24,192 in2 -> 1,152; t8 15,750,000 / 16,875 = 933.33 -> 934. All consistent with the code path.
- Inputs read with a decimal regex plus Number() and isFinite; JSDoc present on every function seen; textContent only.

## Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:messages] 299 | `copyFail` says "select the formula text and copy it by hand", but the summary is not the formula line; the wording is a little loose. | Keep: the formula text is on screen and selectable; the spec only asks for a plain message. | Accepted |
| L3-2 | Low | [SEC:events-keys] 809 | Escape anywhere on the page resets the form (documented in EDGE). | Keep: matches the site calculator pattern. | Accepted |

No High or Medium findings. Not run: browser checks (contrast, 320/768/1280 layout, file:// copy); no browser in this step.
