Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/ovulation-calculator.html`, 1,016 lines, 51,814 B raw / 15,284 B gzip.
Zones: Zone 1 Y, Zone 2 CSS + Markup Y, Zone 3 pure engine Y, Zone 4 DOM controller Y. Functions: 32 (all with JSDoc). `[SEC:]` anchors: 19 (unique). CSP: exact P0 from `src/template-master.html`. Body class: `tool hue-text`. Model(s): none. `PENDING_STAMP`: 1.

## Tag table (line numbers in `src/ovulation-calculator.html`)

| Line | Tag | Note |
| :-: | :--- | :--- |
| 296 | `[LIMIT]` | every user-facing dynamic message lives in MSG |
| 327 | `[SECURITY]` | date field text parsed with strict ISO pattern + UTC round-trip check |
| 328 | `[LIMIT]` | year range 1900..2200; raw input over 12 chars rejected |
| 422 | `[SECURITY]` | cycle number text parsed with strict pattern; no eval, no loose cast |
| 423 | `[LIMIT]` | whole days 21..45 only; raw input over 12 chars rejected |
| 443 | `[LIMIT]` | cycle table fixed at 3 rows; addDays caps offsets at 100000 days |
| 444 | `[DECISION]` | UTC calendar-day math instead of local Date, so DST never shifts a date |
| 594 | `[SECURITY]` | result and table text set with textContent only |
| 804 | `[SECURITY]` | copy text comes from buildSummaryText output only; textarea removed after copy |
| 805 | `[DECISION]` | execCommand fallback kept for saved (file://) copies |
| 869 | `[SECURITY]` | Blob download uses fixed DOWNLOAD_NAME; object URL revoked after 1 s |
| 901 | `[DECISION]` | theme choice kept in memory only (no localStorage) |
| 958 | `[DECISION]` | saved copy hides site-only blocks and drops index.html hrefs |

`[ASSUME]`: none. `[TODO-REVIEW]`: none. Anchors: constants, format-dates, messages, parse-date, parse-cycle, compute, export-text, dom-refs, state, render, busy-ui, events-input, events-actions, events-keyboard, copy, export-download, theme, web-only, events-init.

## Features vs live copy (`v1-site\OvulationCalculator`)

- Kept: LMP date + cycle length (21-45, default 28) inputs; live inline validation (real date, not in the future, whole-number cycle = one message); next period / estimated ovulation / 6-day fertile window tiles; cycle summary line; next-3-cycles table; Copy results with status line and textarea fallback; Reset; UTC calendar-day math; same formula (LMP + cycle; ovulation = next period - 14; fertile = ovulation - 5 .. ovulation); same summary wording; sources and FAQ text.
- Added: Download summary (.txt) button with fixed name `helpercove-ovulation-calculator.txt` (replaces nothing; live had no download); Escape resets when focus is not in a field; theme toggle (memory only); Design B shell (band, workspace, keep block, prose, footer with ledger link + 2 closed details); `[data-web-only]` hide on `file://`; Intl.DateTimeFormat (en-US, UTC) for date text.
- Changed: live tabs/breadcrumb/site header/footer/ads/tracking/JSON-LD/service worker not ported; band category link is `index.html#text` with body hue `hue-text` as the build prompt names (live path is `/file-and-text/...`); copy status clears after 4 s; empty state hint stays visible until a valid date is entered; results and Reset buttons: Copy/Download disabled until a valid result exists, Reset always available.
- Dropped: ad slots, shared header settings button, related-links block, ACOG links kept in prose only.

## Self-check (temp copies under `hc-scratch/sbx-ovulation`, outside the repo)

- Static: exact P0 CSP, 1x `PENDING_STAMP`, 4 zones + markers, 19 unique anchors, every function has a JSDoc header, no innerHTML/outerHTML/document.write/eval/new Function/localStorage/fetch/Worker/wasm text.
- Engine: `node --check` OK; 15/15 Node tests pass (all 13 live `tests/calc.test.js` cases + bounds/today edge + hostile inputs + 300 random valid cases with 0 differences vs live `assets/calc.js` for dates, table, and summary text).
- Browser (headless Chromium, `file://`): 70/70 checks pass — defaults, valid result (Dec 1 2026 / 28 -> next period Tue Dec 29 2026, ovulation Tue Dec 15 2026, fertile Dec 10 - Dec 15 2026, 3 rows), cycle 30, cycle 20 error, decimal and future-date errors with stale results cleared, Reset, Escape rules, Copy status, Download file name and text, theme toggle + labels, file:// hides web-only blocks and drops hrefs, no sideways scroll at 320/768/1280 with cycle 45, roles/labels, 0 requests, 0 console errors.
- Minified/stamped copy made with the repo `build_and_stamp.py` functions (written to the scratch folder only): CSP kept, `node --check` OK, loads and renders with 0 errors and 0 outside requests. Not run: the repo gate (the router runs it after hand-off); a real clipboard write on `file://`; contrast measurement (colors are the shared template tokens).
