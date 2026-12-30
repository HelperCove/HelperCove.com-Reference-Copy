# hvac-btu-room-load-estimator — Step 1 build report (Freebuff, 2026-12-30)

- File: `src/hvac-btu-room-load-estimator.html` — 854 lines, 48,534 B raw / 14,576 B gzip. Single file, P0 CSP (`connect-src 'none'`), no network, no storage, no external resources, works from `file://`.
- Zones: 4/4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). Body class `tool hue-home`. 19 named functions + 2 init IIFEs; 18 `[SEC:]` anchors.
- Spec: `C:/WEBSITES/_team/specs/build/hvac-btu-room-load-estimator.md` (no live copy).

## Tag table (line numbers in src/hvac-btu-room-load-estimator.html)
| Tag | Line | Note |
|---|---|---|
| `[SEC:messages]` | 284 | one MSG object for all page text |
| `[SEC:constants]` | 298 | formula constants, standard sizes, unit limits |
| `[LIMIT]` | 299 | length/width 1–200 ft (0.3–60 m), height 6–20 ft (1.8–6 m), people 1–50 |
| `[DECISION]` | 300 | 20 BTU/h/ft², 600/person, 4,000 kitchen are simplified rules of thumb; page says estimate only |
| `[ASSUME]` | 301 | 8 ft = 2.4384 m; 1 m² = 10.763910416709722 ft² (from spec) |
| `[SEC:helpers]` | 324 | `fillMsg` message templating |
| `[SEC:rounding]` | 340 | `round2` half-up in whole cents with BigInt |
| `[SEC:format]` | 364 | `formatNumber`, `formatLength` via Intl |
| `[SEC:parse-input]` | 390 | `parseMeasure`, `parsePeople` |
| `[SECURITY]` | 391 | typed strings pass a linear regex and range check; no eval, no HTML |
| `[SEC:compute]` | 429 | `computeLoad` pure formula + validation |
| `[SEC:result-format]` | 503 | `formatResult` display + summary text |
| `[SEC:state]` | 546 | `readForm` |
| `[SEC:render]` | 572 | `renderResult` (textContent only) |
| `[SEC:errors]` | 592 | `clearErrors`, `renderErrors` |
| `[SEC:controller]` | 627 | `update`, `setStatus` |
| `[SEC:units]` | 664 | `applyUnitDefaults`, `clearResult` |
| `[SEC:reset]` | 708 | `resetAll` |
| `[SEC:copy]` | 725 | `copySummary` |
| `[SECURITY]` | 726 | clipboard write of fixed-format text; fallback temporary readonly textarea |
| `[SEC:events-input]` | 756 | form input/change/submit, copy, reset, Escape |
| `[SEC:theme]` | 790 | theme toggle, memory only (template code) |
| `[SEC:web-only]` | 839 | hide site links when opened from `file://` (template code) |

## Built vs spec
- Inputs: units toggle (Imperial 20×15×8 ft default; Metric 6×4.5×2.4 m), length/width 1–200 ft (0.3–60 m), ceiling 6–20 ft (1.8–6 m), sun Shaded/Average/Sunny, insulation Good/Average/Poor, people 1–50 whole, kitchen checkbox. A unit switch resets the three measurements to that unit's defaults and clears the result (spec wording); the user then presses Calculate or edits a field.
- Outputs: floor area (ft², or m² + ft² in metric), cooling load in BTU/h (nearest 100 up), tons (2 dp), suggested standard AC size (11-size list, over 60,000 message), heating kW (2 dp), formula line, disclaimer, Copy summary, Reset, inline field errors with the result card hidden.
- Extra UI: a Calculate button (submit) next to live recalculation on input; no spec value was changed.
- Dropped: none. No library, no network, no storage, no accounts, no AI.

## Self-check (run on the source file; test scripts kept outside the repo)
- Node on Zone 3 (`computeLoad`, `formatResult`, `round2`): spec test cases 1–9 all pass (areas, BTU/h, tons, suggested size, kW; metric area `27.00 m² (290.63 ft²)`, height factor 0.9843); case 10 errors for L=0, H=5 ft, people 0, people 2.5, no sun option, no insulation option, blank and `12abc`; over-60,000 case returns the multi-unit message; `round2` checks 0.625→0.63, 0.005→0.01, 1.0049→1.
- Playwright (Chromium, `file://`, 320×640 viewport): default shows 300.00 ft² / 6,000 BTU/h / 0.50 tons / 6,000 BTU/h / 1.76 kW; Sunny → 6,600 BTU/h; L=0 shows "Room length must be between 1 and 200 ft." and hides the result; 24×24 sunny → 12,700 BTU/h; Metric switch fills 6 / 4.5, hides the result, Calculate → 27.00 m² (290.63 ft²); Reset → 20 ft / 6,000 BTU/h; 0 page errors, 0 network requests, no horizontal scroll at 320 px; all 5 `<details>` start closed.
- Static: CSP meta equals P0 exactly; 0 hits for innerHTML/outerHTML/document.write/eval/new Function/fetch/XMLHttpRequest/localStorage/sessionStorage/indexedDB/WebSocket/sendBeacon.

## Notes for review
- `[DECISION]` The spec's metric test 8 lists height factor 0.9843 (2.4 / 2.4384 = 0.984252, shown as 0.9843 at 4 dp); the formula line shows it with `formatLength` (max 4 dp).
- `[IMPROVE]` None needed for this build.
