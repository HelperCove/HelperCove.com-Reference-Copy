# body-fat-calculator — Step 1 build report (BUILDER / SELF_SMOKE, Freebuff)

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26.
- File: `src/body-fat-calculator.html` — 1,208 lines, 59,520 B raw / 17,310 B gzip. Type: plain P0, no AI, no storage, no network.
- Zones: Zone 1 metadata/receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller — all 4 present.
- Functions: 43 named functions, every one with a JSDoc header. Section anchors: 23 unique `[SEC:]`. One `MSG` object holds all user text; limits are named constants (`RANGES`, `CATEGORIES`, `STATUS_MS`, `DEU_MIN/MAX`).
- CSP: exact P0 line (`connect-src 'none'`). PENDING_STAMP appears once (Zone 1 SHA line).
- Design B "Signs": `body class="tool hue-text"`, category band (File & Text -> index.html#text), workspace card, `.keep` (Download this tool + Inspect Annotated Source), prose, footer with ledger link + 2 closed `<details>`; light/dark themes; theme button.

## Tag table (line numbers in src/body-fat-calculator.html)

| Line | Tag | Purpose |
| --- | --- | --- |
| 314 | [SEC:constants] | units, RANGES, chart limits, DEU range, status time |
| 318 | [LIMIT] | adult input ranges |
| 335 | [LIMIT] | ACE body-fat chart cut-offs |
| 336 | [ASSUME] | category uses the unrounded Navy value |
| 353 | [SEC:messages] | MSG object with every message, label and text |
| 396 | [SEC:parse-number] | toNumber (comma strip, strict decimal check), inRange |
| 424 | [SEC:convert] | cm/in, lb/kg conversions |
| 469 | [SEC:format] | round1, format1 |
| 492 | [SEC:compute-navy] | US Navy formula |
| 514 | [SEC:compute-bmi] | Deurenberg formula, BMI, category, lean mass inputs |
| 559 | [SEC:compute-model] | compute(): validation, notes, result object |
| 578 | [DECISION] | 1,000 kg cap in metric only (same as live) |
| 613 | [SECURITY] | finite guard on all outputs |
| 657 | [SEC:state] | in-memory state only |
| 658 | [DECISION] | no storage API |
| 662 | [SEC:dom-helpers] | byId, setText, setError, setStatus, radios |
| 739 | [SEC:render] | labels, hip visibility, clearResults |
| 785 | [SEC:read-form] | gatherInput |
| 876 | [SEC:render-queue] | requestAnimationFrame coalescing |
| 892 | [SEC:busy-ui] | aria-busy while copy runs |
| 907 | [SEC:copy] | fallbackCopy, copyText, copyResults, status timer |
| 916 | [SECURITY] | textarea gets text only in .value |
| 989 | [SEC:export] | Blob + object URL download |
| 1001 | [SECURITY] | fixed download name, URL revoked |
| 1023 | [SEC:events-actions] | reset() |
| 1050 | [SEC:events-input] | input/change wiring |
| 1069 | [SEC:events-buttons] | copy/download/reset buttons |
| 1084 | [SEC:events-keyboard] | Escape -> reset |
| 1107 | [SEC:theme] | light/dark toggle, memory only |
| 1157 | [SEC:web-only] | hide site-only links on file:// |
| 1170 | [SEC:init] | collectElements, start |

## Features vs live tool

- Kept: units Imperial/Metric, sex radio, age (default 30), weight, height ft+in (min 1 ft, 0-11 in) or cm, neck, waist, hip (women only), live update, US Navy %, ACE category chip, BMI, Deurenberg %, lean body mass, under-20 note, BMI-based out-of-range note, all validation messages and ranges, Copy results with fallback, Reset (Imperial, age 30, blank measures, no sex), hip hidden for men, waist hint text.
- Added: Download summary (.txt, `helpercove-body-fat-calculator.txt`), Escape key resets, `aria-live` values, `aria-invalid` on bad fields, queued render (one update per frame).
- Dropped: ads, tracking, shared site header/footer, breadcrumb, JSON-LD/FAQ schema, related-tools links, inner tabs (live had none), service worker.
- Changed: no technical change to formulas or rounding; the 5 results show the same values as live. Number parsing is stricter: scientific notation and hex strings are rejected (plain decimals and commas are accepted).

## Self-check (run on a temp copy under hc-scratch/sbx-body-fat, not in the repo)

- Static: P0 CSP exact; no innerHTML/outerHTML/document.write/eval/new Function; no storage/worker/network APIs; `https://` appears only in the two GitHub links copied from the template; 4 zones; 23 unique anchors; all functions have JSDoc.
- `node --check` on the inline script: pass.
- Engine: live `tests/calc.test.js` adapted to the extracted Zone 3 engine: 14/14 passed. Parity vs live `assets/calc.js`: 11,523 state comparisons (valid + invalid, both sexes, both units) — 0 differences.
- Headless Chromium (Playwright, file://): 30/30 checks passed — defaults (dash values, sex error, Copy off), male imperial example (17.5% / Fitness / BMI 24.4 / 20.0% / lean lb), Copy status, Download name and text, female metric example (26.2% / Average / lean kg), hip visible for female and metric labels, waist error clears results and sets aria-invalid, Reset, Escape reset, theme toggle, no sideways scroll at 320/768/1280, `.keep` hidden on file://, 0 outside requests, 0 console errors.
- Not run: the repo gate (the router runs it), real clipboard on file:// (fallback path exercised only by status text), screen-reader check.

## Notes for review

- [IMPROVE] A results table showing the 5 ACE categories for men and women could be added in prose (not in the live tool).
- [DECISION] Download summary replaces nothing in live; Copy results is kept as the primary button.
- [DECISION] Escape resets the whole form from any focus position (live had no key shortcut).
- [TODO-REVIEW] none.
