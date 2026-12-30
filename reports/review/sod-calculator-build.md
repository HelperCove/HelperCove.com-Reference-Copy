# Build report — sod-calculator (batch-28, Step 1)

- Date: 2026-12-29 · Builder + annotator: Freebuff subagent (Step 1 BUILDER / SELF_SMOKE)
- Source: spec `C:/WEBSITES/_team/specs/build/sod-calculator.md` (climb-200 #132 / next-tools #32). No live copy.
- File: `src/sod-calculator.html` — 893 lines; 49,177 B raw; 14,399 B gzip.
- Zones: Zone 1 receipt Y · Zone 2 CSS + markup Y · Zone 3 pure logic Y · Zone 4 controller Y.
- Functions: 28 named functions · [SEC:] anchors: 18 · one MSG object.
- CSP: exact P0 meta copied from `src/template-master.html` (`connect-src 'none'`).

## Risk-tag table (line numbers)

| Tag | Line | Note |
|---|---|---|
| [SECURITY] | 340 | parse-number: one strict number regex + Number(); no eval |
| [SECURITY] | 358 | compute: every input parsed and range-checked before maths |
| [SECURITY] | 550 | result-view: user-typed values reach the page only via textContent |
| [LIMIT] | 306 | smallest side / diameter: 1 ft or 0.3 m |
| [LIMIT] | 307 | largest side / diameter: 2,000 ft or 600 m |
| [LIMIT] | 308 | smallest waste allowance: 0% |
| [LIMIT] | 309 | largest waste allowance: 20% |
| [LIMIT] | 310 | smallest coverage per piece: 0.5 ft² or 0.1 m² |
| [LIMIT] | 311 | largest coverage per piece: 100 ft² or 10 m² |
| [DECISION] | 421 | `Math.ceil(areaWithWaste / coverage - 1e-9)` float guard keeps exact divisions exact (spec rule) |
| [ASSUME] | 313 | US roll defaults 10 ft² (imperial) / 1 m² (metric); editable per spec |
| [TODO-REVIEW] | — | none left open |

## What was built vs the spec

- Purpose: lawn area, waste allowance, pieces of sod and optional cost. Rectangle (L × W) and circle (π × (D/2)²).
- Inputs: unit toggle Imperial (ft) / Metric (m); shape toggle Rectangle / Circle; length, width, diameter; waste % (default 5, 0–20); coverage per piece (default 10 ft² / 1 m²); optional price per piece. Unit/shape switches reset the fields to that combination's defaults (50×30 ft, 30 ft, 15×9 m, 9 m) and clear the result.
- Outputs: bed area (2 dp) with yd² (imperial) or ft² (metric) as the second area; area with waste; pieces = ceil; estimated cost with price; formula line; Copy summary; Reset; inline field errors with aria-invalid and focus to the first bad field.
- Limits and rounding follow the spec: pieces come from the unrounded waste area; area and cost show 2 dp via `Intl.NumberFormat("en-US")`; constants M2_PER_FT2, FT2_PER_M2, FT2_PER_YD2, PI, EPS.
- All 10 spec test cases implemented and passing.

## Self-check (what ran)

- Node: Zone 3 extracted; 28 checks PASS / 0 FAIL — all 10 spec cases + extras (metric circle, 2000×2000 big input, every validation message, parse edge cases).
- Chromium (repo Playwright, file://): 42 checks PASS / 0 FAIL — default result, price/cost, waste 0, unit switch reset + labels, metric case, circle shape + reset, zero-diameter error (inline, status, aria-invalid, result hidden), error clear, reset, Enter key, title/h1, closed FAQs, theme toggle, 320 px no sideways scroll; 0 page errors; 0 non-file requests.
- Static: `node --check` OK; exact P0 CSP equals template; 0 hits for innerHTML, outerHTML, document.write, eval, new Function, fetch, XMLHttpRequest, WebSocket, localStorage, sessionStorage, indexedDB; every `$("id")` exists in the markup.
- Not run: `scripts/build_and_stamp.py` (router runs the gate), the gate Playwright specs, Firefox/WebKit.

## [DECISION] / [IMPROVE] notes

- [DECISION] Body class is `tool hue-home` (Home and Project hub, matching real Home and Health tool pages). The generic build prompt line shows `hue-text`; the hub map in `make_batch.py` sets home-and-project → hue-home.
- [DECISION] Size inputs are `type="text" inputmode="decimal"` so raw text reaches the shared parser (type=number hides invalid text as empty). Thousands commas are accepted and stripped.
- [DECISION] `<title>` and meta description use the spec SEO strings.
- [DECISION] Clipboard copy uses `navigator.clipboard.writeText` with a temporary-textarea `execCommand("copy")` fallback; headless Chromium did not exercise the clipboard path, and both the copied and blocked messages are in MSG.
