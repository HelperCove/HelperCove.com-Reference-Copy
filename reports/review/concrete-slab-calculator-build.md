# Build report: concrete-slab-calculator (batch-06, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. File: `src/concrete-slab-calculator.html`, 1,365 lines, 69,889 bytes raw, 18,993 bytes gzip.

## Size and shape
- Zones: 1, 2, 3, 4 present (markers as in template). CSP: exact P0 meta line (connect-src 'none').
- Functions: 50 named functions, each with a JSDoc header.
- [SEC:] anchors: 32 (constants, messages, messages-summary, parse-decimal, parse-helpers, rounding, validate, count-field, validate-form, compute, format, summary, summary-text, controller, state, dom-helpers, errors, shape-fields, render, render-status, render-warnings, render-results, reset, copy, copy-fallback, copy-results, bag-size-price, events-input, events-actions, events-wire, theme, web-only).

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 329 | longest accepted number string, 24 characters |
| [LIMIT] | 330 | accepted input ranges (length/width 1000 ft, thickness 0.5-36 in, diameter 4-60 in, depth 0.25-20 ft, 1-500 footings) |
| [ASSUME] | 344 | bag yields 0.30 / 0.45 / 0.60 cu ft (QUIKRETE 1101, checked 2026-12-20) |
| [ASSUME] | 345 | example bag prices 4.75 / 4.85 / 6.47 USD (2026-12-20) |
| [ASSUME] | 346 | example ready-mix price 165 USD per cu yd (2026-12-20) |
| [DECISION] | 347 | defaults match the live tool (10 ft x 10 ft x 4 in slab, 10% waste, 80 lb) |
| [DECISION] | 827 | state is memory only: no localStorage, sessionStorage, cookie or network |
| [SECURITY] | 430 | parseDecimal: strict decimal pattern + 24-char cap before any math |
| [SECURITY] | 522 | validate: every typed number passes through validation |
| [SECURITY] | 847 | val(): reads control values only, never trusts them |
| [SECURITY] | 859 | make(): textContent only, never innerHTML |
| [SECURITY] | 877 | setFieldError: textContent only, toggles aria-invalid |
| [SECURITY] | 931 | render: all result text via textContent |
| [SECURITY] | 1072 | fallbackCopy: hidden textarea .value only, no HTML, no network |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: shapes slab/patio, round footing, rectangular footing; length, width, thickness (in), diameter (in), depth (ft), count, waste % (default 10, 0-50), bag size 40/60/80 (default 80), editable bag and ready-mix prices; volume before waste, waste, volume with waste (cu yd + cu ft), ready-mix order (5% buffer, 0.25 cu yd steps), bags, bag cost, ready-mix cost; warnings (waste under 5%, ready-mix under 1 cu yd); live update, per-field inline errors, Copy Results (clipboard + textarea fallback), Reset, example price switch on bag size change, summary text.
- Added: Escape key resets (template shell rule); error text lives in one MSG object.
- Dropped: ads/tracking, shared header/footer, breadcrumb, JSON-LD, related-links list, separate FAQ block (key answers kept in prose), service worker, old tests folder; Prose keeps how-to, formulas, yield table, limits and the 4-in vs 6-in / 80 lb yield / ready-mix minimum answers.

## Self-check (run on a copy in hc-scratch/sub-concrete-slab, outside the repo)
- `node smoke.js`: full script syntax check OK (47,219 script bytes); 11/11 pure-engine tests passed (constants; slab 4 in; slab 6 in; 4 round footings; 6 rectangular footings; zero-waste 1 cu yd = 45 bags; roundUpToStep; editable costs; bad inputs (blank, 0, negative, abc, 1e3, 30-char string, count 0, count 1.5, blank depth); range limits and waste warnings; defaults, formatting and summary text match the live tests).
- DOM smoke on a stub DOM: init + Reset renders 1.36 cu yd / 36.67 cu ft / 1.23 cu yd / 1.50 cu yd / 62 bags / $401.14 / $247.50; bad input shows the inline error, idle line and disables Copy; shape switch hides/shows fields; round footings give 0.38 cu yd / 18 bags / 0.50 cu yd; bag size 60 switches price to 4.85; Copy uses the fallback path and shows "Results copied."; Escape resets; file:// hides data-web-only and removes href.
- Not run: real browser (no Playwright run by the builder). CSP meta, zero-network, a11y/theme, sizes and Design B are by code read only, so rubric scores stay UNVERIFIED.

## Notes
- [IMPROVE] Step 5 QA should check 320/768/1280 px, light and dark, focus ring, and the Copy button in a real browser.
- [DECISION] Copy Results is the only export (same as live); no file download of results, so no Blob/URL code.
