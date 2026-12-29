# Build report: rent-vs-buy-calculator (batch-06, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/rent-vs-buy-calculator.html`, 1771 lines.
Self-check method: temp copy outside the repo; Node `--check` on the inline script and a Node harness on Zone 3.
The static default view (verdict, stats, table rows) equals the JS default result.

## Size and shape
- Size raw/gzip: 91,291 bytes / 24,288 bytes gzip (python `gzip` on the file; no browser run).
- Zones: 1, 2 (CSS + markup), 3, 4 present. CSP: exact P0 meta line (`connect-src 'none'`).
- Functions: 39 named functions; every one has a JSDoc header (What, `@param`, `@returns`, EDGE, WHY), inner helpers too.
- `[SEC:]` anchors: 23, all unique (constants, fields, messages, parse-input, format, validate, compute, verdict, explain, summary, state, render-chart, events-input, render-stats, render-table, render-explanation, render-verdict, copy, export-download, events-actions, theme, web-only, events-init).
- All JS-written text lives in one `MSG` object; static labels and prose live in the HTML.

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 434 | 20-char text fields, FIELDS ranges (rent $500-$15,000, price $50,000-$3,000,000, rates 0-50%), 360-month horizon |
| [DECISION] | 436 | live share-link query state dropped; Copy results + Download .txt replace it |
| [ASSUME] | 438 | PMI stops at 80% LTV; tax shield = interest x rate; deposit refundable at exit; no tax on gains |
| [SECURITY] | 560 | parseNumber: strict regex + Number() on user text; no code evaluation |
| [SECURITY] | 1540 | onCopy: clipboard write with a selectable textarea fallback |
| [SECURITY] | 1587 | onDownload: Blob text file, fixed file name, URL revoked after the click |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: all 18 inputs and defaults (rent, rent growth, renter's insurance, deposit months, home price, down %, mortgage rate, 30/15-year term, property tax, home insurance, HOA, maintenance, buying/selling closing costs, appreciation, investment return, itemize + marginal tax rate); live recalc; verdict + 10-year advantage; four stat boxes; two-view SVG line chart (net worth / unrecoverable costs) with the break-even line; year table (1, 3, 5, 7, 10, 15, 20, 30); plain-English explanation; down-payment and PMI hints; reset; inline field errors with the live ranges.
- Added: Copy results (text summary), Download .txt (`helpercove-rent-vs-buy-calculator.txt`), Escape closes the copy fallback, static default view matches the default result, Design B tokens and theme toggle.
- Dropped: share link and URL query state (v2 stores no page state), ads/tracking/shared header/footer, JSON-LD and FAQ block.
- Math: same 360-month loop as the live `assets/calc.js` (0.5%/yr PMI over 80% LTV, refundable deposit, year-30 break-even rule). Checked against the live engine: default verdict, advantage, month-1 costs, upfront cash, ratio and the year 1-30 table rows match.

## Self-check done (temp copy outside the repo)
- `node --check` on the inline script: pass.
- Node harness on Zone 3: all assertions pass (default result, every field empty/text/out-of-range error, parseNumber edges, optional tax rate when itemize is off, 100% down, high-rent case "Buying beats renting after 2 months.", extreme inputs finite, formatting, summary text).
- Forbidden-token scan: no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XMLHttpRequest. Only URLs: ledger link, source link and the SVG namespace.
- Not run: a real browser and the gate (Playwright); the gate covers that after the router starts it.

## Notes
- [IMPROVE] QA should try a real browser at 320/768/1280 px: chart tab switch, chart redraw on resize, copy fallback and download.
- [DECISION] The brief lead near month 229 shows in the explanation, not in the verdict; the lasting break-even rule is unchanged from live.
- [DECISION] Tax rate stays disabled and ignored while itemize is off, as in the live tool.
