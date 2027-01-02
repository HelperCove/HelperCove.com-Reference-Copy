# standard-deviation-calculator — fixes (batch-41 Step 3 FIXER, Claude Sonnet)

- L3-1 / S2-1 (Med, [SEC:format] formatValue + [SEC:formula] devTerms): `formatValue` now keeps 10 significant digits (no 6 dp rounding) and the mean inside each deviation term uses it too. Result rows and the mean/result tails keep the spec rounding. Node on the changed code: `0.0000001, 0.0000002` → `Mean: μ = (1e-7 + 2e-7) / 2 = 0`, `Σ(x − μ)² = (1e-7 − 1.5e-7)² + (2e-7 − 1.5e-7)² = 0`; `1, 2, 4` → `(1 − 2.333333333)² + …= 4.666667`; default data → `… = 32`. Fixed.
- L3-2 (Med, Zone 2 prose): added "Common questions" with the 3 spec FAQs (text only, no ids/hooks changed). Fixed.
- Tag table: line numbers in the build report shift by +8 after the edits (formatValue header/body, FAQ block); not a source defect. Accepted.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 — Claude Sonnet — 2027-01-02
- S2-1 / L3-1 (Med, [SEC:format] formatValue + [SEC:formula] devTerms): removed the 10-significant-digit cap; `formatValue` now returns `String(x)` (zero and non-finite handling kept), so data operands keep full parsed precision. The derived mean inside deviation terms still uses 10 significant digits (computed value, not an operand). Node on the changed code: `123456789.123456` => `123456789.123456`; `1e-7` => `1e-7`; `2e-7` => `2e-7`; `0` => `0`; `-0` => `0`; `1, 2, 4` => `1`, `2`, `4`; mean `1.5e-7` => `1.5e-7`; mean `7/3` => `2.333333333`. Fixed.

## Step 6 FIXER / DEPENDENT_REVIEW round 2 — Claude Sonnet — 2027-01-02
- S2-1 / L3-1 (Med, [SEC:formula] devTerms L394): removed the toPrecision(10) conversion; the substituted mean is now formatValue(s.mean). Node on the changed logic: `123456789.123456, 123456789.123456` => `(123456789.123456 − 123456789.123456)² + (123456789.123456 − 123456789.123456)²`; `1e-7, 2e-7` => `(1e-7 − 1.5e-7)² + (2e-7 − 1.5e-7)²`; `1, 2, 4` => `(1 − 2.3333333333333335)² + …`; `1,2,3,4,5` => `(1 − 3)² + …`. Fixed.
