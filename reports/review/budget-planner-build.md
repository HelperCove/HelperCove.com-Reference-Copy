# budget-planner — build report (batch-14, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/budget-planner.html` — 2,476 lines, 136,259 B raw / 35,847 B gzip (budget <= 10 MB / <= 3 MB).
- Source: live copy `v1-site\BudgetPlanner` (`index.html`, `assets\budget-engine.js`, `assets\app.js`) ported to one plain P0 file. Tool name: Budget Planner & Expense Tracker (plan: Budget Planner).
- Zones (4 marker pairs, exact): Zone 1 receipt L1-21; Zone 2 CSS L28-174; Zone 2 markup L178-430; Zone 3 pure logic L433-1244; Zone 4 DOM controller L1245-2473.
- Shape: `body class="tool hue-money"`; Design B shell; tabs Dashboard / Budget plan / Transactions / CSV import / Year & goals (live ids kept); `.keep` (Download + Inspect Annotated Source) hidden on `file://`; footer ledger link + 2 closed `<details>`; print stylesheet + `#printView`.
- Counts: 37 unique `[SEC:]` anchors (11 in Zone 3, 26 in Zone 4); 68 named functions, each with a 5-line JSDoc header; one `MSG` object (all user text); named constants for every limit.

## Tag table
| Line | Tag | Note |
| :-: | :--- | :--- |
| 471 | [DECISION] | chart colours use the Design B hue tokens (no purple; light/dark come from CSS) |
| 1353 | [SECURITY] | Blob URL + synthetic click download; fixed file names |
| 1376 | [SECURITY] | clipboard API with hidden-textarea fallback for file:// |
| 2337 | [SECURITY] | backup read with `file.text()`, size cap, cleaned by `parseBackup` |
| 2377 | [DECISION] | Escape blurs the field and clears the status line; never deletes data |

No `[TODO-REVIEW]`; no `[LIMIT]`/`[ASSUME]`/`[PERF]` tag lines — every cap is a named constant in `[SEC:constants]` L434-467 (MAX_CSV_BYTES 8 MB, IMPORT_CAP 50,000, WARN_TRANSACTIONS 10,000, MAX_BACKUP_BYTES 20 MB, MAX_BACKUP_ROWS 100,000, MAX_MONEY_CENTS, field lengths).

## Anchors (start lines)
Zone 3: constants 434, messages 474, parse-money 579, dates 639, csv-parse 741, rules 803, import-map 825, csv-export 925, budget-math 957, goals 1148, backup 1183.
Zone 4: state 1246, dom-helpers 1260, download 1352, copy 1375, render-dashboard 1405, render-donut 1435, render-trend 1482, render-budget 1515, render-transactions 1571, render-rules 1664, render-year 1686, render-all 1768, tabs 1783, import-ui 1802, events-toolbar 1986, events-tabs 2019, events-budget 2042, events-transactions 2154, events-import 2210, events-rules 2259, events-year 2291, events-backup 2336, events-keys 2376, theme 2392, web-only 2428, init 2441.

## Features kept from live
- Month picker and Copy previous month; budget plan with planned income and grouped expense categories, starter categories template, in-place edits and remove.
- Dashboard: 4 summary cards (income actual/planned, planned spending/left, actual spending/count, leftover + savings rate), over-budget notice, spending-by-category donut, last-6-months trend bars, empty note.
- Transactions: add (expense/income), delete, search, category and type filters, month note, Export CSV.
- CSV import: file (<= 8 MB) or pasted rows; comma/semicolon/tab detect; auto-guessed column mapping (date, description, amount or debit+credit, optional category), date order YMD/MDY/DMY, default category, first-row-header toggle; preview first 25 rows; rejected rows with reasons (first 50); Import + Undo last import; auto-categorize rules (longest keyword wins); 50,000-row cap.
- Year & goals: 12-month table + total, savings goals with validation and progress bars, Print / Save as PDF (print view), JSON backup export/import (app id + version check).

## Changed or dropped vs live
- [DECISION] No storage: localStorage and IndexedDB persistence dropped (P0 rule). The planner is memory-only, the page says so, and Export/Import JSON backup keeps data. Reload clears it.
- Added: Export JSON backup is the save path; Copy summary (year text, clipboard + fallback); Escape blurs the field and clears the status line; fixed download names `helpercove-budget-planner-transactions-YYYY-MM.csv` and `helpercove-budget-planner-backup-YYYYMMDD.json`; import rows cut to field lengths; backup row cap 100,000; export CSV formula-injection guard kept from live.
- Split renderers (donut, trend) for the 60-line block rule; charts use CSS var colours instead of hard-coded purple/teal hex.
- Dropped: ads, tracking, service worker/offline manifest, shared site header/footer/settings panel, JSON-LD/breadcrumb/related links.

## Self-check (temp copy in `hc-scratch/sbx-budget-planner`, outside repo)
- Static: CSP meta equals P0 exactly; no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`; no storage, fetch, XHR, beacon, worker; `node --check` pass; 0 external resources.
- Engine parity vs live `assets/budget-engine.js` (Node, temp script `parity.js`): 96 checks (money parsing/format, dates, CSV parse/detect, header guess, auto-categorize, import signed + debit/credit + rejected rows, CSV export incl. formula guard, summary/donut data, trend, year, template, copy month, goals, backup roundtrip + errors, month math) — 0 real differences (the one diff shown is a random generated id).
- Browser smoke (headless Chromium, `file://`, network off; `check.js` in the scratch folder): **113/113 checks passed** — 0 requests, 0 console/page errors, 0 CSP violations, 0 resource entries, 0 storage writes.
  Covers: ready flag, defaults (current month, month label, empty note), 4 cards, 2 closed footer details, web-only hidden on file://, hue-money; all 5 tabs; starter categories (27), planned income/category edits, duplicate/negative/huge rejections; transactions add/delete validation, XSS payload stays text, totals + savings rate, donut + trend SVG, over-budget notice on and off, inline bad amount, rename updates 2 transactions; CSV sample (7 ready / 1 rejected with reason), rule applied in preview, import 7 into January 2026, search/filter/no-match, undo removes 7, debit-credit mapping (2 ready / 1 both-sides rejected), import into February, empty CSV message, same-month copy refused, copy previous month; year table 13 rows, goal validation + 25% bar, copy summary; backup export name/content (5 txs, 2 budgets, 1 goal, 1 rule), bad JSON + wrong app messages, restore in a fresh page; CSV export name/header/formula guard; Escape keeps text and clears status; theme toggle + label; no sideways scroll all 5 tabs at 320/768/1280 light + dark; contrast >= 4.5 (band, body, note, active tab).
- Not run: repo gate (`build_and_stamp` / Playwright specs — the router runs it), real OS clipboard, real print dialog, real screen reader, real file picker.
