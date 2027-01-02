# gravel-mulch-calculator — Step 3 lead review (batch-42, REVIEWER / BLIND_AUDIT, Claude Sonnet)

Scope: Zone 3 (L400-884) read against the spec; 24 `[SEC:]` anchors grepped and match the build report index. Zone 2/4 markup, CSS and controller were not read in full (effort low).

## Checked, no defect
- CSP P0 per build report; constants match spec (conversions, limits, densities, presets).
- compute(): area, depth, volume, ceil(x − 1e-9) bags (min 1), weight, min order, increment (6 dp), truckloads, whole-cent comparison, warnings all follow the spec.
- parseNumber: `12.5`, `1,200`, `$6` accepted; `1,5` rejected; no NaN; optional fields distinguish blank from zero.
- Messages in MSG match spec wording; no eval, innerHTML or storage seen in Zone 3.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:constants-msg] L463-468 vs [SEC:compute] L685 | Metric length/width/diameter cap is 1,000,000 ft = 304,800 m (dimMax), but the metric messages say "1,000,000 m or less". A visitor typing 400,000 m is told the limit is 1,000,000 m while being blocked. | Change the three metric messages to "304,800 m". | Open |
| L3-2 | Low | [SEC:constants-msg] L475 | Metric bag max is 1,000 ft³ = 28,316.846592 L but the message says "28,316 L"; 28,316.5 L passes while the message says 28,316 or less. | Say "28,316.8 L". | Open |
| L3-3 | Low | [SEC:compute] L700 | Direct-area shape has no upper cap or dimension warning (already noted as [IMPROVE] by the builder). Huge areas are bounded only by the bag-count warning. | Accept; spec limits name lengths only. | Open |

Not run: browser checks of Design B, themes, 320/768/1280 px, file:// (left to QA in Step 5).
