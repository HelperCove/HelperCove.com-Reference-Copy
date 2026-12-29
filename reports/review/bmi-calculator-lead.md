# bmi-calculator lead review (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)
Written before opening the security report. Read: full page, build report, ledger. Nothing was run (no shell): all checks are by reading.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:parse-number] 302 | `replace(/,/g,"")` accepts any comma. "1,75" in the cm field reads as 175 cm and "9,5" kg as 95 kg: European decimal commas give a silently wrong BMI. | Strip commas only for strict thousands grouping (`1,234.5`); otherwise leave them so NUM_RE rejects. | Open |
| L3-2 | Low | [SEC:parse-number] 301 | Length cap 40 is an unnamed literal (brief: limits in named constants). | Add `MAX_INPUT_LEN` in [SEC:constants]. | Open |
| L3-3 | Low | [SEC:state] 432, [SEC:render] 452, [SEC:copy] 503, [SEC:events-main] 530, 539 | Named helpers `$`, `flag`, `legacy`, `say`, `reset` have no JSDoc (rule: JSDoc on every function). | Add short JSDoc. | Open |
| L3-4 | Low | build report tag table | Table lists no [SEC:] anchors (13 exist, lines 239-599) and says 14 functions; there are 15 named ones. | Note correct list in fixes file; report not rewritten. | Open |
| L3-5 | Low | [SEC:compute] 379 | BMI 24.90 to 24.99 is "Healthy weight" but the range line says "above the range", and a rounded 25.0 shows as Healthy (table says 25.0 is Overweight). Caused by the [DECISION] unrounded rule from the live tool. | Accept: matches live behaviour. | Open |
| L3-6 | Low | Zone 2 markup 183, 186 | Inline `style="margin:0"` in two places (Design B: tokens in CSS). | Accept: harmless, CSP allows it. | Open |
| L3-7 | Low | Zone 2 markup 180 | Results panel is not a live region, so screen readers get no result announcement. | Accept: live region on each keystroke would be noisy; QA to judge. | Open |

## Checked, no finding
- CSP equals P0 text; no network, storage, eval, innerHTML; all output via textContent/.value.
- Shell order, hue-text on body, light and dark tokens, no gradients/shadows/web fonts; grids use minmax(0,1fr) so 320 px should not scroll sideways (not measured).
- file:// path hides [data-web-only] and removes brand/category hrefs; theme toggle sets data-theme in memory.
- Limits, MSG range strings and LIMITS agree (kg 10-500, lb 22-1,102, cm 50-250, 1 ft 8 in to 8 ft 2 in, age 0-120). Hand trace: 70 kg / 175 cm = 22.9.
- Contrast, 320/768/1280 layout, keyboard order: UNVERIFIED (no browser).
