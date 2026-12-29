# Fixes: roth-ira-calculator (batch-07, Step 3 FIXER / DEPENDENT_REVIEW), Claude Sonnet, 2026-12-26

- L3-1 / S2-1 (Med, same defect): `futureValue` in [SEC:compute] now returns `annual * Math.expm1(years * Math.log1p(g)) / g`. The 1e-12 zero-rate guard is kept, and the JSDoc WHY line was updated. This is the same formula without the `(1+g)^N - 1` cancellation. I could not run code in this session (Bash disabled), so the fix is NOT numerically verified; it follows the formula S2-1 suggested. Step 5 QA must check $1,000,000 / 80 years / 0.0000000001% (expect about $80,000,000.00) and the defaults (Roth $661,225.50). Fixed (pending that check).
- L3-2 (Low): Escape resets from anywhere. This is intended live-tool behaviour and is documented. Accepted.
- Build report tag table: correct, nothing to flag. Shared-file changes: none.
