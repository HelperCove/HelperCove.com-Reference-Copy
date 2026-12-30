# stair-calculator — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-30)

- File: `src/stair-calculator.html` — 48,617 B raw / 14,509 B gzip, 876 lines.
- Zones: 1 receipt Y · 2 CSS+Markup Y · 3 Pure Logic Y · 4 DOM Controller Y (markers exact).
- Functions: 24 (13 pure in Zone 3, 11 controller/theme in Zone 4). `[SEC:]` anchors: 19, all unique.
- CSP: exact P0 line (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`). Body class `tool hue-home`. 5 `<details>` total (3 FAQs + 2 footer).
- No libraries, no network, no storage, no worker/wasm, no innerHTML/outerHTML/document.write/eval/new Function. SHA line: `PENDING_STAMP`.

## Tag table
| Line | Tag | Text |
|---:|---|---|
| 269 | [LIMIT] | input ranges per unit: rise 4–240 in / 10–600 cm; max riser 4–8 in / 10–20.5 cm; tread 8–14 in / 20–36 cm; landing 0–240 in / 0–600 cm |
| 270 | [DECISION] | spec test case 7 expects "within range" at 63.57 cm, but the stated metric comfort range is 61–63.5 cm (63.57 > 63.5). Range constants win; see notes below |
| 335 | [SECURITY] | typed text checked against one strict number pattern; number never goes into HTML |
| 494 | [ASSUME] | straight-flight geometry only; headroom, stringer length, handrails and local code not checked |
| 557 | [SECURITY] | result text enters the page only through textContent and createElement |
| 740 | [SECURITY] | clipboard only; no network, no storage, no download |
- `[TODO-REVIEW]`: none. `[IMPROVE]`: none.

## Built vs spec
- Inputs: units toggle (Imperial in default / Metric cm), total rise, max riser height, tread depth, landing length (optional). Defaults imperial 96 / 7.75 / 10 / 0 in; metric 244 / 19.7 / 25 / 0 cm. Unit switch resets fields to that unit's defaults, clears the result and asks for Calculate. Empty landing box reads as 0.
- Outputs: risers n, riser height (4 dp in, 2 dp cm), treads (n − 1), total run, total run including landing, stair angle, comfort check `2 × riser + tread` (within / outside the usual range, 24–25 in / 61–63.5 cm), formula line, warnings (tread below typical 10 in / 25 cm; single step no treads), Copy summary, Reset, inline field errors.
- Rules: `n = max(1, ceil(R / maxRiser − 1e-9))`; `riser = R / n`; `treads = max(0, n − 1)`; `run = treads × tread`; `angle = atan(riser / tread) × 180 / π`; display half-up rounding with a BigInt digit-string helper (`roundHalfUp`), so 2.675 → 2.68 and large values keep their digits. Angle is shown for a single step too.
- Validation messages: number pattern `^-?\d+(\.\d+)?$` (no exponent, hex, "+" sign); range error names the field and the limits with the unit; badge text is "guide, not a code check" next to the inputs and in Limits & Safety Notes. No result block on any error.
- FAQ answers and SEO title/description match the spec. Related links: fence, flooring, concrete-slab, paint, area calculators + Home & Project hub (all files exist in `src/`).

## Test cases run (Node on the extracted Zone 3 code; all match the spec except row 7 comfort, see notes)
| # | Result |
|---|---|
| 1 | 13 risers · 7.3846 in · 12 treads · 120.00 in · 36.44° · comfort 24.77 in within ✓ |
| 2 | 14 · 7.7143 in · 13 · 130.00 · 37.65° · 25.43 outside ✓ |
| 3 | 14 · 6.8571 in · 13 · 130.00 · 34.44° · 23.71 outside ✓ |
| 4 | 11 · 7.6364 in · 10 · 100.00 · 37.37° ✓ |
| 5 | 12 treads · 132.00 · 33.87° · 25.77 outside ✓ |
| 6 | run 120.00 · with landing 156.00 ✓ |
| 7 | metric 14 · 19.29 cm · 13 · 325.00 · 37.65° · comfort 63.57 cm → **outside** (spec row says within; 63.57 > 63.5) |
| 8 | 1 riser · 7.0000 in · 0 treads · 0.00 · 34.99° · "Single step: no treads." ✓ |
| 9 | 16 · 7.5000 in · 15 · 180.00 · 32.01° · 27.00 outside ✓ |
| 10 | R=0, max riser 0, tread 0, landing −1 → field errors, no result; tread 8 accepted with the low-tread warning ✓ |

## Self-check done
- Extracted Zone 3 and ran all 10 spec rows, 7 validation cases, copy summary and formula in Node 26: pass (row 7 comfort differs from the spec text as noted).
- Headless Chromium (Playwright, `file://` load): no console errors or page errors; default result shown; bad rise hides result + inline error + aria-invalid; fixing the value clears the error status; landing 36 → 156.00; tread 8 warning; unit switch resets to 244/19.7/25/0 and clears result; Calculate in metric gives 13/18.77 cm/12/300.00/36.90°/62.54 within; Reset restores metric defaults; Copy summary sets "Summary copied to your clipboard."; theme toggle flips to dark; 320 px viewport has 0 px horizontal overflow.
- Static check: 19 unique anchors, 24 functions, tag table above matches the file, all internal links resolve, CSP exact P0.

## Notes for review (no TODO left open)
- [DECISION] Metric comfort range: the spec gives the range 61–63.5 cm and test row 7 (270 cm / 19.7 cm / 25 cm → comfort 2×19.2857+25 = 63.57 cm) as "within range". These conflict (63.57 > 63.5). The page follows the stated range constants, so row 7 shows "outside the usual 61–63.5 cm comfort range". A lead fixer may choose to restate the metric range or the test row; one constant (`UNITS.metric.comfortMin/comfortMax`) controls it.
- [DECISION] Allowed range hints are shown per unit and updated on unit switch; the metric max-riser hint uses 19.7 cm (196 mm) and the metric tread hint uses 25 cm (250 mm), matching the spec's "Typical minimum tread: 10 in (254 mm)" as 25 cm (the spec default).
- Copy summary falls back to a temporary selected textarea when `navigator.clipboard` is blocked (for example on `file://`).
- Reset restores the current unit's defaults and immediately shows the default result, status "Reset to defaults.".
