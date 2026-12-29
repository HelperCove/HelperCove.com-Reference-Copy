# energy-converter — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/energy-converter.html` — 50,051 B raw / 14,501 B gzip, 915 lines.
- Zones: Zone 1 Y · Zone 2 Y (CSS + Markup) · Zone 3 Y · Zone 4 Y.
- Functions: 28 named functions (each has a JSDoc header); 19 `[SEC:]` anchors, all unique.
- Design B "Signs": category band (Home & Project), workspace card, `.keep` (Download + Inspect Annotated Source), prose, footer with audit link + 2 closed `<details>`; `body class="tool hue-home"`; light and dark themes; P0 CSP exact in `<head>`.
- CSP: `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'`.
- Kept vs live: all 13 units in labelled groups (SI, Electrical, Thermal, Mechanical, Scientific); defaults 1 kWh -> MJ = 3.6 MJ; live conversion while typing; Swap; Reset (defaults + focus input); Precision Auto (10 sig. digits) or 0-10 decimals; scientific text for |x| >= 1e21 or 0 < |x| < 1e-6; fixed decimals never turn a non-zero energy into 0; negative and zero allowed, -0 -> 0; formula line under the result; all-units table with target row highlight; closed "Small and scientific units (mJ, eV)" details; Copy result (equation) and Copy all (equation + 13 rows) with Clipboard API + textarea fallback, disabled when input is not valid; same empty/invalid/non-finite/overflow/underflow messages; guide prose (energy vs power, kWh to MJ, calories, BTU/therm, other units, scope note).
- Dropped vs live: ads, tracking, shared header/settings panel, service worker/offline manifest, JSON-LD/FAQ markup, related-tool links.
- Added: `Convert` button (`#run-btn`) that confirms in the status line; Enter in the value input converts; Escape resets; [LIMIT] 120-character input cap; `MSG` object holds all dynamic messages.

## Tag table (line numbers in src/energy-converter.html)

| Line | Tag | Text |
|---|---|---|
| 312 | [LIMIT] | Longest energy text accepted (characters); MAX_INPUT_CHARS = 120 |
| 314 | [LIMIT] | Fixed-decimal precision choices run from 0 to MAX_DECIMALS = 10 |
| 316 | [DECISION] | Exact joule factors (SI / NIST) for the 13 units |
| 337 | [SECURITY] | Strict decimal number regex NUMBER_RE (no hex, commas or spaces) |
| 369 | [LIMIT] | MAX_DECIMALS in normalizePrecision WHY |
| 382 | [SECURITY] | strict decimal regex + Number() in parseInput WHY |
| 446 | [LIMIT] | fixed decimals never hide a tiny non-zero energy (formatFixed WHY) |
| 528 | [LIMIT] | NaN/Infinity guard in buildRows WHY |
| 632 | [SECURITY] | textContent only in paintResult WHY |
| 700 | [SECURITY] | legacyCopy textarea fallback WHY |

[TODO-REVIEW]: none. [ASSUME]: none.

## [SEC:] anchors (19)

constants 311 · messages 340 · parse-input 363 · format-scientific 395 · format-fixed 439 · compute 485 · rows 508 · analyze 540 · state 578 · render-status 611 · render-result 625 · render-rows 650 · render-queue 670 · copy 694 · events-input 756 · events-keyboard 811 · events-wiring 836 · theme 851 · web-only 900

## Self-check (read-only on the repo file from file://; scripts in v1-site/hc-scratch/sbx-energy-converter/)

- Static (smoke.py): CSP exact P0 PASS; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/Worker/WASM/external URL PASS; zone markers PASS; 19 unique anchors PASS; JSDoc on every named function PASS; every block <= 65 lines PASS; `node --check` PASS.
- Logic (node on Zone 3): 37 checks PASS — default 1 kWh -> 3.6 MJ, formula, all 13 rows for 1 kWh, therm/kcal/cal/BTU/ft·lbf/eV factors, same unit, negative, -0, zero, empty/invalid/hex/comma/too-long/non-finite/bad-unit/overflow errors, 1e300 MWh -> kWh finite, precision 0/2/4, tiny fixed value not shown as 0, copy-all text (14 lines).
- Browser (Playwright chromium, file://, 0 external requests, 0 console errors): 40 checks PASS — default result/rows/target highlight, copy enabled; invalid -> placeholder, error text, copy disabled; Convert status "Done"; Swap (1 MJ -> 0.2777777778 kWh); Reset defaults + focus; precision; Enter; Escape reset; Copy result / Copy all (clipboard "1 kWh = 3.6 MJ"); small-units details opens; footer 2 details closed; theme toggle light/dark + label; saved copy hides `.keep` and drops brand/category href; no horizontal scroll at 320/768/1280 px and 320 px dark.

## Notes

- [DECISION] No Intl.NumberFormat: the live tool's exact toPrecision/toFixed/toExponential formatting is kept so copy text, scientific text and precision modes match the published tool.
- [DECISION] convert() divides first when multiply-then-divide overflows (keeps 1e300 MWh -> kWh finite).
- [ASSUME] Factors follow SI / NIST SP 811; 1 US therm = 100,000 BTU(IT) = 105,505,585.262 J (matches the live spec note).
- [IMPROVE] Convert button and Enter shortcut added for keyboard and screen-reader users; input stays live.
