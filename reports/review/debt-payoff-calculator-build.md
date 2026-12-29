# Build report — debt-payoff-calculator (batch-11, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/debt-payoff-calculator.html`, 1,663 lines, 88,592 B raw / 24,115 B gzip.
Live copy: `v1-site\DebtPayoffCalculator` (live path `/money-and-insurance/debt-payoff-avalanche-vs-snowball/`, rank 43). P0 CSP, Design B "Signs", body class `tool hue-money`.

## Shape

- Zones: 4/4 (receipt; CSS + markup; pure engine; DOM controller). Function count: 42 named functions, all with JSDoc headers (inline callbacks are documented in the function that contains them).
- Anchors: 30 unique `[SEC:]` anchors. Risk tags: [SECURITY] x4, [LIMIT] x3, [DECISION] x2, [PERF] x1, [TODO-REVIEW] x0, [ASSUME] x0.
- Text: every string the script writes comes from one `MSG` object; static prose lives in the markup. `textContent` only; no innerHTML/outerHTML/document.write/eval/new Function; no storage; no network.

## Tag table

| Line | Tag | Note |
| :-: | :--- | :--- |
| 321 | [LIMIT] | Hard limits: balance $100,000,000, APR 100%, minimum $1,000,000, extra $1,000,000, 12 debts, 600 months, 40-character name (same as live) |
| 331 | [LIMIT] | MAX_INPUT_CHARS = 40 per numeric field; longer text is invalid |
| 342 | [DECISION] | Fixed download file name `helpercove-debt-payoff-calculator.txt` |
| 351 | [SECURITY] | Every message is plain text written with textContent; page text never becomes markup |
| 536 | [SECURITY] | Raw field text is matched against a strict decimal pattern (or rejected) before Number() runs |
| 668 | [PERF] [LIMIT] | Monthly loop bounded: at most 600 months x 12 debts per plan (MAX_MONTHS, MAX_DEBTS) |
| 908 | [SECURITY] | Summary lines are plain text for Copy and Download (local Blob, fixed name), no markup, no network |
| 993 | [DECISION] | Elements are looked up once at start-up; the script sits at the end of <body> |
| 1070 | [SECURITY] | Inputs and labels are created with createElement and textContent; form text never becomes markup |

## Features kept / added / dropped vs. live

- Kept: Avalanche and Snowball strategy radios (Highest APR / Lowest balance); Extra / month; default debts (Credit card 6000 / 22.9 / 180, Personal loan 4500 / 9.5 / 140); Add another debt up to 12; Remove (disabled at 1); hero ("Debt-free in 2 years, 3 months", "27 months with Avalanche"); warnings for negative amortization, flat minimum and zero minimum; 600-month cap note with remaining balances; metrics (total interest, interest saved vs. minimums, total paid); Avalanche vs. Snowball table; comparison sentence; payoff order list; Copy summary with manual textarea fallback; Reset to defaults; all live limits, errors and summary text.
- Added: Download summary (.txt, `helpercove-debt-payoff-calculator.txt`, same text as Copy); Escape resets when focus is not in a field; theme toggle (memory only, no storage); 40-character cap per numeric field; plain-text labels with dollar / percent affixes.
- Changed: error text sits under each field with `aria-invalid`; debt names trimmed and cut at 40 characters as in live; the engine exports nothing (no `window.DebtCalc` test API).
- Dropped: ads, tracking, service worker, shared site header/footer, breadcrumb, JSON-LD, related links.

## Self-check (temp copy in `hc-scratch/sbx-debt-payoff`, outside the repo)

- Static: P0 CSP line exact; `PENDING_STAMP` once; 4 zone markers; 30 unique anchors; 42/42 named functions have JSDoc; 0 inline handlers; only the two GitHub links.
- Engine parity with live `assets/calc.js` (Node vm): 0 differences on defaults, 35 fixed cases, 22 parse edge strings and 300 random valid inputs — months, total interest, total paid, savings, comparison text, warnings, payoff order and the full summary text. One intended difference: text over 40 characters is invalid (live accepts any length).
- Headless Chromium (`file://`, Playwright): 76/76 checks — defaults, Snowball switch, per-field errors and disabled Copy/Download, add / fill / remove debt, 12-debt maximum, Escape and Reset, Copy (clipboard or manual fallback), Download name and text, theme toggle, `[data-web-only]` hidden, brand/category links lose href, no sideways scroll at 320/768/1280 (defaults and extreme values, light and dark), negative-amortization warning and capped note, all-zero state, unique ids, every input labelled, aria-describedby targets exist, 0 network requests, 0 console errors.
- Not run: the repo gate (the router runs it after this hand-off), a real OS clipboard read, contrast measured with a tool (colors are the shared template tokens).

## Notes

- [DECISION] Download summary (.txt) added next to Copy summary; same summary text, fixed file name.
- [DECISION] [LIMIT] 40-character cap per numeric field blocks very long digit strings before `Number()`; live had no cap.
- [IMPROVE] The live engine's unused `suggestMinPayment` helper is not ported; the live page never calls it.
- [TODO-REVIEW] none.
