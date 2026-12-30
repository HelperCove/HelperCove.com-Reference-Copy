# Sod Calculator — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-29 | Model: Codex | Fixes: none

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:parse-number]+350–352 | No length bound; adjacent digit repetitions around an optional dot backtrack quadratically on digits followed by x. Node rejection timings: 10k/20k/40k digits = 60/235/931 ms; longer pasted text blocks the UI. | Use a linear numeric grammar; enforce a named technical input-size limit before normalization and matching, with a named validation message and matching field limits. | Open |
| S2-2 | Med | [SEC:compute]+407–425 | Finite nonnegative price 10^308 passes validation; default 158 pieces makes cost Infinity, accepted and rendered/copied as ∞ instead of a two-decimal cost. | Check derived cost with Number.isFinite; return a named price field error and no result on overflow, without inventing a business price cap. | Open |

Static: P0 CSP text present with connect-src 'none'; no network/storage, unsafe HTML/evaluation sinks or attacker-controlled object keys found. DOM output uses textContent/value; download filename is fixed.
Spec: formulas, conversions, epsilon, defaults, limits and Intl display formatting inspected; default priced case verified in Node (158 pieces, $513.50). Labels, aria errors and Enter/Escape wiring inspected statically.
Scope: build report lacks a complete [SEC:] anchor/range table; literal anchor search located 18 blocks. Browser/clipboard behavior and complete cross-browser rounding not exercised.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 (2026-12-29, Codex)
- Scope: S2-1/S2-2 only; Step 3 diff, round 1 fixes and named source blocks. Fixes: none.
- S2-1 — Fixed: lines 305, 350-359 bound raw text before normalization and use a linear numeric grammar; 40/41-character boundary and malformed/valid forms verified.
- S2-2 — Fixed: lines 332, 430-431 guard non-finite cost. Original 10^308 input now returns MSG.priceBad with no result; an isolated parser stub verified MSG.priceHuge and no result on actual arithmetic overflow.
- Node: 19 targeted assertions passed; 10k/20k/40k/1M-digit malformed input rejected in 0.384/0.273/0.343/0.841 ms; maximum-length price at maximum area stayed finite; default cost $513.50 unchanged.
- No source edits, network requests or temporary files; browser/receipt validation not run in this source-fix recheck. Both rechecked findings remain Fixed; no open findings in scope.
CLEAN
