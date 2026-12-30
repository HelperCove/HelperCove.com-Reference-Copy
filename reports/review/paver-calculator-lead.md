# paver-calculator — Step 3 lead review (batch-29, Claude Sonnet, 2026-12-30)

Blind pass: written before opening the security report. Read: spec, build report, Zone 3 and render block (lines 272-584), CSP/SEO/FAQ lines. Static review only; no runtime run.

## Checks
- Tag table lists all 18 [SEC:] anchors; line numbers match the Grep (272 ... 862). [SECURITY] lines 395 and 509 are true.
- CSP is the exact P0 meta (connect-src 'none'). Title and meta description match the spec word for word. 3 FAQs match.
- Formulas: cell, needArea, ceil(x - 1e-9), base ft3/27, m3 x 1.3079506193143922, cost = pavers x price all match the spec. Counts and volumes use unrounded values; display uses half-up round2.
- Limits and messages are named in LIMITS and MSG. Parsing is strict digits-only plus Number and isFinite. Results use textContent only.
- JSDoc present on every function read; EDGE/WHY lines true.
- Spec test cases 1-9 follow from the code by hand (542, 516, 540, 719, $482.38, 40.00 ft3 / 1.48, 603, 1.20 / 1.57, 120). Case 10: each bad value maps to a field error.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:events-units] | Spec says a unit switch "resets numeric fields to that unit's defaults"; builder keeps waste and price (unitless). Documented as a [DECISION] in the build report but not tagged in the file. | Accept: the choice is reasonable and unit-free; see merge below. | Open |

No High or Medium findings from the blind pass.

## Merge with security report (read after the blind pass)
- S2-1 (Med) confirmed: same root as L3-1; the spec resets all numeric fields on a unit switch. Fixed in loadUnitDefaults (waste to 5, price blank).
- L3-1 closed as Fixed together with S2-1.
