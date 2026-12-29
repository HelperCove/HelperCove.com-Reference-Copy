# Build report — prime-number-calculator (batch-18, Step 1, Freebuff)

- File: `src/prime-number-calculator.html` — 777 lines; 40,938 B raw / 12,634 B gzip.
- Zones present: Y (Zone 1 receipt with `SHA-256 (dist): PENDING_STAMP`, Zone 2 CSS + Markup, Zone 3 pure logic, Zone 4 DOM controller; markers exact).
- Functions: 30 (9 pure logic, 11 controller, theme + web-only helpers, inline callbacks); JSDoc header on every named function.
- Anchors: 25 unique `[SEC:]` anchors.
- CSP: exact P0 meta from `src/template-master.html` (`connect-src 'none'`); no external resources, no network calls, no storage/worker/wasm.
- Design B "Signs": `body class="tool hue-text"`; category band, workspace card, `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link + 2 closed details; light and dark; 320/768/1280 px.

## Tag table

| Tag | Line | Note |
| :-- | --: | :--- |
| [LIMIT] | 225 | MAX_SAFE 2^53−1 (16 digits), MAX_RAW_CHARS 200, FACTOR_LIMIT 10^12, SEARCH_CAP 2000 steps |
| [SECURITY] | 274 | `[SEC:parse-input]`: trim, strip commas/spaces, `^\d+$` check before `BigInt()` |
| [DECISION] | 354 | composites above 10^12: classification only, factor skipped to bound the loop |
| [ASSUME] | 405 | `Intl.NumberFormat` formats BigInt in current browsers; regex grouping fallback |
| [DECISION] | 512 | no storage; theme, input and last result live in memory only |
| [SECURITY] | 541 | `[SEC:render]`: every result field via `textContent` |
| [DECISION] | 623 | Reset restores sample 97 and checks it (live tool behaviour) |
| [SECURITY] | 637 | `[SEC:copy]`: clipboard write, fallback on failure |
| [SECURITY] | 655 | `[SEC:copy-fallback]`: hidden textarea + `execCommand`, removed after |
| [TODO-REVIEW] | — | none |

## Anchor table

constants L224 · messages L235 · parse-input L273 · mod-pow L296 · is-prime L318 · smallest-factor L352 · neighbor-primes L371 · format L404 · compute L420 · summary L492 · controller L511 · dom-refs L515 · status L526 · render L540 · render-error L567 · run L582 · debounce L596 · chips L608 · reset L622 · copy L636 · copy-fallback L654 · events L676 · theme-apply L712 · theme-init L725 · web-only L762

## Features vs live copy (`v1-site/PrimeNumberCalculator`)

- Kept: whole number 0 to 9,007,199,254,740,991 with commas/spaces ignored; 0/1 convention texts; deterministic Miller–Rabin bases 2..37 with small-prime trial division; smallest prime factor for composites up to 10^12; factor-not-shown note above; previous/next prime (max 2,000 steps); chips 1, 2, 97, 561, 1000003; Check/Reset; live debounced check; inline errors; Copy summary; FAQ.
- Added: Escape = Reset; hint line under the box; single-file v2 shell.
- Dropped: ad slots, old site header/footer/settings, breadcrumb, related links, service worker and site scripts; live UMD wrapper and engine helper exports.
- Changed: verdict headline uses the same texts as live; numbers in the cards use `Intl.NumberFormat` grouping; Reset and Check share one handler.

## Self-check (temp copy outside the repo; repo file not run through the gate)

- `node --check` on the inline script: OK.
- Node logic tests: 5 suites, 0 failed — constants/helpers; all 10 live spec cases (2, 1, 0, 4, 97, 561, 7919, 1000003, 341550071728321, validation); commas/spaces/leading zeros; 10^12 boundary (1000000000000 factor 2, 1000000000001 not shown); max 9007199254740991 prev 9007199254740881 next 9007199254740997; pseudoprimes 2047..341550071728321 rejected; error texts for empty, -7, -0, 2.5, abc, 1e6, +5, 2^53, 17 digits, 201 chars.
- Playwright `file://` smoke (headless Chromium, temp copy): 85/85 — 0 requests, 0 console/page errors, 0 CSP violations; initial 97 result; chip 561; debounced typing 1000003; errors hide results and disable Copy; Reset; Escape; Copy status; theme toggle; contrast >= 4.5:1 for body, band, chip, stat sub, hint, status in both themes; no sideways scroll at 320/768/1280; 44 px targets; `.keep` and nav hidden and brand/category href removed on `file://`.
- Gate not run by rule; `scripts/build_and_stamp.py` and Playwright specs run after Step 1.

## Notes

- [IMPROVE] In a later pass, a live region could announce the three stat cards; the status line already carries the verdict.
