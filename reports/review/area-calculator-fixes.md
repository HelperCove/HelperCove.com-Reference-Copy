# Fixes — area-calculator (batch-17, Step 3 FIXER / DEPENDENT_REVIEW)

Security report (S2): CLEAN, no findings. Lead report: 3 Low, no High or Medium. `src/area-calculator.html` not edited.

- L3-1 (Low, [SEC:events] 860): Escape resets from anywhere. Kept as in the template. Static read. Accepted.
- L3-2 (Low, [SEC:parse-number] 365): exponent input rejected for live parity (`[DECISION]` in the build report). Static read. Accepted.
- L3-3 (Low, [SEC:render-fields] 661): `min="0"` allows 0 in the spinner, and 0 gets a clear error message. Static read. Accepted.

Build report tag table: correct, no change needed. No shared-file change needed.
