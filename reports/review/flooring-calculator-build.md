# Flooring calculator — Step 1 build report (batch-28, climb-200 #129)

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-29. Source of truth: `_team/specs/build/flooring-calculator.md` (no live copy).
- File: `src/flooring-calculator.html` — 915 lines, 50,432 B raw, 15,456 B gzip. Zones: 4/4 Y. Named functions: 30 (all with JSDoc headers). `[SEC:]` anchors: 20. Doc 01 check: Y.
- CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). Model(s): none. No library.
- Shell: Design B "Signs"; body class `tool hue-home`; band category link `index.html#home` ("Home and health"); save row, type-trust note, results panel, keep box, fun fact, support note, footer details as the shell.
- Title/meta: spec SEO title `Flooring Calculator — Area, Waste & Boxes Needed`; meta description from the spec.

## Features built vs the spec

- Units toggle Feet (ft²) / Metres (m²): a switch resets the fields to that unit's defaults (12 / 10 ft or 3.6 / 3.05 m, waste 10, coverage and price blank) and clears the result; clicking the active unit does nothing.
- Room length and width: 0.5–300 ft or 0.15–90 m. Waste: 0–50% (default 10). Coverage per box: optional, > 0 and ≤ 10,000. Price per box: optional, ≥ 0.
- Outputs: room area, area with waste, area with waste in ft², yd² and m² (2 dp, half-up: `Math.round(x*100)/100`), boxes = `Math.ceil(wasteArea / coverage − 1e-9)` (never rounded before the count), estimated cost = boxes × price (2 dp). Boxes and cost stay hidden (not zero) until the optional fields are filled; cost needs coverage and price.
- Formula line, Copy summary (clipboard API + textarea fallback), Reset, Escape reset, inline field errors under each input with `aria-invalid`, status live region, hint line "For an L-shaped or several rooms, add each rectangle's area and enter the total.".
- Prose: how to use, formula table, conversion factors, limits and estimate note, 4 FAQs (the 3 spec FAQs plus L-shaped rooms).
- Defaults: constants FT2_PER_M2 = 10.763910416709722, M2_PER_FT2 = 0.09290304, FT2_PER_YD2 = 9; box epsilon 1e-9; input length cap 32 chars.

## Risk tags

| Tag | Line | Note |
|---|---|---|
| `[LIMIT]` | 280 | 32-char input cap; length 0.5–300 ft / 0.15–90 m; waste 0–50%; coverage ≤ 10,000 |
| `[ASSUME]` | 282 | Exact SI/NIST factors: 1 ft = 0.3048 m, 1 yd² = 9 ft², 1 ft² = 0.09290304 m² |
| `[DECISION]` | 287 | Defaults from the spec (12 × 10 ft, 3.6 × 3.05 m, 10% waste); unit objects in LIMITS |
| `[SECURITY]` | 345 | parseNum: length cap + plain decimal regex, no eval |
| `[SECURITY]` | 429 | validateInput: own-property iteration, MSG-only text |
| `[SECURITY]` | 503 | compute: bounded numbers, no DOM |
| `[SECURITY]` | 699 | showResult: textContent only |
| `[SECURITY]` | 751 | copySummary: generated summary text only |

No `[TODO-REVIEW]` left open.

## `[SEC:]` anchor table

279 constants · 297 messages · 344 parse-number · 363 format-number · 428 validate-input · 502 compute · 557 summary · 576 controller · 578 dom-refs · 595 state · 611 render-errors · 632 unit-ui · 649 clear-result · 684 read-input · 698 render · 731 calculate · 750 copy · 786 events · 851 theme · 900 web-only.

## Self-check (temp copy outside the repo, Node + repo Playwright Chromium, file://)

- Node syntax check of the full script: OK. Engine checks: 23/23 pass — spec test cases 1–10 (area 120.00 ft², waste 132.00 ft² / 14.67 yd², 6 boxes, 7 boxes / $315.00, 128.13 / 140.94, case 5 boxes 6, exact-multiple 6 boxes, 4 m × 3 m = 12.00 m² / 129.17 ft² / 14.35 yd², metric 13.20 m² / 6 boxes, all five error texts) plus 13 edge cases (singular 1 box, blank length, min range ft/m, coverage cap, price 0 → $0.00, comma input, division rounding 13.2 ÷ 2.2 = 6, summary text, exponent/px rejection).
- Chromium file:// smoke: 0 requests, 0 page errors, 0 console errors; result cards, formula with coverage and price, inline error + `aria-invalid`, unit switch reset, theme toggle (dark → Light label), Reset, web-only links hidden; no sideways scroll at 320 / 768 / 1280 px.
- Not verified here: dist stamp and size manifest, the Playwright gate suites, contrast measurement, Firefox/WebKit, full Big 5 gate suite. Size, CSP and Redesign columns stay UNVERIFIED until the router runs the gate.

## `[DECISION]` / `[IMPROVE]` notes

- `[DECISION]` The generated build prompt said body class `tool hue-text`; the hub is home-and-project and every existing home-hub page (paint-calculator, concrete-slab-calculator, …) uses `tool hue-home` with the `index.html#home` "Home and health" link. Followed the existing pages.
- `[DECISION]` The page opens with the defaults filled and no result until Calculate (or Enter); Reset returns to that state. The spec does not ask for a result on load.
- `[DECISION]` Error texts not named in the spec were added in MSG: non-numeric field, length/width range (0.5–300 ft, 0.15–90 m), coverage over 10,000, price number. The five spec texts are used word for word.
- `[DECISION]` The v2 shell title pattern is "<Tool> - HelperCove (Private, Offline)"; the spec SEO title and meta description were used instead (spec SEO section).
- `[IMPROVE]` None. No recalculation while typing (Calculate/submit only).
