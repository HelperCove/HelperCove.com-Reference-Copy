# solar-array-payback-estimator — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-30)

Scope: Zone 3 (310-668) and Zone 4 (671-1006) read in full; Zone 2 markup/CSS and Design B visuals not opened (no browser run in this step).
Tag table check: 24 `[SEC:]` anchors found by Grep, all 24 in the page; 7 risk-tag line numbers match the code. Table is correct.

## Spec match (code read)
- Constants DAY_MONTH 30.44, DAY_YEAR 365, FT2_PER_M2, MAX_PAYBACK_YEARS 40 named. Formulas, ceil with 1e-9, net cost, generation, savings, simple payback match spec.
- Rising payback loop matches spec rule (n-1 + remainder / savings in year n), capped at 40, "n/a" at price $0.
- Ranges for all 10 fields per unit match spec; messages in `MSG.errors`; no result block on error.
- Rounding half-up via decimal-string shift; Intl en-US; Number() after strict regex plus isFinite.
- textContent only; no storage, network, eval, innerHTML in the blocks read.
- Worked cases 1-10 were not re-run here; code paths reviewed against the numbers by reading only.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:events-form] line 816 | Status line looks up `MSG.errors[firstFieldId]`; for roof fields the id is `roofArea`/`panelArea` but the message keys are `roofAreaSqft` etc., so the status line is blank (the inline error still shows) | Use the first error message text directly: `checked.errors[Object.keys(checked.errors)[0]]` | Open |
| L3-2 | Low | [SEC:events-bind] line 937 | Escape anywhere on the page resets the whole form, including while typing; matches the build report and brief ("Reset and Escape restore all defaults") | None; documented behaviour | Accepted |

No High or Medium findings.
