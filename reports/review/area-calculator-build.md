# Build report — area-calculator (batch-17, Step 1)

Builder: Freebuff Desktop (Step 1 BUILDER / SELF_SMOKE), 2026-12-27. Page: `src/area-calculator.html`. Live copy: `v1-site\AreaCalculator` (row 477).

## Size and shape
- Raw 51,448 bytes / gzip 15,638 bytes; 936 lines.
- Zones: Zone 1 receipt Y; Zone 2 CSS + markup Y; Zone 3 pure logic Y; Zone 4 DOM Y (markers at lines 28 / 126 / 130 / 256 / 259 / 584 / 586 / 933).
- Functions: 34 (14 in Zone 3, 20 in Zone 4 incl. 3 IIFEs and 9 named handlers); every one has a JSDoc header.
- Anchors: 25 `[SEC:]` anchors; risk tags: 6 `[SECURITY]`, 1 `[LIMIT]`, 2 `[DECISION]`, 1 `[ASSUME]`, 0 `[TODO-REVIEW]`, 0 `[PERF]`.
- CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`); no external resources, no storage, no worker/wasm.

## Tag table (line numbers in src/area-calculator.html)
| Line | Tag |
| :-: | :--- |
| 261 | `[LIMIT]` dimension cap 1,000,000, 32 typed chars, sector angle cap 360° |
| 269 | `[ASSUME]` exact SI/NIST factors |
| 271 | `[DECISION]` seven conversion rows match live |
| 309 | `[DECISION]` nine shapes, labels and defaults match live |
| 352 | `[SECURITY]` parseNum: 32-char cap, plain decimal regex, Number() + isFinite |
| 413 | `[SECURITY]` validateInput: own-property lookups, MSG errors only |
| 529 | `[SECURITY]` compute: pure math, bounded numbers, no DOM |
| 637 | `[SECURITY]` renderFields: createElement + textContent only |
| 696 | `[SECURITY]` showResult: textContent only |
| 768 | `[SECURITY]` copySummary: copies generated summary text only |

## Anchor table (`[SEC:name]` -> line)
constants 260, messages 282, shape-catalog 308, parse-number 351, format-number 370, validate-input 412, compute-area 448, formula 472, convert 497, compute 528, describe 556, summary 569, controller 587, dom-refs 589, state 597, render-errors 612, render-fields 636, read-input 679, render 695, calculate 728, reset 752, copy 767, events 803, theme 872, web-only 921.

## Features vs live (v1-site\AreaCalculator)
- Kept: nine shapes (rectangle, square, triangle base/height, triangle three sides, circle, trapezoid, parallelogram, rhombus, sector); seven length units; dynamic dimension fields with defaults; area in input unit squared; substituted formula line; seven conversions (m², ft², in², yd², km², ha, acres); inline error list; Copy summary; Reset; four-decimal display with exponential text when |v| >= 1e12 or 0 < |v| < 0.0001.
- Added: Calculate button is type=submit (Enter works); heading + conversion cards layout; radius hint linked with aria-describedby; focus returns to Shape after reset; formulas table and FAQ in prose; Escape also resets.
- Dropped: ads, site header/footer, service worker, shared assets, UMD wrapper and engine helper lists (shapeList, unitList, UNIT_ORDER, SHAPE_ORDER); select options are static HTML and validateInput uses SHAPES / UNITS.

## Self-check (temp copy outside the repo; build_and_stamp not run)
- Node engine test (`hc-scratch/sbx-area-calculator/test.js`): 51/51 pass. Cases: the ten live spec cases (10x8 ft rectangle = 80 ft²; 5x4 m = 20 m² = 215.2782 ft²; 10x6 in triangle = 30 in²; 3-4-5 ft = 6 ft²; r=2 cm circle = 12.5664 cm²; trapezoid 25 ft²; parallelogram 21 m²; rhombus 24 in²; sector r=4 90° = 12.5664 m²; square 25 m²); exact conversion rows; boundaries 1,000,000 and 360°; blank, junk, exponent, zero, negative, over-max, triangle inequality, bad shape/unit incl. "toString"; 32-char and 100,000-char input; unicode fullwidth, emoji and U+2212 minus; null input; summary and describe text.
- Headless Chromium (Playwright, file://, `hc-scratch/sbx-area-calculator/browser-check.js`): load shows "Rectangle area: 80 ft²", 7 cards, status "Rectangle area: 80 ft²."; circle + cm + r=2 gives 12.5664 cm²; r=0 shows the error box, hides results and disables Copy; 1-2-5 sides show the triangle error; 3-4-5 + Enter shows 6 ft²; Reset and Escape return to sample; Copy summary shows "Copied summary."; theme toggles light->dark; `.keep` and `nav[data-web-only]` hidden and brand href removed on file://; scrollWidth == clientWidth at 320, 768 and 1280 px (also with the error box at 320); 0 page/console errors; 0 network requests.
- Static scan: no innerHTML, outerHTML, document.write, eval, new Function, fetch, XMLHttpRequest, localStorage, sessionStorage, indexedDB, Worker, WebAssembly or serviceWorker in the file; script parses cleanly.
- Not run: `scripts/build_and_stamp.py` (router runs the gate), the Playwright gate suite, visual review in a desktop browser.

## Notes for reviewers
- `[DECISION]` Scientific notation typed in a dimension field is rejected as not a plain decimal (same as the live parseNum); display may still show exponential text for very large or tiny results.
- `[ASSUME]` Heron's product is clamped at 0 so a near-degenerate triangle cannot return NaN from floating rounding; the triangle inequality is checked first.
- `[TODO-REVIEW]` none.
- `[IMPROVE]` A later pass could accept "1e3" input; left out for live parity.
