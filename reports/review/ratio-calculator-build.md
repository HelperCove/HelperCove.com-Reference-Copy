# Build report — Ratio Calculator (`ratio-calculator`), batch-19

- Built by: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27.
- File: `src/ratio-calculator.html` — 1,295 lines, 63,989 B raw / 17,944 B gzip.
- Zones: 1 receipt Y · 2 CSS+Markup Y · 3 Pure Logic Y · 4 DOM Controller Y (markers match template-master.html).
- Functions: 42 (38 top-level + 4 inner handlers), each with a JSDoc header; anchors: 27 unique `[SEC:]` lines; CSP: exact P0 meta (`connect-src 'none'`).
- Design B "Signs": body class `tool hue-text`; band, workspace card, results card, `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link + 2 closed `<details>`; light/dark from template tokens only (no gradients, shadows, tints, purple or web fonts).

## Risk tags

| Tag | Lines |
|---|---|
| [SECURITY] | 416 `[SEC:parse-decimal]` regex + Number() finite guard before BigInt; 920 `[SEC:render-errors]` textContent only; 942 `[SEC:render]` textContent only; 1064 `[SEC:copy]` temporary textarea fallback |
| [LIMIT] | 252: 12 whole digits, 6 decimals, ratio value 4 places, fraction denominator <= 1000 |
| [DECISION] | 251: exact BigInt scaled-decimal math ported from live; 281: all user text in one MSG object |
| [ASSUME] | none |
| [TODO-REVIEW] | none |

## Features vs live copy (`v1-site/RatioCalculator`)

- Kept: 3 modes (Simplify A : B; Solve A : B = C : D with any one of A/B/C/D blank; Scale A : B by a factor > 0); exact parsing with 12-digit / 6-decimal limits, commas and spaces allowed, leading + allowed; simplify results (simplified ratio, ratio value A / B to 4 places, sum of parts, GCD, original); solve results (missing term, solved proportion, ≈ with half-up 6-place rounding, fraction when reduced denominator <= 1000, multiplier between sides, formula); scale results (scaled ratio, factor, ratio value, original); live limits and error messages; default examples 12 : 18, 3 : 4 = 9 : ?, 2 : 3 × 4; Reset, live recalculation on input, Calculate/Enter, Escape reset, Copy summary with textarea fallback.
- Added: tablist keyboard support (Left/Right/Home/End), `role=status` / `role=alert` feedback, labels and focus rings (template), Design B shell.
- Dropped: ads and ad scripts, Google-hosted assets, shared site header/footer, external stylesheet and scripts, tracking. No storage, no requests.
- `Intl.NumberFormat` not used: output strings stay exact plain decimals for Copy summary and exact checks. Inputs pass `Number()` + `Number.isFinite` before BigInt scaling.

## Self-check (source page opened from `file://` in offline headless Chromium; no repo script run)

- Static: exact P0 CSP meta; 27 anchors unique; all ids used by JS exist; `node --check` on the inline script rc 0; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `localStorage`, `sessionStorage`, `fetch`, XHR, worker or wasm; only 2 https links (GitHub source link + audit ledger link).
- Smoke (74 checks, 74 pass): default 2 : 3; 2.5 : 5 = 1 : 2; 1,200 : 1,800 = 2 : 3; 0 : 7 = 0 : 1 (value 0.0000, sum 1); 7 : 0 stays 7 : 0 (undefined); 0 : 0 rejected; blank / abc / negative / 1e400 / 7 decimals / 13 digits show named messages; Solve for D = 12, C = 9, A = 1.5, B = 3; repeating C ≈ 1.333333 with 4/3 and half-up note; 2 blanks and 0 blanks rejected; zero divisor message; Scale 2.5 : 3.5 × 2 = 5 : 7; 0 : 7 × 4 = 0 : 28; 7 : 0 undefined; factor 0 and negative rejected; Copy status set; Reset and Escape restore defaults; Calculate button; theme toggle; tab keyboard; 320/768/1280 px no sideways scroll; file:// hides `.keep` and strips brand/category href; 0 external requests, 0 console or page errors.
- Big 5: blank -> prompt; `abc` malformed -> error; `1e400` huge -> error; `1e-400` tiny -> error; unicode digits and 500 digits -> error; negative -> error. No result shown on error.
- Not run: dist build/stamp and repo Playwright gate (router runs after Step 1); contrast not measured with a tool (colors come from template tokens).

## [IMPROVE] / [DECISION] notes

- [DECISION] Results use exact plain decimals with no thousands separators, to match live output and copied summaries.
- [IMPROVE] A locale-formatted display line could be added later; not needed for parity.
