# roofing-calculator — build report (batch-41, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/roofing-calculator.html` — 1 file, 1,008 lines, 53,534 B raw / 15,496 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); SHA line in the page says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-23), Zone 2 CSS (L29-131) + markup (L135-303), Zone 3 logic (L306-589), Zone 4 controller (L591-1004).
- **Functions:** 31 named `function` declarations, each with a JSDoc header, plus inline arrow callbacks.
- **`[SEC:]` anchors:** 32, all unique, each block under 60 lines. Risk tags: 1 `[LIMIT]`, 3 `[DECISION]`, 1 `[SECURITY]`, 0 `[ASSUME]`, 0 `[TODO-REVIEW]`.
- **CSP:** P0 exact (L32): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 815 (fallback copy textarea + execCommand) |
| `[LIMIT]` | 308 (`LIMITS`: pitch 0-24, waste 0-50, bundles 1-10, 100 ft²/square, ft²/m² factors) |
| `[DECISION]` | 321 (defaults), 333 (pitch preset list), 335 (unit labels/hint; typed numbers kept on unit change) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

constants 307 · messages 340 · parse 358 · units 373 · compute-pitch 385 · validate 398 · compute 445 · format-area 489 · format-factor 501 · format-cost 513 · format-number 525 · formulas 537 · summary 563 · state 592 · state-status 597 · state-copy-status 611 · unit-labels 623 · presets 641 · render-empty 658 · render 682 · form-read 721 · run 742 · units-switch 761 · presets-apply 782 · copy-clipboard 796 · copy-summary 844 · reset 860 · events-form 883 · events-units 905 · theme 927 · web-only 976 · init 989

## What was built vs the spec

- Inputs and defaults: units toggle Feet (Imperial) default / Metres (Metric) that re-labels fields, shows the hint "Enter dimensions in feet." / "Enter dimensions in metres.", keeps typed numbers and clears the result until Calculate; length 40, width 30, eave overhang 1, gable-end overhang 1, pitch 6/12 (0-24, decimals) with 9 preset chips (3/12 to 10/12, 12/12), waste 10% (0-50), bundles per square 3 (1-10), optional price per bundle (blank default).
- Outputs: pitch factor, roof area in ft² or m² with the other unit shown as a note, squares (area ft² / 100), extra squares from waste, squares with waste, bundles = ceil(squares with waste × bundles per square) with the 1e-9 float guard, estimated cost in USD when a price is entered, formula lines with the numbers used, Copy summary, Reset, validation errors in the live status line.
- Validation: L/W ≤ 0 or blank, negative overhangs, pitch outside 0-24, waste outside 0-50, bundles outside 1-10, negative price — all reject with messages from `MSG`; blank price is allowed.
- Design B "Signs" shell: category band link `home-health-tools.html` "Home and health", body `tool hue-home`, workspace with form and results cards, `.keep` (Download + Inspect Annotated Source), prose with formulas, default example table, limits, 3 FAQs in closed `<details>`, footer with ledger link and 2 closed panels, theme toggle (memory only), file:// hides `[data-web-only]`.
- No live copy was used; the spec was the source of truth.

## Self-check

- `node` test of Zone 3 on a temp copy outside the repo: 39 checks pass — spec cases 1-10 exact (defaults/pf 1.118034, area 1,502.64 ft², squares 15.03, waste 16.53 squares, bundles 50, cost $1,900.00, flat 0/12 1,200 ft²/36 bundles, 12/12 area 1,697.06 ft², metric 12×10 m 149.32 m² = 1,607.32 ft², squares 16.07, 3/12 bundles 46, 24/12 pf √5, validation errors, 2.5 bundles/square → 42 bundles / $1,680.00), decimal pitch 6.5, blank price allowed, negative price rejected, float guard gives 30 bundles for 10 squares × 3, 3 validation errors shown together.
- Headless Chromium (`file://`, Chrome channel via Playwright): 42 checks pass — defaults render in the panel, preset 6 chip pressed, formulas list shown, Copy enabled; metric toggle re-labels, clears the result and disables Copy, then 12×10 m / 0.3 overhangs gives 149.32 m² = 1,607.32 ft², 16.07 squares, conversion formula line; Reset returns to imperial defaults and recalculates; price 38 shows $1,900.00 and the cost formula; 3/12 preset sets pitch 3 and gives 46 bundles; pitch 25 shows the error and clears the result; 0/12 with no overhangs and no waste gives 1,200 ft² and 36 bundles; theme toggles; Copy click shows "Copied!" or the fallback message; no sideways scroll at 320/768/1280 px; saved copy from file:// hides the save row and Keep card; 0 console/page errors; 0 external requests.
- Static scan: no `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/network/`Math.random`/`alert`/`confirm`/`prompt`; CSP meta equals P0; title 57 chars; 32 unique anchors; 31 functions all with JSDoc.
- Not run: the repo gate (`build_and_stamp.py` / Playwright suite) is left to the router after this hand-off; full contrast audit and Firefox/Safari visual check not run.

## Notes and decisions

- `[DECISION]` Unit change keeps the typed numbers as the new unit (spec's simple option), re-labels the fields, clears the result and shows the hint; Reset always returns to imperial defaults (40 × 30 ft, 6/12, 1 ft overhangs, 10% waste, 3 bundles/square, blank price).
- `[DECISION]` Squares always use 100 ft², so metric mode converts m² to ft² with 10.763910416709722 and shows the conversion line; area is shown to 2 decimals and the pitch factor to 4-6 decimals (1.118034, 1.030776, √5 = 2.236068).
- `[DECISION]` Spec test 6 lists 149.316 m² / 1607.23 ft² from rounded intermediate values; exact arithmetic gives 149.32 m² / 1,607.32 ft² (squares 16.07, matching the spec's 16.072 to 2 dp).
- `[IMPROVE]` Pitch presets copy the spec list (no 11/12 chip); the pitch input still accepts any value from 0 to 24, including decimals such as 6.5.
