# Build report — fraction-calculator (batch-17, Step 1 Freebuff builder)

- File: `src/fraction-calculator.html` — 49,145 B raw / 14,686 B gzip; 988 lines; CSP P0.
- Builder: Freebuff subagent (Step 1 BUILDER / SELF_SMOKE), 2026-12-27.
- Zones present: Y (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 logic, Zone 4 controller).
- Functions: 30 named functions, each with a JSDoc header; SEC anchors: 18 (all unique).
- Live source: `v1-site\FractionCalculator` (index.html, assets/calc.js, assets/app.js).

## Tag table (line numbers in src/fraction-calculator.html)

| Line | Tag | What |
| :-: | :--- | :--- |
| 251 | [LIMIT] | MAX_DIGITS = 6 and MAX_DEN = 999999 for whole, numerator and denominator |
| 254 | [DECISION] | DECIMAL_PLACES = 6, half-up rounding, ≈ when the decimal continues |
| 262 | [DECISION] | operator select sends ASCII values; OP_ALIASES maps them to math signs |
| 509 | [SECURITY] | compute() parses every box with regex + BigInt and returns plain strings only |
| 641 | [LIMIT] | DEBOUNCE_MS = 150 for the typing refresh |

No [TODO-REVIEW] or [ASSUME] tags remain.

## Features kept / added / dropped vs live

- Kept: Fraction A and B (whole, numerator, denominator), + − × ÷, Mixed number results toggle, Show steps toggle, exact BigInt math, GCD reduction, mixed number, decimal with ≈, worked steps, Copy summary, Reset, live typing refresh, inline error list, limits text and FAQ.
- Added: Escape shortcut to reset (template shell); theme toggle and "Keep a copy" box from the template; hidden-textarea clipboard fallback; sign-normalized product in the division step.
- Dropped: ad slots, shared header/footer, breadcrumb, related links and the old site scripts (old site shell only).

## Self-check done

- Node logic tests (`hc-scratch/sbx-fraction-calculator/test_logic.js`): 51/51 pass — 1/2+1/3=5/6 ≈0.833333; 3/4−1/6=7/12; 2/3×3/4=1/2; 5/6÷2/3=1 1/4; 2 1/2+1 3/4=4 1/4; 1/2+(−1/3)=1/6; −2 1/3+1=−1 1/3; 6/8×4/3=1; 0/5+1/2=1/2; zero/negative/empty denominator; 7-digit and letter rejection; division by zero; 999999/999999+1/999999; decimal rounding carry; mixed toggle; bad operator.
- Playwright file:// smoke (`hc-scratch/sbx-fraction-calculator/smoke.js`, headless Chromium): default result 5/6, 3/4−1/6=7/12, 5/6÷2/3=1 1/4 and 5/4 with mixed off, error box + hidden result on bad input, division-by-zero message, Reset, Enter/submit, Escape, theme toggle, Copy summary status, 0 network requests, 0 console errors, no sideways scroll at 320 and 768 px, keep box hidden on file://.
- Static check (`hc-scratch/sbx-fraction-calculator/static_check.py`): CSP meta exact P0; no innerHTML/outerHTML/document.write/eval/new Function/fetch/XHR/storage/worker; all ids unique and labelled; 0 inline style attributes.

## Notes

- [DECISION] Button and status ids follow template-master (`run-btn`, `reset-btn`, `status-msg`, `copy-btn`); the answer line uses `#resultMain`. Field ids match the live copy (`aWhole`, `aNum`, `aDen`, `op`, `bWhole`, `bNum`, `bDen`, `mixedOpt`, `stepsOpt`, `errorBox`, `results`, `resultCard`, `resultHeadline`, `resultMixed`, `resultDecimal`, `stepsPanel`, `stepsList`).
- [IMPROVE] Steps show the original mixed numbers before converting; negative operands are wrapped in parentheses in the headline.
- [DECISION] Not run by builder: `scripts/build_and_stamp.py`; no commit or push.
