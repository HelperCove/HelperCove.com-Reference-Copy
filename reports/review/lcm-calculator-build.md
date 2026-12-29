# Build report — LCM Calculator (`lcm-calculator`), batch-20

- Built by: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27.
- File: `src/lcm-calculator.html` — 1,019 lines, 51,563 B raw / 15,781 B gzip.
- Zones: 1 receipt Y · 2 CSS+Markup Y · 3 Pure Logic Y · 4 DOM Controller Y (markers match template-master.html).
- Functions: 35 named declarations plus the `followSystem` handler, each with a JSDoc header; anchors: 32 unique `[SEC:]` lines; CSP: exact P0 meta (`connect-src 'none'`).
- Design B "Signs": body class `tool hue-text`; band (File & Text), workspace card, results cards, `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link + 2 closed `<details>`; light/dark from template tokens only.

## Risk tags

| Tag | Lines |
|---|---|
| [SECURITY] | 353 `[SEC:echo-token]` typed echo cut to 24 chars, text only; 409 `[SEC:parse-list]` length cap + whole-number regex before BigInt; 661 `[SEC:render-errors]`, 693 `[SEC:render-steps]`, 720 `[SEC:render-prime]`, 739 `[SEC:render]` textContent/makeNode only; 774 `[SEC:render-queue]`; 798 `[SEC:copy]` plain-text clipboard + temporary textarea fallback |
| [LIMIT] | 256: numbers 1 to 1e12 (13 digits), 2 to 20 numbers; 261: input text 1,000 chars; 263: echoed token 24 chars; 265: token 13 digits; 267: large-answer note above 15 digits; 269: debounce 200 ms |
| [DECISION] | 276: example chips + default 4, 6 from live; 279: superscript exponent text; 283: one plain-string MSG object with `{0}` placeholders filled by `fillMessage`; 608: memory-only state |
| [PERF] | 271 and 440: trial division up to sqrt(n), at most 500,000 trials per number, 20 numbers max |
| [ASSUME] | none |
| [TODO-REVIEW] | none |

## Anchors (line numbers in src/lcm-calculator.html)

`constants` L255 · `messages` L282 · `fill-message` L307 · `format` L322 · `format-superscript` L337 · `echo-token` L352 · `gcd` L365 · `gcd-steps` L385 · `parse-list` L408 · `factorize` L439 · `prime-text` L466 · `prime-view` L483 · `summary` L511 · `compute` L545 · `dom-refs` L597 · `state` L607 · `dom-helpers` L632 · `render-errors` L660 · `render-steps` L692 · `render-prime` L719 · `render` L738 · `render-queue` L773 · `copy` L797 · `events-form` L838 · `events-examples` L861 · `events-copy` L877 · `events-reset` L890 · `events-keys` L906 · `events-pagehide` L918 · `init` L929 · `theme` L955 · `web-only` L1004

## Features vs live copy (`v1-site/LcmCalculator`)

- Kept: 2 to 20 positive whole numbers from 1 to 1,000,000,000,000 split on commas, spaces or new lines; examples 12, 18 / 5, 7, 9 / 1000000, 999999 and default 4, 6; Show steps and prime factors checkbox; Calculate/Enter, Reset, live recalculation; BigInt LCM by Euclid GCD with `(a / gcd) * b`; steps table (pair, dividend = quotient × divisor + remainder steps, LCM); "Exact answer, large number." note above 15 digits; prime-factor list per number and highest-powers cross-check; Copy summary with Clipboard API + textarea fallback; all validation and status messages.
- Added: 1,000-character input cap and 24-character error echo cap; text-only DOM factory; aria labels and live status regions; theme toggle, Escape reset, Design B shell; `[DECISION]` placeholders in MSG stay plain strings.
- Dropped: ads and ad slots, shared site header/settings button, external CSS/scripts, tracking, FAQ headings, related-tool links, Google privacy note.
- Engine matches the live `LcmCalc.compute` output (equation, grouped digits, pair steps, factor order, summary lines), including the live step sequence that starts with `4 = 0 × 6 + 4`.

## Self-check (source page; scripts in v1-site/hc-scratch/sbx-lcm-calculator/)

- Static: P0 CSP exact; 32 anchors unique; 35 named functions all have JSDoc; no network/storage/worker/wasm/eval/innerHTML tokens; only 2 https links (GitHub source + ledger); `node --check` rc 0.
- Logic (Node vm on Zone 3): 93/93 pass — default, spec cases (12/18, 5/7/9, 8/12/16, 21/6, 1/999983, 1000000/999999, 13/17/19/23, max pair), 20-number list, 21 rejected, large note, showSteps off, prime cross-check, all error messages, long/unicode/decimal/hex/negative/zero echo limits.
- Browser (headless Chromium, offline `file://`, read-only): 68/68 pass — default render, chips, checkbox, debounced live input, error hiding results and disabling Copy, big exact result, grouped equation, copied summary text, Reset, Escape, theme toggle, no sideways scroll at 320/768/1280 px in both themes, contrast >= 4.5:1, 0 requests, 0 console/page errors.
- Not run: dist build/stamp and the repo gate (the router runs the gate after Step 1).

## [IMPROVE] / [DECISION] notes

- [DECISION] `MSG` entries are plain strings with `{0}` placeholders; `fillMessage` inserts values as text so every word stays in one object.
- [DECISION] Factorization uses `Number()` for trial division because every input is <= 1e12 (< 2^53); the LCM itself stays BigInt-exact.
- [IMPROVE] A `tone` result class was replaced by the existing `.warn` note and status classes so only template tokens are used.
