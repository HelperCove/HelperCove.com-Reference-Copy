# drywall-calculator — build report (batch-42, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/drywall-calculator.html` — 1 file, 1,222 lines, 63,166 B raw / 17,296 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); the SHA line in the page says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-21), Zone 2 CSS (L27-186) + markup (L189-312), Zone 3 logic (L315-670), Zone 4 controller (L673-1219). Design B "Signs", body class `tool hue-home`.
- **Functions:** 40 named `function` declarations (including 3 init IIFEs), each with a JSDoc header; small inline callbacks in `.forEach`/`.then`.
- **`[SEC:]` anchors:** 19, all unique, each block under 60 lines.
- **CSP:** P0 exact (L32): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 378 (number parsing only), 877 (results via `textContent` only), 971 (clipboard after click, plain text) |
| `[LIMIT]` | 311 (measurements max 10,000; openings max 1,000,000; price max 1,000,000) |
| `[DECISION]` | 321 (defaults), 333 (1 ft = 0.3048 m exact), 336 (sheet presets), 350 (opening presets 0 / 20 / 35 ft²), 684 (memory-only view state), 860 (4×8 ft ↔ 1.2×2.4 m direct default swap) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

constants 309 · messages 355 · parse 377 · convert 395 · compute 508 · summary 605 · label 657 · state 683 · dom-refs 687 · units-ui 711 · mode-ui 787 · openings-ui 803 · render 876 · copy 970 · reset 1020 · events 1046 · init 1143 · theme 1157 · web-only 1206

## What was built vs the spec

- Units: Imperial (ft) default / Metric (m) toggle; mode: Room (default) / Single surface. Room fields: length 12 ft, width 10 ft, wall height 8 ft, "Include the ceiling" default on. Single-surface uses length × height and hides width/ceiling.
- Openings total field default 20 ft² (ft) with chips 0 / One door (20 ft²) / Door + window (35 ft²) / Custom; metric shows converted values (0 / 1.86 / 3.25 m²).
- Sheet select: 4×8 default, 4×10, 4×12, 4×9, 4×14 ft; metric 1.2×2.4 default and 1.2×2.6; Custom width × length. Unit toggle converts all numbers (lengths ×0.3048, areas ×0.09290304), swaps the default pair 4×8 ft ↔ 1.2×2.4 m, and keeps custom sizes converted.
- Waste 0–30% default 10; optional price per sheet (blank = no cost). Outputs: wall area, ceiling area (when on), openings subtracted, net area, waste added, waste-adjusted area, sheets (rounded up), cost (when price set), warning, formula line, and the note "Joint compound, tape and screws are not estimated." Copy summary (clipboard with execCommand fallback), Reset, formula line.
- Validation: L/W/H ≤ 0, openings < 0, sheet dims ≤ 0, waste outside 0–30, negative price, non-numbers, and oversize values show inline error messages; openings > measured area clamps net to 0 with the spec warning and 0 sheets; zero net shows the note, not an error.
- Page: band with Home and health category link, workspace card, .keep (Save offline copy / Download this tool / Inspect Annotated Source), prose with formula, sheet table and 3 FAQ details from the spec, footer with ledger link and 2 closed details, light/dark theme button, skip link, labels and aria.

## Self-check

- `node --check` on the extracted script: PASS. Static scan of the script: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/fetch/XHR/`Math.random`. All `$()` ids exist; 51 ids, no duplicates.
- Node test of Zone 3 (temp script outside repo): 40+ checks pass — spec cases 1–10 exact (352/120/452/497.2/16; 332/365.2/12; 472/15; 519.2/48 → 11; metric 33.6/12/44.1/48.51/17; single 180/198/7; openings 600 → net 0 + warning + 0 sheets; cost $240.00; 4×10 → 13; each invalid case returns an error). Also unit conversions (12 ft = 3.6576 m, 20 ft² = 1.8581 m²), preset matching, summary text, blank/malformed/unicode/huge/negative inputs.
- Headless Chrome (`file://` copy in temp, appended test script): 23/23 checks pass — initial 16 sheets, $240.00 with price 15, error message with height 0 (results cleared, Copy disabled), reset, ceiling off → 12, metric default → 17 sheets with 1.2×2.4 sheet and One door chip pressed, single surface 20×9 → 7 sheets with "Surface 20 × 9 = 180 ft²", openings 600 warning and 0 sheets, chip Both → 35, custom 5×9 with openings 35 → 11 sheets, theme toggles; no JS errors.
- Width: no sideways scroll at headless widths 504 / 750 / 1262 px (document scrollWidth < innerWidth). Headless Chrome CLI would not go below ~504 px; the CSS drops the fields to one column below 420 px, so 320 px is expected to fit but was not measured.
- Not run: repo gate (`build_and_stamp.py` / Playwright suites) — left to the router; real screen reader, 4.5:1 contrast meter, Firefox/Safari, and clipboard permission UI not run.

## Notes and decisions

- `[DECISION]` Default sheet swap: 4×8 ft ↔ 1.2×2.4 m directly, because 8 ft = 2.4384 m is not the 2.4 m metric sheet. Non-default imperials convert to custom metric sizes (rounded to 2 decimals) unless they match a metric preset.
- `[DECISION]` Metric opening chip values use rounded converted areas (1.86 m² for a door, 3.25 m² for door + window).
- `[DECISION]` A blank openings field counts as 0; a blank price field means "no cost". All other blank fields show the number error.
- `[DECISION]` Result labels for the ceiling row hide when the ceiling is off or in single-surface mode; cost row hides when no price is entered.
- `[IMPROVE]` Copy uses `navigator.clipboard` with a hidden-textarea `execCommand` fallback; no alerts are used.
