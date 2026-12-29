# factor-calculator — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/factor-calculator.html` — 45,603 B raw / 13,731 B gzip, 953 lines.
- Zones: Zone 1 Y · Zone 2 Y (CSS + Markup) · Zone 3 Y · Zone 4 Y.
- Functions: 34 named functions, each with a JSDoc header; 23 unique `[SEC:]` anchors; CSP: exact P0 meta (`connect-src 'none'`).
- Design B "Signs": category band (File & Text), workspace card, result card, fact list panel, `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link + 2 closed `<details>`; `body class="tool hue-text"`; light and dark themes; P0 CSP exact in `<head>`.

## Tag table (line numbers in src/factor-calculator.html)

| Line | Tag | Text |
|---|---|---|
| 240 | [LIMIT] | Whole numbers 1 to 1,000,000,000,000 only; exact BigInt arithmetic |
| 243 | [LIMIT] | Raw input cap 40 characters (MAX_INPUT_CHARS) |
| 249 | [DECISION] | All user-facing words live in one MSG object |
| 341 | [SECURITY] | Length cap, sign check, anchored digit regex before BigInt() in parseInput |
| 365 | [PERF] | At most 500,000 odd trial steps for a large prime in factorize |
| 375 | [DECISION] | Number(n) safe only because parseInput limits n to 10^12; finite + safe-integer check |
| 559 | [DECISION] | Last valid result kept in memory only (no storage); Copy reads it |
| 613 | [SECURITY] | Error text reaches the DOM through createElement and textContent only |
| 664 | [SECURITY] | Result text written with textContent only; no markup parsed |
| 767 | [SECURITY] | Copy writes plain text only; temporary read-only textarea removed at once |
| 836 | [DECISION] | Escape also resets the form like the template shortcut |
| 907 | [DECISION] | Manual theme choice lives in memory only; no storage |

[TODO-REVIEW]: none. [ASSUME]: none.

## [SEC:] anchors (23)

constants L239 · messages L248 · number-format L286 · parse-input L340 · factorize L364 · build-factors L394 · prime-text L418 · format-lists L438 · compute L467 · divisor-formulas L488 · headline-detail L503 · state L558 · dom-refs L562 · dom-helpers L584 · ui-messages L612 · render L647 · events-form L687 · events-copy L738 · copy L766 · events-keyboard L830 · theme L855 · web-only L910 · init L925

## Features kept / added / dropped vs live (v1-site/FactorCalculator)

- Kept: whole numbers 1 to 1,000,000,000,000; five example chips (12, 28, 100, 360, 997); Calculate/Enter; Reset; live error box "Check the number:"; results card headline + detail; factor list, factor pairs (smaller factor first), prime factorization with superscript exponents, divisor count, sum of divisors, classification (perfect, abundant, deficient; 1 deficient by convention); Copy summary with Clipboard API + textarea fallback; same validation messages for blank, zero, negative, decimal, letters, over-limit; guide prose.
- Added: `[DECISION]` 40-character input cap with its own message; Escape resets; focus returns to the field on Reset; aria-describedby hint, role=alert error box, role=status lines, labelled example group; Design B shell with hue-text band; theme toggle (memory only).
- Dropped: ads and ad slots, Google ad script, tracking, service worker, shared site header/settings button, shared site scripts, FAQ `<details>` (FAQ kept as plain headings and paragraphs), related-tool links and SEO/OG meta (not in the v2 template).

## Self-check (read-only on the repo file; scripts in v1-site/hc-scratch/sbx-factor-calculator/)

- Static: exact P0 CSP PASS; 4 zone markers PASS; 23 anchors unique PASS; JSDoc on all 34 named functions PASS; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `localStorage`, `sessionStorage`, `fetch`, XHR, worker or wasm PASS (only CSP's allowed `blob:` text); 2 https links (source link, audit link) plus the CSP `http-equiv` meta; `node --check` rc 0 PASS.
- Logic (Node on Zone 3, test_logic.js): 101 checks PASS — parse good/bad (blank, zero, negative, decimal, letters, `1e3`, `+5`, unicode, over max, over 40 chars, non-string); 12 (factors, pairs, 2² × 3, tau 6, sigma 28, abundant, detail), 28 (perfect, sigma 56), 1 (factors [1], "1 has no prime factors", deficient), 2 (prime, singular headline), 100 (9 factors, 217, abundant), 360 (24 factors, 12 pairs, 2³ × 3² × 5, sigma 1,170), 997 (prime), 10^12 (169 factors, 85 pairs, 2¹² × 5¹², sigma 2,499,694,822,171), large prime 999999999989 (deficient, fast), 10^12−1 (prime product equals n, all 256 factors divide), bad inputs return `{ok:false, errors}` only.
- Browser (offline headless Chromium from a temp copy, smoke.js): 116 checks PASS — 0 requests, 0 console/page errors; load state (results/prompt/copy button/error box); Calculate, Enter, chip click; 1, 360 and 1,000,000,000,000 shown; 8 bad inputs (including `<img onerror>`) show error + fix status, hide results, no bad tokens, no injected element; blank clears; Reset and Escape; Copy summary matches the 7 clipboard lines; theme toggle + aria label; contrast >= 4.5:1 on band, main button, body and error text in both themes; no sideways scroll at 320/768/1280 px; labels, describedby, live regions; file:// hides `.keep` and strips brand/category href.
- Not run: repo Playwright gate and dist build/stamp (the router runs the gate after Step 1).
