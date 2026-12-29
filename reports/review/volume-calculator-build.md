# Build report — Volume Calculator (`volume-calculator`), batch-20

- Built by: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27.
- File: `src/volume-calculator.html` — 1,068 lines, 54,315 B raw / 16,043 B gzip.
- Zones: 1 receipt Y · 2 CSS+Markup Y · 3 Pure Logic Y · 4 DOM Controller Y (markers match template-master.html).
- Functions: 46 named functions, each with a JSDoc header; anchors: 21 unique `[SEC:]` lines; CSP: exact P0 meta (`connect-src 'none'`).
- Design B "Signs": body class `tool hue-text`; band (File & Text), workspace card, results card, `.keep` (Download + Inspect Annotated Source), prose (how-to, formula table, limits, questions), footer with ledger link + 2 closed `<details>`; light/dark from template tokens only.

## Risk tags

| Tag | Lines |
|---|---|
| [SECURITY] | 346 `[SEC:number-helpers]` strict decimal regex + 32-char cap + Number() finite; 684 `[SEC:errors]` error nodes via textContent; 777 `[SEC:render]` result nodes via textContent; 852 `[SEC:copy]` temporary off-screen textarea fallback |
| [LIMIT] | 256 MAX_VAL 1,000,000; 271 MAX_INPUT_CHARS 32; 273 MAX_FRAC_DIGITS 4, SMALL_SIG_DIGITS 6, EXP_LOW 0.0001, EXP_HIGH 1e12, EXP_DIGITS 4 |
| [DECISION] | 257 exact length factors; 260 exact volume factors (NIST SP 811); 280 field metadata/defaults; 302 sample cylinder cm r=3 h=10; 306 one MSG object |
| [ASSUME] | 392 Intl.NumberFormat exists in target browsers |
| [TODO-REVIEW] | none |

## Anchors (line numbers in src/volume-calculator.html)

constants 255 · messages 305 · number-helpers 334 · format 375 · catalog 396 · validate 444 · formulas 476 · conversions 514 · compute 557 · state 618 · dom-helpers 628 · errors 667 · fields 712 · render 776 · run 804 · copy 851 · events-form 908 · events-keys 967 · theme 981 · web-only 1031 · init 1044

## Features kept / added / dropped vs live (v1-site/VolumeCalculator)

- Kept: seven solids (box, cube, cylinder, sphere, cone, square pyramid, triangular prism); six length units (mm, cm, m, in, ft, yd); dynamic dimension boxes with defaults and radius hints; volume in the input unit cubed; formula line with substituted values; seven conversion rows (m³, L, mL, US gal, ft³, in³, yd³); exact live factors and formatter (0, up to 4 decimals, 6 sig. digits below 1, 4-digit scientific outside 0.0001..1e12 — note: live source uses these thresholds); live recalculation; Calculate, Reset and Escape; Copy summary with textarea fallback; inline error list with the live messages; sample cylinder cm r=3 h=10; ids stay (`volumeForm`, `shape`, `unit`, `fields`, `field_<key>`, `calcStatus`, `results`, `resultCard`, `resultHeadline`, `resultFormula`, `convGrid`, `copyBtn`, `resetBtn`).
- Added: Design B shell and theme toggle; `[SEC:]` anchors and JSDoc; 32-char text cap in `parseNum`; `hasOwn` checks so `__proto__`/`constructor` cannot act as a solid or unit; `aria-invalid` marks and `aria-describedby` hints; `role=alert` error box; `inputmode=decimal`; Copy disabled and grid cleared on error; "no result to copy" message.
- Dropped: ad slots and ad scripts, Google-hosted assets, shared site header/settings button/scripts, tracking, service worker, JSON-LD/FAQ markup, related-tool links and old meta/OG tags.

## Self-check (temp copy outside the repo; scripts in v1-site/hc-scratch/sbx-volume-calculator/)

- Static: exact P0 CSP meta; zone markers; 21 unique anchors; no duplicate ids; every label/aria target exists; buttons have type; node `--check` rc 0; no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/storage/fetch/XHR/worker/wasm tokens; only 2 https links (GitHub source + audit ledger).
- Logic (test_logic.js, Zone 3 in node): 93 checks PASS — all 7 solids, sample cylinder 282.7433 cm³, box 24 m³ = 6,340.1293 gal, sphere 523.5988 in³, cone 25.1327 cm³, pyramid 48 m³, prism 60 in³, cube 1 ft³, mm/yd units, formatter, summary/detail text, every error message, prototype keys, null input, huge value scientific text.
- Smoke (browser_smoke.js, headless Chromium from file://, offline): 89 checks PASS — 0 requests, 0 console/page errors; file:// hides `.keep`/nav and strips brand/category href; sample on load; shape/unit/typing updates; blank, zero, negative, over max, malformed and exponent errors hide results, disable Copy and mark aria-invalid; Reset and Escape restore sample and focus; prism and sphere fields; Copy with stubbed clipboard text and blocked fallback; theme toggle; contrast >= 4.5:1 on tested pairs in light and dark; no horizontal scroll at 320/768/1280 px in both themes.
- Not run: dist build/stamp and the repo Playwright gate (router runs after Step 1).

## [IMPROVE] / [DECISION] notes

- [DECISION] `parseNum` stays decimal-only (no exponent), as in the live tool; typed exponents show "must be a number."
- [DECISION] Escape resets the whole form like Reset. Errors clear the hidden grid so stale cards never stay in the DOM.
- [IMPROVE] None open.
