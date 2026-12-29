# Build report: square-footage-calculator (batch-06, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/square-footage-calculator.html`, 977 lines, 53,961 bytes raw / 15,715 bytes gzip.

## Size and shape
- Zones: 1-4 present (markers as in the template). CSP: exact P0 meta line (`connect-src 'none'`).
- Functions: 25 named functions, each with a JSDoc header; anonymous inline listeners only.
- [SEC:] anchors: 16 (constants, messages, parse-number, compute, format, copy-text, controller, row-build, render, errors, update, copy, reset, events-main, theme, web-only).
- Model(s): none. No storage, no network, no worker/wasm. All shown text uses textContent.

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [DECISION] | 274 | circle row takes the diameter; radius = diameter / 2 |
| [LIMIT] | 275 | NIST conversion factors (1 ft = 0.3048 m; 1 ft² = 0.09290304 m²) |
| [ASSUME] | 279 | length factors are exact, same values as the live engine |
| [LIMIT] | 292 | caps: 20 rows, 40-char label, 20-char inputs, waste 0-100 %, large area 1,000,000 sq ft |
| [DECISION] | 301 | all error, warning and result text in MSG |
| [SECURITY] | 331 | strict decimal regex; thousands commas only in valid groups |
| [DECISION] | 332 | exponent notation rejected (live behaviour) |
| [ASSUME] | 393 | plane geometry formulas only |
| [LIMIT] | 470 | waste: 0-50 % normal; over 50 % warns; over 100 % error |
| [DECISION] | 471 | waste over 50 % warns but is allowed |
| [DECISION] | 482 | price optional; 0 allowed and shows $0.00 |
| [SECURITY] | 587 | DOM built with createElement / setAttribute / textContent |
| [TODO-REVIEW] | none | none |

## Features vs live copy
- Kept: per-row shape (rectangle / triangle / circle), unit (ft / in / yd / m / cm), optional label, up to 20 rows, add and remove, live update, total sq ft, sq yd (÷9), m² (×0.09290304), waste % (default 0, warns over 50 %, hard max 100 %), price per sq ft and estimated cost rounded to cents, per-row area, field errors and form error list, warnings, Copy results with textarea fallback, Reset (one empty rectangle row, waste 0, blank price).
- Added: Escape resets (v2 template keyboard rule), rows count text ("N of 20"), input maxlength caps (20 chars; label 40), Intl.NumberFormat (en-US, 2 decimals) for shown numbers, [SEC:] anchors and JSDoc headers, theme toggle plus follow-system (template), file:// hides site-only links (template).
- Dropped: ad slots and ads, tracking, service worker, shared site header/footer, JSON-LD and FAQ schema, related-links list, separate FAQ block (FAQ text kept as prose details), external assets/calc.js and assets/app.js (inlined).

## Self-check done (temp copy; nothing written outside the 3 files)
- `node --check` on the extracted inline script: exit 0.
- Node logic tests on the Zone 3 engine (extracted to a temp file): 58/58 pass. Cases: rectangle 10x12 = 120 sq ft; triangle 10x8 = 40; circle diameter 10 = 78.54; 12 in x 12 in = 1 sq ft; 1 yd x 1 yd = 9; 2 m x 3 m; 100 cm x 100 cm; mixed rows; thousands commas; waste 10 % + $2.50 = $275.00; cent rounding (9 sq ft x 1.115 = $10.04); blank and partial row; letters, negative, zero, 0x10, 1e5, 1,20, Infinity and 400-digit input rejected; 21 rows rejected, 20 accepted; null rows never throw; copyText text checks.
- By code read: no innerHTML / outerHTML / document.write / eval / new Function, no localStorage / sessionStorage, no fetch / XHR / WebSocket, no external resource, exact P0 CSP.
- Not run: browser / Playwright (the router runs the gate after the build); Big 5 UI run and 320/768/1280 px layout are left to the gate and QA.

## Notes
- [DECISION] Cost rounds once at the end (round2 of areaWithWaste x price), same as live.
- [IMPROVE] QA can confirm the red "Check these fields" box on first load matches the live tool (an empty form shows "Enter a dimension for at least one area." because compute() needs one populated row).
- [ASSUME] Copy on file:// uses the textarea fallback; QA can confirm in a browser.
