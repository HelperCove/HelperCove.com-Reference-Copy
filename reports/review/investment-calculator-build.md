# Build report: investment-calculator (batch-09, Step 1 BUILDER / SELF_SMOKE, Freebuff)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/investment-calculator.html`, 1,172 lines, 59,816 B raw / 16,752 B gzip. P0 CSP exact (`connect-src 'none'`); Design B "Signs"; body class `tool hue-money`; 320/768/1280 px; light and dark themes.
Zones: 4/4 (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 logic engine, Zone 4 DOM controller). Named functions: 33, each with a JSDoc header (37 JSDoc blocks including the theme and file-only helpers). `[SEC:]` anchors: 24, all unique. One `MSG` object for messages; `LIMITS`, `DEFAULTS`, `MONTHS_PER_YEAR`, `EPSILON`, `MAX_MONEY_DECIMALS`, `COPY_STATUS_MS`, `DOWNLOAD_FILENAME` are named constants. textContent only; no innerHTML/eval/storage/network.

## Tag table (line numbers in src/investment-calculator.html)
| Line | Tag | Note |
| ---: | :--- | :--- |
| 311 | `[LIMIT]` | 1 to 60 whole years -> at most 720 monthly steps and 60 table rows; money caps in `LIMITS` |
| 383 | `[SECURITY]` | User text parsed with strict decimal regex + `Number()` + `isFinite`; never eval |
| 538 | `[ASSUME]` | Annual return and inflation stay constant; fees and taxes ignored |
| 804 | `[SECURITY]` | Output painted with `textContent` only; typed text never becomes HTML |
| 951 | `[DECISION]` | Summary is a plain `.txt` file with a fixed name (live tool had Copy Results only) |
| — | `[TODO-REVIEW]` | none |

## Anchor table (line: name)
294 constants · 312 messages · 384 parse-number · 438 validate · 516 compute-goal · 539 compute-growth · 620 format · 648 summary · 678 state · 683 dom-refs · 724 render-errors · 756 status · 805 render · 833 render-table · 857 compute · 894 copy · 952 export-download · 990 reset · 1009 events-input · 1044 events-buttons · 1067 events-keyboard · 1089 theme · 1138 web-only · 1151 init.

## Features vs live (v1-site\InvestmentSavingsGrowthCalculator)
- Kept: all 7 inputs (starting amount, monthly contribution, annual return, inflation, time period 1-60 years, contribution timing, optional goal in future dollars) with the live labels, ids, placeholders, hints, defaults (0, 0, blank rate, 0, 10 years, end of month, no goal) and limits/messages; live validation order and exact error texts; future value (nominal), value in today's dollars, total contributions, investment growth; goal status (on track / shortfall / already covered) and required monthly; year-by-year table (year, contributions to date, growth to date, ending balance); Copy Results with fallback; Reset; live update on input.
- Added (v2 shell): P0 CSP meta, Design B header/band/workspace/panel/keep/prose/footer, theme toggle, Escape reset, Download summary (.txt) button with fixed name `helpercove-investment-calculator.txt`, 4 closed FAQ panels, audit ledger link, 2 closed footer details.
- Dropped: ads and AdSense script, GA/analytics, shared site header/footer, breadcrumb, JSON-LD (WebApplication + FAQPage), canonical/OG meta, related-tools links, external `/assets/site.css` and scripts.
- `[DECISION]` Inputs stay `type="text"` with `inputmode="decimal"` / `"numeric"` as in the live tool: commas are accepted, a strict decimal regex plus `Number()`/`isFinite` rejects exponent text, huge strings and letters. `[DECISION]` Invalid input shows the neutral idle hint in the result panel and the reason under each field (live behaviour). `[DECISION]` `[SEC:busy-ui]` / `[SEC:render-queue]` are not used: the tool has no async work, file reads or timers beyond the 4 s status clear.

## Self-check (temp copy under v1-site\hc-scratch\sbx-investment, outside the repo)
- `node --check` on the inline script: OK. Static: exact P0 CSP, `PENDING_STAMP` once, 4 zones, 24 unique anchors, unique ids, every `label for` and `aria-describedby` target exists, banned API text absent, `getElementById` ids all exist.
- Engine parity with live `assets/calc.js` (same function set): 0 differences on defaults, 13 worked cases (end/begin timing, zero return, zero starting, goal shortfall/on-track/covered, max limits, commas, 1 year, blank optional fields, 0.01% rate) and 150 random valid cases; 22 error cases match the live messages; 2,313 checks in a stub-DOM run passed (live update, goal block, table rows, copy text = live `buildSummaryText`, download blob and file name, Reset, Escape, theme toggle, other keys ignored).
- Headless Chromium (Playwright) from `file://`: 52/52 passed: defaults, goal, timing switch, error states and recovery, table rows, copy status line, download `helpercove-investment-calculator.txt` content, Reset, Escape, theme, 0 console errors, 0 outside requests (only the file itself), no sideways scroll at 320/768/1280 px with extreme inputs (max limits).
- Not run here: the repo gate (Playwright specs, build_and_stamp) — the router runs it; real clipboard write on `file://` (the status line path was exercised in Chromium; the textarea fallback was exercised in the stub DOM).
- `[IMPROVE]` None open. `[TODO-REVIEW]` none.
