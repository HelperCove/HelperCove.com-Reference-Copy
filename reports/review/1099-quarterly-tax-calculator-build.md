# Build report: 1099-quarterly-tax-calculator (batch-07, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/1099-quarterly-tax-calculator.html`, 1,444 lines, 79,484 bytes raw / 22,004 bytes gzip.

## Size and shape
- Zones: 1 receipt, 2 CSS + markup, 3 pure logic, 4 DOM controller (markers as in the template). CSP: exact P0 meta line; no models, no network, no storage.
- Functions: 38 named (14 in Zone 3, 24 in Zone 4) plus inline callbacks; every named function has a JSDoc header.
- [SEC:] anchors: 23, all unique (constants, messages, parse-money, validate, brackets, schedule-engine, compute, format, controller, state, status-line, form-read, errors, render, copy, export, busy-ui, render-queue, theme, web-only, events-input, events-actions, init).

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 344 | MAX_INPUT = 1,000,000,000: cap for every money field |
| [ASSUME] | 346 | 2026 figures: IRS Rev. Proc. 2025-32, Pub 505 (2026), Pub 15 (2026), Topic 560; update once a year |
| [DECISION] | 371 | fixed filing-status list; unknown value falls back to single with an error |
| [SECURITY] | 498 | parseMoney: strict format regex + Number() + finite check + cap; never evaluates text |
| [LIMIT] | 499 | money field text is capped at 40 characters before the regex runs |
| [DECISION] | 730 | Additional Medicare Tax: 0.9% on W-2 wages above threshold plus SE income above threshold reduced by W-2 wages (Topic 560) |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: all 7 inputs (filing status, gross revenue, business expenses, W-2 wages, W-2 withholding, prior-year tax, first-year and high-AGI checkboxes); per-quarter / per-month switch; Safe Harbor and current-year projected cards; set-aside banner; net-profit hint; 2026 quarter schedule with next / passed / weekend-shifted chips; note text; Copy summary with blocked-clipboard fallback; Reset and Escape; theme toggle; live-region announce; validation messages; the full prose, FAQ and source links.
- Changed: "Save as PDF" (window.print) is replaced by "Download summary (.txt)" with the fixed name `helpercove-1099-quarterly-tax-calculator.txt`. Layout is the v2 Design B shell from `src/template-master.html`.
- Dropped: ads, tracking, shared site header/footer, JSON-LD/FAQ schema, service worker, related links, breadcrumb (v2 uses the band + category link).

## Self-check (temp copy in `hc-scratch/sbx-1099-tax`; repo changed only in the 3 output files)
- Static: CSP line exact P0, PENDING_STAMP present, all zone markers present, no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket, 23 unique anchors, 38/38 JSDoc headers, every `byId` id exists in the markup.
- Node: `node --check` on the extracted page script OK; every test in the live `tests/calc.test.js` passes against the extracted engine (rc 0): defaults, brackets, MFJ/MFS, SE tax, Additional Medicare, Safe Harbor, unknown prior year, withholding, business loss, malformed inputs, mid-year schedule, weekend shift.
- DOM stub (`dom-smoke.js`): 25/25 checks pass: default totals $4,534.68 and $2,750.00, 4 schedule rows, set-aside 20.2%, high-AGI 110% ($3,025.00) and the $75k MFS label, first-year 90% card, month cadence $1,511.56, invalid gross shows the error and disables Copy/Download, copy status, download status, Escape reset.
- Not run: the repo gate, Playwright and a real browser; all rubric scores stay UNVERIFIED.

## Notes
- [IMPROVE] Gate/QA should confirm contrast, 320/768/1280 layout, and the real clipboard and download behavior in a browser.
- [DECISION] Defaults match the live tool (90,000 gross, 12,000 expenses, single, 11,000 prior tax) so the worked numbers match the live examples.
- [ASSUME] Legal holidays are not modeled; only weekend due dates shift to Monday (same as the live tool).
