# gcf-calculator — Step 1 build report (batch-18, Freebuff, 2026-12-27)

- File: `src/gcf-calculator.html` — 895 lines, 44,068 B raw / 13,764 B gzip (Python `gzip` level 9 on the src text; dist size comes from the gate).
- Zones: yes. Zone 1 receipt (L1-17); Zone 2 CSS (L28-135) and Markup (L139-245); Zone 3 Pure Logic Engine (L248-529); Zone 4 DOM Controller (L531-891).
- Functions: 28 named functions (11 Zone 3, 17 Zone 4 including the init helpers). One `MSG` object holds all text; limits are named constants (`MAX_NUM`, `MAX_COUNT`, `MAX_RAW`, `MAX_DIGITS`, `MAX_ECHO`, `EXAMPLES`, `DEFAULT_INPUT`, `SUP`).
- Anchors: 31 `[SEC:]` anchors, all unique.
- Live copy: `v1-site\GcfCalculator` (`assets/calc.js`, `assets/app.js`); engine ported to plain JS, logic unchanged, BigInt kept.

## Anchor table (line numbers)

| Anchor | Line | Anchor | Line |
| :--- | ---: | :--- | ---: |
| [SEC:constants] | 249 | [SEC:messages] | 262 |
| [SEC:format-int] | 292 | [SEC:format-super] | 308 |
| [SEC:gcd-big] | 326 | [SEC:gcd-pair] | 346 |
| [SEC:limit-echo] | 369 | [SEC:parse-list] | 381 |
| [SEC:factorize] | 414 | [SEC:prime-text] | 441 |
| [SEC:compute] | 460 | [SEC:state] | 532 |
| [SEC:dom-get] | 539 | [SEC:dom-node] | 549 |
| [SEC:dom-clear] | 566 | [SEC:dom-status] | 578 |
| [SEC:copy-status] | 593 | [SEC:parse-input] | 608 |
| [SEC:render-errors] | 619 | [SEC:render-steps] | 641 |
| [SEC:render-primes] | 665 | [SEC:copy-fallback] | 683 |
| [SEC:copy-text] | 711 | [SEC:copy-summary] | 730 |
| [SEC:render-compute] | 742 | [SEC:render-reset] | 775 |
| [SEC:build-examples] | 789 | [SEC:events] | 808 |
| [SEC:theme-apply] | 837 | [SEC:theme-init] | 851 |
| [SEC:web-only] | 873 | | |

## Risk and review tags

| Tag | Line | Note |
| :--- | ---: | :--- |
| [LIMIT] | 250 | MAX_COUNT = 20 numbers, each 0 to MAX_NUM = 1 trillion, raw text capped at MAX_RAW = 4,000 chars |
| [SECURITY] | 375 | rejected token is cut to MAX_ECHO = 24 chars before a message repeats it |
| [SECURITY] | 382 | parseList: digits-only regex tests, digit-length and BigInt size checks before any use; no eval |
| [SECURITY] | 642 | renderSteps: numbers are digit strings set with textContent only |
| [SECURITY] | 666 | renderPrimeViews: factor text set with textContent only |
| [SECURITY] | 712 | copyText: clipboard with hidden textarea + execCommand fallback, removed after use |
| [PERF] | 420 | factorizeNumber: trial division stops at sqrt(n) <= 1e6, at most 500,000 odd trials per number |
| [DECISION] | 827 | Escape blurs the field and clears the status lines; it never deletes the result |

[ASSUME]: none. [TODO-REVIEW]: none.

## Features vs the live tool

- Kept: 2 to 20 whole numbers, each 0 to 1,000,000,000,000, comma/space/newline separated; BigInt Euclidean algorithm folded left to right; step list per pair (dividend = quotient × divisor + remainder); prime-factor view with superscript exponents; coprime note and warning tone; example chips (12, 18 / 1071, 462 / 0, 5); Show steps and prime factors checkbox; Reset to 24, 36, 60; Copy summary with clipboard and textarea fallback; same limits and error wording (at least two numbers, 20 or fewer, whole numbers only, larger than 1,000,000,000,000, all zeros undefined).
- Changed: the Euclid steps table became a stacked list (`#stepsBody` is now a `<ul>`) so nothing scrolls sideways at 320 px; `Reset` also clears the copy status line; the prose says "Press Calculate" (Enter in a textarea adds a new line, which separates numbers); added an input cap of 4,000 characters and a shortened echo for very long rejected tokens.
- Dropped: ads, tracking, old site header/footer, breadcrumb, related links, service worker, the unused hidden `#primePanel` div. No storage was in the live tool; none here.

## Self-check (run on a temp copy outside the repo)

- `node --check` on the inline script: pass.
- Node logic test (vm with a DOM stub): 79/79 pass. Covers default 24,36,60 = 12, 12/18 = 6, 17/5 coprime, 0/5 = 5, 48/180/36 = 12, 1071/462 = 21 with exact steps, 1/999983, 1e12 values, leading zeros, newline input, 20 numbers, showSteps off, prime text (360, 1024, 1, 999983), and errors for empty, one value, all zeros, negative, decimal, letters, hex, 1e3, 1,000,000,000,001, 21 values and over-long text. Two large primes near 1e12 run in about 50 ms.
- Playwright (Chromium headless, `file://`): 53/53 pass. Covers default result, example chips, Enter-free Calculate with newlines, coprime warn tone, checkbox off hiding the steps panel, Copy summary status, error box for letters/all zeros/one number/too large/negative, results hidden and Copy disabled on error, Reset, Escape clearing status only, theme toggle, `.keep` and nav hidden on file://, no sideways scroll at 320/768/1280 px (light and dark, also after a big 8-number run at 320 px), 0 external requests, 0 console or page errors.
- Static: exact P0 CSP meta; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `localStorage`, `sessionStorage`, `fetch`, `XMLHttpRequest`, worker or wasm; `PENDING_STAMP` present.
- Big 5 inputs: empty, zero (all zeros), negative, huge (> 1e12, 20 digits) and malformed (letters, decimal, hex, 1e3) all show a clear error and hide the results.

## Notes

- [DECISION] `factorizeNumber` uses `Number(n)` for trial division; values up to 1e12 are exact in Number, and the result primes are converted back to BigInt.
- [DECISION] A leading-zero token is stripped before the digit-length check, so `0005` counts as 5.
- The two `https://` links (Inspect Annotated Source, View Audit Ledger) are plain anchors like the template; no resource loads from them.
