# Build report: mortgage-refinance-calculator (batch-07, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/mortgage-refinance-calculator.html`, 1,830 lines, 92,346 B raw / 24,033 B gzip.

## Size and shape
- Zones 1-4 present; CSP line equals P0 exactly (`connect-src 'none'`); no external resource, no storage, no network, no worker/wasm.
- Functions: 56 (all with a JSDoc header); `[SEC:]` anchors: 20 (unique).
- Design B "Signs": category band (Money & Insurance), workspace card, `.keep` (Download + Inspect Annotated Source), prose, footer with 2 closed details; body class `tool hue-money`.

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 400 | balance $100M, rate 30%, term 600 months, costs $1M, stay 1-15, loop 600, raw input 64 chars |
| [ASSUME] | 401 | P&I only; taxes, insurance, PMI, HOA, escrow excluded |
| [DECISION] | 402 | memory only: no storage/cookies/URL; old share link dropped |
| [DECISION] | 706 | remaining term in years rounds to whole months (as live) |
| [SECURITY] | 623 | parse-number: raw length cap first, then fixed linear patterns |
| [SECURITY] | 655 | validate-inputs: every raw field validated before any math |
| [PERF] | 788 | schedule capped at 600 rows |
| [SECURITY] | 1509 | render-result: textContent only |
| [SECURITY] | 1635 | copy fallback: temporary textarea, plain text only |
| [SECURITY] | 1683 | download: plain-text Blob, fixed name, URL revoked at once |
| [TODO-REVIEW] | none | |

Anchors (line): constants 397, messages 433, format 530, parse-number 622, validate-inputs 654, payment 769, schedule 787, analyze 820, banner 947, notices 1062, calculate 1127, summary-text 1145, controller 1218, state 1278, render-result 1508, clipboard 1634, export 1682, events-form 1709, theme 1765, web-only 1815.

## Features vs live copy
- Kept: all 8 inputs (balance, current rate, remaining term years/months, new rate, 15/20/30-year term, closing costs, out-of-pocket/roll radio, 1-15 year stay slider); current/new P&I payments and monthly difference chip; break-even month, sub-label and note; net savings at planned stay; 3/5/10-year plus planned-stay savings table; loan summary; rate/term/break-even notices; banner tone and text; all limits, defaults (dated 2026-12-16) and validation messages; reset; Escape reset; live update on input.
- Added (v2): Copy results (clipboard API + textarea fallback); Download summary as fixed-name `helpercove-mortgage-refinance-calculator.txt` (Blob, URL revoked); theme toggle (memory only); web-only hiding on file://; 4-zone structure with JSDoc and anchors; prose with FAQ.
- Dropped: ads/AdSense, tracking, JSON-LD meta, site header/footer, related links, service worker; share-link state (none kept; the page stores nothing).

## Self-check (temp copy outside the repo: hc-scratch/sbx-mortgage-refi)
- `node --check` on the inline script: OK.
- Engine parity vs live `assets/calc.js`: 0 failures over the defaults, 27 edge cases (commas, $/%, same/higher rate, rolled costs, old loan ends inside stay, shorter term, 0% rate, cap limits, empty/letters/negative/exponent/bad ranges) and 300 random valid cases; compared payments, break-even month, snapshots, banner text, note, notices and errors. One wording fix kept: break-even after the stay says "1 month" not "1 months" for month 1 (same for the sub-label).
- Headless Chromium (Playwright, file://): default result matches (14 months, $23,575 net over 7 years); rolled mode updates the loan summary and break-even; empty balance shows the field error, hides the result body and disables Copy/Download; Reset restores all defaults; Copy says "Results copied."; Download yields `helpercove-mortgage-refinance-calculator.txt`; theme toggles light/dark; no console errors; zero network requests; no sideways scroll at 320/768/1280 px and with extreme inputs at 320 px (the diff chip wraps; the savings table scrolls inside its wrapper).
- Contrast (calculated): minimum 6.82:1 (warn text on white); ink 18.9:1, muted 10.4:1 light / 11.7:1 dark.
- Static checks: no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket, textContent only; 40 referenced ids all exist in the markup; two footer details closed by default.

## Notes
- [IMPROVE] Step 5 QA should check real-browser rendering: the 320 px metric cards with extreme values, and keyboard arrow changes on the cost-mode radios.
- [DECISION] The long-input cap (64 raw chars) rejects 100 spaces + digit as a format error; the live parser accepted it. Normal inputs behave the same.
- Nothing ported is missing; no [TODO-REVIEW] left.
