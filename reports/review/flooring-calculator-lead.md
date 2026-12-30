# Flooring calculator — Step 3 lead review (BLIND_AUDIT), 2026-12-29

Read: spec, build report, page lines 279-578 and 680-790 (constants, messages, parse, format, validate, compute, summary, read-input, render, calculate, copy). Static read only; no browser run, no contrast measurement.

## Checks
- Anchors: 20 `[SEC:]` anchors in the page match the build report table (lines 279-900). Tag table lines match the code.
- Constants: FT2_PER_M2, M2_PER_FT2, FT2_PER_YD2 = 9, BOX_EPSILON 1e-9 match the spec.
- Formulas: area = L x W; wasteArea = area x (1 + waste/100); boxes = ceil(wasteArea / coverage - 1e-9) before any rounding; display round2 half-up; ft2/m2/yd2 conversions as spec. Test cases 1-10 trace correctly by hand.
- Validation: the five spec texts are word for word; ranges 0.5-300 ft / 0.15-90 m, waste 0-50, coverage >0 and <=10,000, price >=0. Blank coverage/price hide boxes and cost.
- Inputs: parseNum uses a 32-char cap, plain-decimal regex, Number() and isFinite; no eval or Function. Result text uses textContent only. No storage or network in the read blocks.
- JSDoc present on every function read; EDGE/WHY lines are true.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:validate-input] 462 | Width <= 0 shows "Enter a length greater than 0" (spec wording names length only) | None; spec gives one text for L or W | Accepted |

No High or Medium findings. Not verified here: Design B contrast, 320/768/1280 layout, prose and FAQ blocks, SEO tags (outside the read scope).
