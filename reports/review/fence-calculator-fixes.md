# fence-calculator — fixes log (Step 3 FIXER, Claude Sonnet, 2026-12-29)

- S2-1 / L3-2: [SEC:rounding] `round2` now `Math.round(Number((v*100).toPrecision(12)))/100`; the 1e-9 shift is gone (EPS stays only in `computeSections`). 1.004999999 → 1.00, 1.005 → 1.01 by reasoning on the arithmetic; not re-run in Node. Fixed.
- S2-2 / L3-1: removed `MAX_DIGITS`, `MSG.tooLong` and both digit checks; ranges bound lengths, rails and bags; added a finite-cost guard in [SEC:compute] so a huge price errors instead of showing $0.00. JSDoc updated. Static check only. Fixed.
- S2-3: tag table lists risk tags, not the 22 [SEC:] anchors (Grep confirms 22). Needs a complete anchor map from the review workflow; no page edit. Removing the MAX_DIGITS `[LIMIT]` line moved the table's line numbers above 263 down by 1. Accepted.
- L3-3: `hue-home` kept (hub is home-and-project). Accepted.
Shared change needed: none. Browser, contrast and gate: not run.

## Step 6 FIXER / DEPENDENT_REVIEW — round 1 — Claude Sonnet — 2026-12-29
- S2-1 / L3-2: [SEC:rounding] `round2` now returns 0 below 0.005 and v at or above 1e15; otherwise `Number(Math.round(Number(Number(v.toPrecision(15)) + "e2")) + "e-2")`. 15 significant digits clear float noise, and the decimal-exponent shift avoids the 12-digit truncation: 1.004999999999 → 1.00, 1.005 → 1.01, 1000000000000.01 keeps .01 by reasoning; not re-run in Node. Fixed.
- S2-2 / L3-1: [SEC:compute] removed both worst-case price guards; after cost is summed, a non-finite cost returns a field error on the price whose own product overflowed. Price 1e304 with two posts now gives a finite 2e304. Static check only. Fixed.
Shared change needed: none.

## Step 6 FIXER / DEPENDENT_REVIEW — round 2 — Claude Sonnet — 2026-12-29
- S2-1 / L3-2: [SEC:rounding] `round2` now shifts the shortest round-trip string of v: `Number(Math.round(Number(String(v) + "e2")) + "e-2")`; toPrecision removed, so no digits are dropped. Between 0.005 and 1e15 String(v) has no exponent. 10000000000000.01 keeps .01; 1.004999999999999 gives 1.00; 1.005 gives 1.01 by reasoning; not re-run in Node. Fixed.
- S2-2 / L3-1: confirmed Fixed by round 2 security recheck; no edit.
Shared change needed: none.

## Step 6 FIXER / DEPENDENT_REVIEW — round 4 (owner fix) — Freebuff — 2026-12-30
- S2-1 / L3-2: [SEC:rounding] `round2` now reads the shortest round-trip decimal string of v, splits whole and fraction digits, rounds half-up in whole cents with BigInt (`BigInt(whole + frac.slice(0,2))`, plus one cent when the third fraction digit is 5 or more), and rebuilds the decimal string before `Number(...)`. No binary `*100` / `e2` shift, so large values keep the cents: 999999999999999.9 -> 999999999999999.90 display; two posts at 499999999999999.94 show 999,999,999,999,999.90. Below 0.005 gives 0; at or above 1e15 returns v (unchanged rule). Node run on the new function: 13 cases, 1.004999999->1.00, 1.005->1.01, 2.675->2.68, 0.005->0.01, 1000000000000.01 and 10000000000000.01 keep cents, 999999999999999.9 -> 999999999999999.9, 1e15 and 2e304 pass. Fixed.
Shared change needed: none.
