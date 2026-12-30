# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-29

Static review: all nine SEC anchors match the build table; exact supplied P0 CSP, no network/storage sinks, no dynamic code/HTML sinks, fixed download name and plain-text clipboard; fixed field keys prevent user-controlled prototype writes. Labels, aria errors and Enter/Escape wiring checked statically.
Validation: defaults, limits, factors and epsilon formulas match spec. Node arithmetic probes confirmed the findings below; no browser or gate run.

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:format-number]+403–406 | Width 10.075 ft, height 1 ft displays area 10.07 instead of required half-up 10.08; adding Number.EPSILON does not reliably fix decimal ties. | Use reliable decimal half-up rounding for area and cost; verify ties including 10.075. | Open |
| S2-2 | Med | [SEC:compute]+384; [SEC:format-number]+405 | Valid finite price 1 followed by 308 zeros makes six-roll cost Infinity; price 1 followed by 306 zeros gives finite cost but formatting times 100 overflows to infinity. No derived finite checks. | Guard derived cost and avoid formatter scaling overflow; use a named validation message when a result cannot be represented, without inventing a price cap. | Open |
| S2-3 | Med | [SEC:cut-length]+334–336; [SEC:compute]+377–380 | Repeat 0. followed by 308 zeros and 1 is finite and within limits, but height/repeat overflows; default dimensions incorrectly report the roll too short with cut length infinity. | Handle arithmetic overflow safely for allowed tiny repeats and check derived values before rendering; preserve the specified formulas and bounds. | Open |
| S2-4 | Low | [SEC:controller]+583,746 | Unit-change and calculate-first messages are inline literals despite the one-MSG requirement. | Name both messages in MSG and reference them from the controller. | Open |

Fixes: none.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-29
Scoped current-block Node execution and static message review. Fixes: none; browser and full gate not run.
| Finding | Recheck result | Current status |
|---|---|---|
| S2-1 / L3-1 | [SEC:format-number]+410–412: 10.075 now rounds correctly; width 1000 × height 1.0000049999999998 displays 1000.01, expected 1000.00. Remove lossy toPrecision(15) pre-rounding; verify either side of half-cent boundaries. | Open (Med) |
| S2-2 / L3-2 | [SEC:compute]+389: overflow probes fail safely, but invented 1e300 cap rejects finite six-roll cost 6e300 for price 1 followed by 300 zeros. Use representability checks and safe formatting without an unspecified cap. | Open (Med) |
| S2-3 / L3-2 | [SEC:compute]+381: repeat 0. followed by 308 zeros and 1 returns named MSG.tooBig failure before non-finite cut output renders. | Fixed |
| S2-4 | [SEC:constants]+304–305; [SEC:controller]+603,766: both messages reference MSG constants. | Fixed |
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-29
Scoped review of r1 changes; nine Node probes using exact inspected functions/guard passed. Initial combined extraction had a syntax error; corrected probes ran successfully. No browser/full gate run. Fixes: none.
| Finding | Recheck result | Current status |
|---|---|---|
| S2-1 / L3-1 | [SEC:format-number]+408–426: 10.075 → 10.08; 1000 × 1.0000049999999998 → 1000.00; above-tie 1000.0050000000001 → 1000.01; 1e-7 → 0.00. Lossy pre-rounding removed. | Fixed |
| S2-2 / L3-2 | [SEC:compute]+389: invented cap removed. Six-roll costs for decimal prices 1e300 and 1e306 pass finite guard and format without NaN/infinity; price 1e308 overflows and triggers the guard returning MSG.tooBig. | Fixed |
Earlier S2-3/S2-4 closures remain unchanged; not rechecked this round. No open security findings remain.
CLEAN
