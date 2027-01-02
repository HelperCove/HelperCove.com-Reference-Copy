# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-02

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:compute]+776–854 | Finite inputs can overflow derived values while returning ok:true: direct area 1 followed by 308 zeros, depth 1200, waste 10, density 100, bag 0.5, bag price 6, bulk price 45, delivery 0 gives infinite volume/bags and a false same-cost comparison. Bag yield 0. followed by 320 zeros then 1 also gives infinite bags. | Check derived volumes, counts, weights, orders, costs and cents for finiteness before returning success; block affected fields without inventing spec caps. | Open |
| S2-2 | Med | [SEC:presets]+604,617 | Gravel metric default truncates the exact 0.5 ft³ conversion: the default 10×20 ft bed, 3 in depth, 10% waste gives 110 bags Imperial but 111 after switching to metric with 14.158423 L bags. | Derive the gravel metric preset/default from 0.5 × CONV.FT3_TO_L without truncation; retain display-only rounding. | Open |
| S2-3 | Med | [SEC:unit-convert]+650–654 | Unit conversion rounds input values to six decimals despite the exact-conversion requirement: positive depth 0.0000001 in converts to 0 cm, turning a valid estimate invalid. Custom yields also lose precision. | Preserve numeric precision in converted input text; reserve rounding for displayed results and specified order increments. | Open |
| S2-4 | Low | [SEC:constants-msg]+466–468 | Metric dimension errors claim a 1,000,000 m limit, but compute enforces 304,800 m (1,000,000 ft): length 304801 m is rejected with the wrong limit. Width and diameter share the mismatch. | State the converted 304,800 m limit consistently in all three messages. | Open |

Checks: all 24 anchors match the index; exact P0 CSP is at source L25 (build report's L32 is inaccurate). Static scan found no network/storage/dynamic-code or HTML injection sinks; user text uses textContent, clipboard is click-triggered, download names are fixed, and object keys are fixed. Numeric regexes have no nested ambiguous repetition; numeric text has no explicit size cap. Native controls have labels and click/input wiring. Node reproduced all four findings using the unchanged pure logic; no browser/gate run.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02

| ID | Severity | Where | Recheck evidence and required action | Status |
| :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:compute]+842–869 | Original area 1 followed by 308 zeros with depth 1200 and original bag yield 0.(320 zeros)1 now return ok:false. However, default bed with bag price 1 followed by 305 zeros, bulk price 1 followed by 307 zeros and delivery 0 returns ok:true: bag cost 1.1e307, bulk total 2.75e307, yet “Both options cost about the same.” Both cents intermediates overflow; derived guard omits them. Validate comparison/cents intermediates before success and block overflow without invented caps. | Open |
| S2-2 | Med | [SEC:presets]+605,618 | Metric preset/default are exactly 14.158423296 L; default 10×20 ft, depth 3 in, waste 10 gives 110 bags Imperial and metric (3.048×6.096 m, 7.62 cm). | Fixed |
| S2-3 | Med | [SEC:unit-convert]+655 | Original 0.0000001 in now converts to 0.000000254 cm. But 0.0000000000000000000001 in still converts to 0 cm because maximumFractionDigits:20 rounds it away. Preserve positive converted values and emit parseable decimal text without the fixed fractional cutoff. | Open |
| S2-4 / L3-1 | Med | [SEC:constants-msg]+466–468 | Each of length, width and diameter accepts 304800 m and rejects 304801 m with the matching “304,800 m or less” message. | Fixed |

Scope: changed security blocks and their pure-function dependencies only; Node numerical rechecks, no source edits. No browser, network, full-suite or receipt-only run. L3-2/L3-3 were outside this security recheck. Two initial range-extraction attempts failed with syntax errors before tests ran; corrected extraction completed and produced the evidence above. Ledger appended with Pass 6 / Entry 6 and Fix rows 7–10; earlier rows/entries preserved.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-02

| ID | Where | Evidence | Status |
| :--- | :--- | :--- | :--- |
| S2-1 | [SEC:compute]+867 | Cents and cents difference are now included in the finite guard. Default bed with bag price 1 followed by 305 zeros, bulk price 1 followed by 307 zeros and delivery 0 returns ok:false with too-large errors under depth/bagYield. Mulch cents overflow also blocks. Original direct area 1 followed by 308 zeros/depth 1200 and bag yield 0.(320 zeros)1 both block. Normal default remains 110 bags; worked case remains 147 bags, bulk $255, saving $627. | Fixed |
| S2-3 | [SEC:unit-convert]+655–661 | 0.0000000000000000000001 in converts to 0.000000000000000000000254 cm and back; resulting metric estimate remains valid. Original 0.0000001 in converts to 0.000000254 cm. Also verified 10 in → 25.4 cm, 3.048 m → 10 ft, negative tiny value and positive-exponent expansion. Every emitted decimal tested is accepted by parseNumber. Fixed fractional cutoff is removed. | Fixed |

Validation: 14 scoped Node checks passed against unchanged source functions and required dependencies. Test script created only in system temp and deleted in finally. No browser/full gate/receipt-only check; this was a source-security recheck. Appended ledger Pass 8 / Entry 8 and Fix rows 13–14; earlier ledger content preserved outside authorized snapshot/Next-row updates.
CLEAN
