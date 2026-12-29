# Build report: roth-ira-calculator (batch-07, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. File: `src/roth-ira-calculator.html`, 1,349 lines.

## Size and shape
- Size raw/gzip: 73,135 B raw / 20,332 B gzip (measured with node zlib on a copy outside the repo).
- Zones: 1, 2, 3, 4 present (markers as in template). CSP: exact P0 meta line.
- Functions: 39 (34 top-level, 5 nested helpers), each with a JSDoc header.
- [SEC:] anchors: 18 (config, messages, parse-number, validate-inputs, compute, format, verdict-text, chart-data, state, errors, render, chart-render, copy, export, reset, controller, theme, web-only).

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 390 | CONFIG caps: contribution $0..$1,000,000; years 0..80 whole; rate 0..50%; taxNow 0..<100%; taxRet 0..100% |
| [LIMIT] | 402 | MAX_INPUT_CHARS = 32 (matches input maxlength) |
| [ASSUME] | 404 | Differences under half a cent count as a tie |
| [DECISION] | 406 | Chart x-axis spans at least 0..40% and grows with the user's rates |
| [DECISION] | 415 | MSG object holds every user-facing message and label |
| [SECURITY] | 475 | Raw text length-capped before any regex; plain decimal shapes only |
| [ASSUME] | 618 | Equal out-of-pocket cost: tie at retirement rate = current rate; nominal mode ties only at 0% |
| [ASSUME] | 842 | State is in memory only; no storage, no URL state |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: annual contribution, years, expected return, current and retirement tax rate inputs; equal out-of-pocket cost toggle; Roth and Traditional cards; tax-rate crossover headline and note; verdict line; inline SVG chart of after-tax value by retirement rate; Copy summary with manual fallback box; Reset; limits, defaults and error wording from the live tool (reviewed 2026-12-16); how-it-works, assumptions and FAQ text.
- Added: Download .txt with fixed name `helpercove-roth-ira-calculator.txt` (Blob URL revoked), a visible action status line, Escape resets, chart description for screen readers, formula text uses plain `x`, `^` and `/`.
- Dropped: ads and ad slots, tracking, shared site header/footer, JSON-LD and FAQ schema, related-links list, service worker, Save as PDF button, separate tests folder.
- Chart: binary/line chart drawn with DOM SVG elements (`createElementNS`); no CDN.

## Self-check (run on a copy in `hc-scratch/sbx-roth-ira`, outside the repo)
- `node --check` on the inline script: OK.
- Node smoke script: 116/116 checks passed (static checks + pure engine).
- Static: exact P0 CSP line; no innerHTML, outerHTML, document.write, eval, new Function, localStorage, sessionStorage, fetch, XMLHttpRequest, sendBeacon, WebSocket; every id the script uses exists in the page; 18 unique [SEC:] anchors; JSDoc on all 39 functions.
- Logic: defaults (Roth $661,225.50; Traditional $870,033.56 gross, $678,626.18 after tax; Traditional wins by $17,400.67); tie at a 24% retirement rate; nominal mode (Roth wins, crossover 0%); 0 years, $0 contribution, 0% return, 0% current rate; Big 5 invalid inputs; formatter edges; summary text; chart model.
- Not run: repo gate, Playwright/browser, real clipboard, print. All rubric scores stay UNVERIFIED.

## Notes
- [IMPROVE] QA should test the copy fallback, the Download .txt revoke and the 320/768/1280 px layouts in a real browser.
- [DECISION] Numbers are validated as text first and parsed with one parser (`parseNumeric`); exponents like `1e3` are rejected on purpose (live tool rule).
