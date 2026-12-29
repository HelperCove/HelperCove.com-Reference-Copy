# Build report: paint-calculator (batch-06, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. File: `src/paint-calculator.html`, 1,037 lines.

## Size and shape
- Size raw/gzip: 56,854 bytes raw / 15,777 bytes gzip (Python `gzip.compress`, level 9).
- Zones: 1 (metadata receipt), 2 (CSS + markup), 3 (pure logic), 4 (DOM controller) all present; markers as in `src/template-master.html`.
- CSP: exact P0 meta line from the template (`connect-src 'none'`); no external resources.
- Functions: 32 named functions, each with a JSDoc header (plus inline forEach/replace callbacks).
- [SEC:] anchors: 23 (constants, messages, template-fill, parse-number, parse-basic, validate-dim, validate-count, validate-deduction, validate, compute, calculate, format, summary, state, events-input x2, errors, render, events-actions, copy, export, theme, web-only).
- Design B: `body class="tool hue-home"`, category band, workspace card (`.controls`), results panel, `.keep` (Download + Inspect Annotated Source), prose (how it works + FAQ), footer with ledger link and 2 closed `<details>`.
- limits in named constants: room 0.1-1,000 ft, 0-50 doors/windows, 0-100 sq ft each, coats 1-5, coverage 50-1,000 sq ft/gal, price 0-1,000,000, numeric text 32 chars.

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 333 | numeric text capped at 32 chars before the regex runs |
| [LIMIT] | 336 | accepted ranges: room 0.1-1,000 ft, 0-50 openings, 0-100 sq ft per opening, 1-5 coats, 50-1,000 sq ft/gal, price 0-1,000,000 |
| [ASSUME] | 337 | 20 sq ft per door and 15 sq ft per window are common planning values, editable by the user |
| [DECISION] | 338 | default coverage 350 sq ft/gal is the low end of the 350-400 range |
| [DECISION] | 339 | wall area clamps at 0 when openings exceed the walls, with a warning |
| [SECURITY] | 403 | user text reaches the number regex; 32-char cap first, no nested quantifiers |
| [DECISION] | 584 | round UP to whole quarts with a 1e-9 epsilon so an exact quart is not pushed up |
| [DECISION] | 589 | cost uses exact gallons (not rounded-up cans) and excludes tax |
| [SECURITY] | 728 | field errors and error list written with textContent only |
| [SECURITY] | 756 | result values written with textContent only |
| [SECURITY] | 858 | plain-text clipboard write only after a click |
| [SECURITY] | 890 | fixed file name, text/plain Blob, object URL revoked at once |
| [TODO-REVIEW] | none | no open questions |

## Features vs live copy (v1-site\PaintCalculator)
- Kept: room length/width/height, doors + deduction per door, windows + deduction per window, ceiling toggle, coats, coverage, optional price per gallon; live recalculation on input and ceiling change; results (paint to buy rounded up to whole quarts as "X gal + Y qt", exact gallons, whole quarts, cost); warnings (dimension over 200 ft, coverage outside 300-450 sq ft/gal, openings exceed the wall area); area breakdown table (gross wall, opening deduction, paintable walls, ceiling when on, total paintable area, area for all coats); copy results; reset; estimate note; same formulas, limits and defaults (2 x (L + W) x H, quart rounding, cost on exact gallons, 20/15 sq ft defaults, 2 coats, 350 coverage).
- Added: Download .txt button with fixed file name `helpercove-paint-estimate.txt`; Escape key resets; ceiling row hidden when the ceiling is off.
- Dropped: ads and ad slots, analytics/tracking, shared site header/footer/breadcrumb JSON-LD, service worker, `assets/` files (all code is in the one file).

## Self-check (run on a temp copy outside the repo)
- `node --check` on the inline script: exit 0.
- Node smoke test of the extracted Zone 3 logic: 75/75 checks pass. Worked example: 10 x 12 ft, 8 ft walls, 1 door, 2 windows, 2 coats, 350 sq ft/gal -> gross 352, deduction 50, walls 302, 604 sq ft for coats, 1.7257 gal exact, 7 qt = "1 gal + 3 qt". With ceiling: +120 sq ft -> 10 qt = "2 gal + 2 qt". Price 30/gal -> cost 51.77. Exact case 400 sq ft / 400 coverage / 1 coat -> 4 qt = "1 gal + 0 qt". Bad input checks: blank, negative, letters, exponent (`1e2`), `Infinity`, hex, 40-char string, out-of-range counts/coats/coverage/price; comma and decimal forms accepted.
- Static read check: exact P0 CSP meta; all zone markers once; 0 network/storage API uses; 0 markup-setting DOM API uses (textContent only); 0 inline `on*` handlers; 51 element ids, no duplicates, every JS id lookup resolves; 2 closed `<details>`; all 11 inputs labelled.
- NOT run: no browser/Playwright pass and no copy/download click test in this session (the router runs the gate after the build); Big 5 inputs were checked in Node for the pure logic only.

## Notes
- [DECISION] Cost uses exact gallons, same as the live tool; the cost row uses exact usage x price, not the rounded-up cans.
- [IMPROVE] Step 4 gate and Step 5 QA should confirm the rendered page (live update, copy/download, 320/768/1280 px layouts, file:// saved copy).
