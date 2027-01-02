# gravel-mulch-calculator — build report (batch-42, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/gravel-mulch-calculator.html` — 1 file, 1,597 lines, 86,711 B raw / 21,668 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); SHA line in the page says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-21), Zone 2 CSS (L29-130) + markup (L134-398), Zone 3 logic (L401-1050), Zone 4 controller + theme/web-only (L1052-1595).
- **Functions:** 44 named `function` declarations, each with a JSDoc header, plus inline callbacks; 47 JSDoc blocks in all.
- **`[SEC:]` anchors:** 24, all unique. Risk tags: 1 `[LIMIT]` (L403), 1 `[DECISION]` (L437), 3 `[SECURITY]` (L516 parseNumber, L670 compute, L1053 controller), 0 `[ASSUME]`, 0 `[TODO-REVIEW]`, 0 `[PERF]`.
- **CSP:** P0 exact (L32): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network, no third-party code.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 516 (`parseNumber` parsing typed text), 670 (`compute` validates every typed field before math), 1053 (controller state and textContent rendering) |
| `[LIMIT]` | 403 (`LIMITS`: dims 1,000,000 ft, warn 1,000 ft, depth 1,200 in, density ≤500, waste 0–30%, bag ≤1,000 ft³, warn 10,000 bags) |
| `[DECISION]` | 437 (gravel densities are rough planning midpoints; mulch types label only) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

constants-limits 402 · constants-conv 424 · constants-materials 436 · constants-msg 456 · parse-number 517 · presets 551 · unit-convert 620 · round 656 · compute 671 · format 884 · describe 933 · summary 1006 · controller-state 1054 · errors 1101 · render-result 1168 · material-ui 1262 · presets-ui 1308 · units-ui 1336 · events 1383 · copy 1448 · reset 1475 · init 1503 · theme 1533 · web-only 1582

## What was built vs the spec

- Material group Gravel / Mulch; gravel presets Pea gravel 100, Crushed stone 100, River rock 100, Road base 105, Decomposed granite 100, Sand (dry) 95, Custom (blank density); typing a different density flips the list to Custom. Mulch types set the label only.
- Units Imperial (ft, in) default / Metric (m, cm). The switch converts length, width, diameter, area, depth and bag yield exactly; depth presets 2/3/4 in ↔ 5/7.5/10 cm; bag presets 2/3/1 ft³ ↔ 50/40 L (gravel 0.5 ft³ ↔ 14.16 L).
- Shape Rectangle (default 10 ft × 20 ft), Circle (diameter), Direct area. Depth default 3 in / 7.5 cm preset buttons. Waste default 10% gravel / 5% mulch (changes on material switch only when not edited, range 0–30%).
- Bags: yield, optional label, optional price. Gravel bulk: price per ton, delivery fee (0 allowed), minimum order, order increment (rounds up to 6 decimals with 1e-9 guard), truck capacity. Mulch bulk: price per cubic yard only.
- Outputs: result card headline + volume line with the other system, four stat tiles (gravel) or three (mulch), amber warnings box, 15-row details table with "Not entered" for blank optional fields, bag-versus-bulk comparison in whole cents or `Comparison not ready. Check or add: …`, Copy summary (plain text with planning note), Reset.
- Inline blocking messages replace stale results; all page text in `MSG`; output rendered with `textContent` only; keyboard labels, aria, theme toggle, skip link, two footer panels, works from `file://`.

## Self-check

- `node --check` on the extracted page script: PASS. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/network/`Math.random`/`alert`.
- Node test of Zone 3 on a temp copy: 81/81 checks pass — spec cases 1–11 (case 1: 200 ft², 66.6667 ft³, 2.469 yd³, 73.3333 ft³, 7,333.3 lb, 3.667 tons, 147 bags; case 2: $882.00 bags vs 4 tons order, $255 total, 1 load, bulk cheaper by $627.00; case 3: order 5 tons (minimum applied), $200, excess 1.667 tons; case 4: 78.5398 ft², 13.08997 ft³, 27 bags; case 5: 100 ft³, 200 bags; case 6: 50 ft³, 25 bags, $112.50; case 7: 52.5 ft³, 27 bags; case 8: 15 m², 0.75 m³, 750 L, 825 L, 17 bags; case 9: 14 bags; case 10: 7,700 lb, 3.85 tons, 4 tons order; case 11: all seven validation messages), parseNumber (`12.5`, `1,200`, `$6`, reject `1,5` and text), warnings, comparison-not-ready text, mulch bulk, unit conversions, presets, round-up guard, headline, 15 detail rows, summary text.
- Headless Chromium (`file://`): default estimate shows 110 bags for 10×20 at 3 in; case 1 147 bags and rows; case 2 comparison text; length 0 shows error and hides result/details/compare boxes; material switch to mulch sets waste 5, bag 2 ft³, hides gravel fields and weight tile; copy sets a status line; metric switch converts length to 3.048 and default bag to 50 L; reset clears fields, sets gravel/10%/Imperial and hides results; theme toggles; no sideways scroll at 320/768/1280 px; saved copy hides `[data-web-only]` and removes brand href; 0 console errors, 0 external requests.
- Not run: the repo gate (left to the router), the Playwright suite, real screen-reader and Firefox/Safari visual check, clipboard paste into another app.

## Notes and decisions

- `[DECISION]` Waste is blocked at 0–30% because the spec gives that blocking message; the "more than 50% extra" amber warning is kept in code but cannot trigger while the 30% cap holds.
- `[DECISION]` Initial waste default is 10% for gravel and 5% for mulch; the spec's "default 5" bullet also names the v1 gravel default 10, so the material default is used. Reset restores Pea gravel with density 100 and waste 10, and clears the other fields as the spec says.
- `[DECISION]` On a unit switch, a bag yield equal to the old default preset switches to the new default preset (2 ft³ ↔ 50 L); any other value converts exactly (ft³ × 28.316846592).
- `[DECISION]` Bulk order tons, truckloads and the order notes show "Not entered" until at least one gravel bulk field is filled, so an estimate that does not use bulk does not show a made-up order.
- `[IMPROVE]` The direct-area shape has no dimension warning (only length/width/diameter are checked against 1,000 ft).
