# Build report: sales-tax-calculator (batch-05, Step 1)
Builder: Claude Sonnet (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. File: `src/sales-tax-calculator.html`, 628 lines.

## Size and shape
- Size raw/gzip: not measured (no shell in this session). Gate will report it.
- Zones: 1, 2, 3, 4 present (markers as in template). CSP: exact P0 meta line.
- Functions: 17 named or inline-documented (parseAmount, parseRate, roundHalfUpDiv, computeTax, formatCents, formatRate, buildSummary, $, status, currentMode, setFieldError, update, copyText, saveText, applyTheme, initTheme, hideWebOnlyOnFile) plus wireEvents.
- [SEC:] anchors: 14 (constants, messages, parse-amount, parse-rate, compute, format, export, state, render, copy, events-main, theme, web-only).

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 219, 221, 223 | amount cap $1,000,000,000; rate cap 50%; warn above 20% |
| [DECISION] | 230 | quick-rate chips are generic numbers, not jurisdiction data |
| [SECURITY] | 278 | length cap before regex on amount |
| [SECURITY] | 486 | copy fallback sets textarea .value only |
| [SECURITY] | 510 | Blob URL revoked at once; fixed download name |
| [ASSUME] | 408 | in-memory last result is enough, no storage |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: amount and rate inputs, Add and Reverse modes, BigInt integer-cent half-up math, same limits and error texts, 20% warning, live update, copy results, reset, how-math-works text.
- Added: quick-rate chips (4, 5, 6, 7, 8, 8.875, 10), Download .txt with fixed name, Intl.NumberFormat money and rate display, Escape resets, 32-char input cap.
- Dropped: ads, tracking, shared header/footer, JSON-LD, related-links list, separate FAQ block (privacy and support details kept in footer), service worker, tests folder.

## Self-check
- Read only the allowed files. Shell was unavailable, so NO code was executed: no node run, no browser test, no size measure. All scores are UNVERIFIED.
- By reading: no innerHTML/outerHTML/document.write/eval/new Function, no storage, no fetch/XHR, no external resource. textContent used for all output.
- Big 5 inputs (empty, huge, negative, letters, exponent) are handled in parseAmount/parseRate by code reading only.

## Notes
- [IMPROVE] Step 2 should run the live-copy test cases (add 100 at 7.125 gives 7.13; reverse 107.13 at 7.125 gives 100.00) in a real browser.
- [DECISION] Money is formatted as cents/100 through Intl; safe because the cap keeps values far below 2^53.
- [DECISION] Input validation trims commas in amount only; rate does not accept commas.
