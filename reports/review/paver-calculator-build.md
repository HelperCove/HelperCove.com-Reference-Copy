# paver-calculator — Step 1 build report (batch-29, Freebuff, 2026-12-30)

- Builder + annotator: Freebuff Step 1 BUILDER / SELF_SMOKE subagent (one page).
- Source of truth: `_team/specs/build/paver-calculator.md` (new tool, no live copy).
- File: `src/paver-calculator.html` — 47,992 B raw / 14,403 B gzip, 877 lines, 23 named functions.
- CSP: exact P0 meta line from `src/template-master.html` (`connect-src 'none'`); no network, no storage, no worker/wasm, no external resources; works from `file://`.
- Zones: Zone 1 (receipt) Y · Zone 2 (CSS + markup) Y · Zone 3 (pure logic) Y · Zone 4 (DOM controller) Y. Body class `tool hue-home`; light and dark themes.

## Tag table
| Tag | Lines |
|---|---|
| [SECURITY] | 395 (strict digits-only parse regex; linear, no eval), 509 (result text via textContent only) |
| [LIMIT] | 273 (LIMITS ranges: imp L 0.5–200 ft, paver 1–36 in, joint 0–1 in, base 0–12 in; metric L 0.15–60 m, paver 2–100 cm, joint 0–2.5 cm, base 0–30 cm; waste 0–25%) |
| [DECISION] | none in file (see notes below) |
| [ASSUME] | none |
| [TODO-REVIEW] | none |

## Anchors (18)
[SEC:constants] 272 · [SEC:messages] 299 · [SEC:format] 322 · [SEC:rounding] 335 · [SEC:parse-input] 394 · [SEC:compute] 430 · [SEC:summary] 469 · [SEC:controller] 493 · [SEC:render] 508 · [SEC:events-units] 586 · [SEC:events-presets] 660 · [SEC:events-actions] 679 · [SEC:copy] 749 · [SEC:events-form] 776 · [SEC:events-input] 787 · [SEC:state] 801 · [SEC:theme] 813 · [SEC:web-only] 862

## Built vs spec
- Purpose: patio paver count from patio size, paver face, joint spacing and waste; optional bedding base volume and cost. Built as specified.
- Inputs and defaults: units toggle Imperial (12 × 10 ft, 8 × 4 in, joint 0.125 in, base 4 in) / Metric (4 × 3 m, 20 × 10 cm, joint 0.3 cm, base 10 cm); waste 5%; optional price per paver (blank). Unit switch resets unit-based fields to that system's defaults and clears the result.
- Presets: imperial 8×4, 6×3, 12×12 in; metric 20×10, 30×30 cm. A preset overwrites only the two size fields.
- Outputs: patio area (2 dp), paver cell (with joints, 2 dp), area needed with waste, pavers (whole, rounded up), base volume (ft³ or m³ and cu yd, hidden when base depth is 0), estimated cost (hidden when price is blank), formula line, Copy summary, Reset, inline field errors.
- Rules: pavers = ceil(area × (1 + waste/100) ÷ cell − 1e-9); cell = (paverL + joint) × (paverW + joint); base = L × W × depth; cost = pavers × price; all computed from unrounded values; half-up 2 dp display via BigInt decimal-string rounding. The herringbone / basket-weave limit and the 10–15% waste note are on the page.
- SEO: title and meta description exactly as the spec. 3 FAQs as closed `<details>`, all visible text matches the spec.

## [DECISION] notes (not tagged in the file)
- Waste % and price are unitless, so a unit switch keeps them (only L, W, paver L/W, joint and base reset to the new defaults). Reset returns waste to 5% and price to blank.
- Huge price: cost = pavers × price is checked with `isFinite`; a non-finite cost shows "Price per paver is too large to show." on the price field and no result. No invented price cap.
- Error strings use one `MSG.numBad` template with the field label and its range/unit (`Patio length: enter a number from 0.5 to 200 ft.`).

## Self-check (run on a temp copy outside the repo)
- Node on the extracted Zone 3 functions: spec test cases 1–10 all pass (542 / 516 / 540 / 719 / $482.38 / 40.00 ft³ & 1.48 cu yd / 603 / 1.20 m³ & 1.57 cu yd / 120 pavers; all six invalid values return field errors), plus parse (`.5` ok, `1e2` rejected, blank price null, price 0 ok) and round2 (1.005 → 1.01, 1.004999999 → 1.00, 2.675 → 2.68, big value keeps cents). `node --check` on the full script passes.
- Headless Chromium on `file://`: default run 542 pavers, 120.00 ft², 33.52 in² cell, 40.00 ft³ (1.48 cu yd); price 0.89 → $482.38; metric default 603 pavers, 12.00 m², 1.20 m³ (1.57 cu yd); L=0 shows the inline error and hides the result; Reset restores defaults; 0 console errors, 0 external requests, no sideways scroll at 320 px.
- Static check: no innerHTML/outerHTML/document.write/eval/new Function/fetch/XHR/WebSocket/sendBeacon/storage/cookie; the only URLs are the GitHub source and ledger links.

## Not covered / notes for review
- Full gate (build_and_stamp, Playwright offline/content specs) was not run here; the router runs it.
- No [IMPROVE] items. No [TODO-REVIEW] left open.
