# Net Worth Tracker (`net-worth-tracker`) — Step 1 Build Report

## Freebuff (Step 1 BUILDER / SELF_SMOKE) — 2027-01-01

- File: `src/net-worth-tracker.html` — 1,871 lines, 89,193 bytes raw, 23,444 bytes gzip.
- Zones: Zone 1 receipt Y · Zone 2 CSS + Markup Y · Zone 3 Pure Logic Y · Zone 4 DOM Controller Y (all markers present).
- Functions: 61 named functions, all with JSDoc headers. `[SEC:]` anchors: 61, all unique.
- CSP: exact P0 line (`connect-src 'none'`); no network calls, no storage, no worker/wasm, no libraries.
- Spec: `C:/WEBSITES/_team/specs/build/net-worth-tracker.md`.

## Tag table

| Line | Tag | Note |
|---|---|---|
| 362 | [LIMIT] | MAX_ITEMS = 200 per monthly snapshot |
| 364 | [LIMIT] | MAX_ABS_CENTS = 1e15 cents ($10 trillion) |
| 366 | [LIMIT] | LABEL_MAX = 60 characters |
| 368 | [ASSUME] | Spec limits in the constants block are the source of truth |
| 369 | [DECISION] | Memory-only session storage (v2 rule); no browser storage |
| 454 | [SECURITY] | Money parser: regexes only, returns null, never throws |
| 703 | [PERF] | Summary loop is linear, at most 200 rows |
| 819 | [SECURITY] | Imported item field whitelist |
| 843 | [SECURITY] | JSON.parse on untrusted text in try/catch |
| 869 | [LIMIT] | Import stops at 200 valid items per month |
| 1249 | [SECURITY] | Draft labels rendered with textContent only |
| 1531 | [DECISION] | Native confirm guards History deletes |
| 1551 | [SECURITY] | Blob download only, no network call |

## Built vs spec

- Pure functions exported in Zone 3: `parseMoneyToCents`, `formatCents`, `centsToDecimalString`, `isValidMonth`, `addMonths`, `currentMonth`, `nextMonth`, `categoryIdsForKind`, `categoryLabel`, `validateItem`, `validateSnapshot`, `summarizeSnapshot`, `historyRows`, `snapshotToCSV`, `serializeBackup`, `sanitizeImportedItem`, `parseBackup`.
- Tabs: Dashboard, Edit month, History, Backup. Dashboard: 4 cards, asset donut (CSS conic-gradient) with legend + table, liability table, own-SVG history bars with month/value title tooltips, Print summary. Edit month: month picker, item form with dependent categories, Add item, draft list with Remove, running totals, Save month, Copy last month, Clear draft, Delete month. History: ascending table with Open/Delete and Export history CSV. Backup: Export JSON, import file or paste. Print root: print-only summary with "Not financial advice." and the shared disclaimer; no HelperCove name, URL, logo or watermark.
- Validation messages match the spec text exactly. Backup shape and import rules match the spec (`app`, `version`, `exportedAt`, `snapshots`).
- Constants: `MAX_ITEMS = 200`, `MAX_ABS_CENTS = 1e15`, `APP_ID = "helpercove-net-worth-tracker"`, `LABEL_MAX = 60`.

## Self-check (ran)

- Node test on a temp copy of Zone 3 (outside the repo): 46/46 pass, covering spec test cases 1–10 plus addMonths, month rollover, import drop/cap/duplicate rules and backup round trip.
- `scripts/test_T42_accessibility.py`: passes for this page (heading order, labels, landmarks).
- Static checks: 0 duplicate anchors, 0 duplicate element ids, 0 missing JS element ids, no `innerHTML`/`eval`/`new Function`/`document.write`, 1 CSP meta, body `tool hue-money`, 2 closed `<details>`.
- Not run here: browser/Playwright pass and Big 5 inputs (router gate runs these).

## [DECISION] / [IMPROVE] notes

- [DECISION] Draft items are cloned into saved snapshots with fresh ids so drafts and saved months never share objects.
- [DECISION] Month picker is `<input type="month">`; invalid or empty month is still rejected by `validateSnapshot` (`Choose a valid month.`).
- [DECISION] History delete uses `window.confirm`; Edit month delete has no confirm because it only removes saved data for the month on screen.
- [DECISION] Dashboard shows the latest saved month (no extra month picker); History shows all months.
- [DECISION] Donut uses CSS `conic-gradient` (spec build note allows CSS or own SVG); bars use own SVG with `createElementNS`.
- [IMPROVE] If the owner wants a per-month dashboard picker, add one select next to the cards in a later pass.
- No `[TODO-REVIEW]` left open.
