# Build report: auto-loan-calculator (batch-05, Step 1 BUILDER / SELF_SMOKE)
Builder: Claude Sonnet, 2026-12-26. File: `src/auto-loan-calculator.html`, 785 lines per Grep (the editor shows fewer; line numbers below are Grep's).

## Size and structure
- Size raw/gzip: NOT MEASURED (shell tool was disabled in this session). The router gate will stamp it.
- Zones 1-4 present: Y. Function count: about 40 by Grep, counting nested handlers and IIFEs.
- `[SEC:]` anchors: 15 (constants, messages, parse-field, validate, compute, format, export, state, render, events-input, events-reset, copy, events-wire, theme, web-only).
- CSP: the exact P0 meta line from the template. No external resources, no storage, no worker, no wasm, no eval/new Function, no innerHTML.

## Tag table
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 249 | term 12-120, tax 0-20, APR 0-35, money cap 1e9 (constants) |
| [ASSUME] | 265 | FIELDS table drives parse and messages |
| [SECURITY] | 318 | strict regex then Number(), finite check |
| [DECISION] | 540 | state in memory only |
| [SECURITY] | 574 | schedule built with createElement/textContent |
| [SECURITY] | 693 | copy text built only from Intl-formatted numbers |
| [DECISION] | 709 | no Escape-to-reset (would wipe a deal by accident) |
[TODO-REVIEW]: none.

## Features vs live tool
- Kept: all 9 inputs, tax-after-trade checkbox, term presets 36/48/60/72, tax/APR/term warnings, no-loan credit case, extra-payment savings box, yearly amortization table, Copy results with fallback textarea, Reset (price/APR blank).
- Changed: formatting uses Intl.NumberFormat/DateTimeFormat; inputs go through Number() after a strict regex; one MSG object for all text; the yearly table uses the with-extra rows when extra > 0.
- Dropped: ads, tracking, shared site header/footer, JSON-LD/FAQ markup, canonical/og meta, breadcrumb, schedule horizontal-swipe hint, separate FAQ details.
- Not ported: downloadable results file (live tool only copies).

## Self-check
- Done: read-through against docs/01 and the template. Logic is ported 1:1 from live calc.js.
- Not run: no node, browser or size checks (shell disabled), so no Big 5 inputs, no 320/768/1280 px view, no contrast measurement. All scores UNVERIFIED.

## Notes
- [IMPROVE] The update() blank-state branch could be simpler; a reviewer may restructure it.
- [DECISION] A blank price and APR show the neutral prompt, not red errors; other errors show per field.
- [IMPROVE] Table keeps min-width 420px inside its own scroll box, so only the table scrolls sideways at 320 px, not the page.
