# Lead review — ideal-weight-calculator (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)
Scope: tag-table ranges (lines 284-853, Zones 3-4), plus targeted Grep of Zones 1-2 markers. Tag table checked: all 16 `[SEC:]` anchors on the page are listed, lines match.

Rubric 1-7 (static read; no browser run, so visual/contrast/scroll rows stay UNVERIFIED)
- Engine: coefficients match the cited formulas (Devine, Robinson, Miller, Hamwi); inches over 60; BMI band uses cm/100; EPS-nudged round1 used for every row; Intl.NumberFormat en-US with toFixed fallback.
- Input: parseNumber caps 12 chars, strict regex, finite check; height bounds rejected not clamped; imperial integers only, inches 0-11; sex whitelist.
- DOM: textContent only; no innerHTML/outerHTML/eval/new Function/document.write; no storage or network (Grep clean); one MSG object; limits named constants.
- Notes true: JSDoc on every named function, [SEC:] anchors match code, [SECURITY]/[LIMIT] tags present.
- Shell: .keep and [data-web-only] hidden on file://; .scroll overflow-x scoped to the table only; theme in memory only; CSP meta present, no external URLs except two rel=noopener links.
- Design B: no gradient, shadow or web-font hits in Grep.

Findings
| ID | Sev | Where | Problem | Fix | Status |
| L3-1 | Low | [SEC:events-form] 748-750 | Escape anywhere on the page resets the form, including while typing a height. | Keep: matches live shortcut, brief says keep shortcuts; focus returns to cm field. | Accepted |

No High or Medium findings. Not verified here: contrast 4.5:1, 320/768/1280 layout, saved-copy run (left to Step 5 QA).
