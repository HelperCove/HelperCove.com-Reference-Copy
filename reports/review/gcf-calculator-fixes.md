# gcf-calculator — fixes (batch-18)

- L3-1 (Low, [SEC:parse-list] L388): removed the stray "[]" from the JSDoc WHY line in src/gcf-calculator.html; comment only, no code change. Fixed.
- L3-2 (Low, [SEC:gcd-big] L335): gcdBig is not called (compute uses gcdPair). Left in place; harmless pure helper with JSDoc. Accepted.
- S2-x: security report had no findings. Build report tag table checked against the code: correct, no change needed.
