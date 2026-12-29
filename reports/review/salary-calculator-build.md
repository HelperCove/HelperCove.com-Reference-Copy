# Build report — salary-calculator (batch-08, Step 1 BUILDER / SELF_SMOKE)
Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. File: `src/salary-calculator.html`, 1,501 lines, 85,149 B raw / 22,238 B gzip.
Live copy: v1-site\SalaryEstimator (index.html, assets/core.js, assets/app.js, assets/styles.css, ENGINES.md, TODO.md).

## Shape
- CSP: exact P0 meta line (`connect-src 'none'`); no external resources, no inline network calls, no storage, no worker/wasm. Model(s): none.
- Zones: Zone 1 receipt in the header comment; Zone 2 CSS (line 28) + Markup (line 136); Zone 3 Pure Logic Engine (line 349); Zone 4 DOM Controller (line 1093).
- Functions: 34, all with a JSDoc header. [SEC:] anchors: 28, all unique. One `MSG` object for all text; `textContent` only.
- Design B "Signs": skip link, header + theme button, category band (Money & Insurance, `body.tool.hue-money`), workspace cards, `.keep` (Download + Inspect Annotated Source), prose with 5 closed FAQ details, footer with ledger link and 2 closed `<details>`; light/dark; 320/768/1280 px.

## Tag table (line numbers)
| Line | Tag | Note |
| :-: | :--- | :--- |
| 351 | `DECISION` | [DECISION] Static 2026 federal table bundled on purpose; stale-year warning instead of auto-update. |
| 352 | `ASSUME` | [ASSUME] Federal tax uses the standard deduction only; state tax is a flat rate on gross after pre-tax deductions. |
| 354 | `LIMIT` | [LIMIT] MAX_MONEY_CENTS = 1000000000 ($10,000,000 in cents) blocks overflow input. |
| 357 | `LIMIT` | [LIMIT] MAX_FIELD_CHARS = 24; the HTML maxlength attributes match it. |
| 523 | `SECURITY` | [SECURITY] Money text checked with fixed regex and Number limits; no eval, no HTML, never NaN. |
| 547 | `SECURITY` | [SECURITY] Percent text checked with fixed regex and Number limits; no eval, no HTML, never NaN. |
| 570 | `SECURITY` | [SECURITY] Schedule text checked with fixed regex and Number limits; no eval, no HTML, never NaN. |
| 872 | `DECISION` | [DECISION] Deductions above gross stop the model with an error; the live tool showed a negative net. |
| 873 | `ASSUME` | [ASSUME] 401(k) lowers income tax only; HSA and health premiums also lower FICA wages. |
| 1019 | `DECISION` | [DECISION] Live Print summary and print area dropped; Copy summary and Download .txt replace them. |
| 1100 | `SECURITY` | [SECURITY] Screen text set with textContent only; no innerHTML, outerHTML or document.write. |
| 1311 | `SECURITY` | [SECURITY] Clipboard write only; no upload and no network. |
| 1340 | `SECURITY` | [SECURITY] One local Blob URL with a fixed file name, released after use; no user data in a URL. |

[TODO-REVIEW]: none left open. [IMPROVE] ideas: a local tax-table file for later years; a saved-copy note for state tax.

## Features vs live copy
- Kept: 6 pay fields with anchor switching; hours/days/paid weeks/unpaid leave weeks; take-home inputs (401(k) percent or amount, HSA, health, filing, flat state rate, bracket or effective federal mode); 12 result boxes; assumptions list; overtime helper (1.5x, 2x); two-offer comparison with difference; Copy summary; Reset; Escape reset; stale-table warning.
- Added: Download summary (.txt, fixed name `helpercove-salary-calculator.txt`); inline anchor highlight and `is-anchor` field border; field errors shown as text messages.
- Dropped: ads, tracking, service worker, shared site header/footer, JSON-LD meta, Print summary/printArea (replaced by Download .txt), localStorage-style settings/palettes, FAQPage markup.
- Changed: `computeModel(state, currentYear)` takes the year as a parameter instead of reading the clock inside; mulDiv is sign-safe; deductions above gross are an error instead of a negative net; money/percent/count parsers also cap text length.

## Self-check (temp copy in v1-site\hc-scratch\sbx-salary\)
- `node --check` on the inline script: OK. Static: exact P0 CSP, PENDING_STAMP, 4 zone markers, 28 unique anchors, 34 JSDoc functions, no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/Math.random.
- Engine parity vs live `assets/core.js`: 39 state cases (defaults, mfj, 401k percent/amount, HSA+health, state 5.25%, effective mode, unpaid weeks, all 6 anchors, custom schedule, offers tie/pre-tax, $500k, $9,999,999.99, SS cap at $184,500 and $184,500.01, empty, negative, huge, unicode, XSS, exponent, bad rates, bad hours/days/weeks, bad filing). Zero differences on all valid cases; the only differences are the deliberate strict deduction errors.
- Headless Chromium (Playwright, file://): 74/74 checks passed. Defaults ($60,000 single -> gross $60,000.00, federal $5,020.00, FICA $4,590.00, net $50,390.00 / $4,199.17 / $1,938.08 / $24.23, offers $61,592.50 vs $66,517.00, diff $4,924.50), anchor switch (hourly 30 -> annual 62,400.00), Reset, Escape, empty form, Big 5 bad inputs, 401(k) percent/amount, mfj, state 5%, effective 15%, unpaid weeks, offer errors, copy message, download name + text, theme toggle, `[data-web-only]` hidden on file://, 0 overflow at 320/768/1280, labels on all inputs, 44 px inputs, 0 console errors, 0 outside requests.
- Not run here: the repo gate (Playwright router), contrast measurement by tool, and a screen-reader pass.
