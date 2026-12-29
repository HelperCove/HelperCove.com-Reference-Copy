# Build report: due-date-calculator (batch-08, Step 1 BUILDER / SELF_SMOKE)
Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/due-date-calculator.html`, 1,014 lines, 50,854 B raw / 15,256 B gzip (gzip -9). Live: `/file-and-text/due-date-calculator/` (rank 77). CSP: P0 exact. Model: none.

## Shape
- Zones: Zone 1 receipt (header comment) Y; Zone 2 CSS + markup Y; Zone 3 pure logic Y; Zone 4 DOM controller Y.
- Functions: 30 named functions, each with a JSDoc header (5 lines or fewer).
- Anchors: 17 unique `[SEC:]` anchors: constants 289, messages 308, parse-date 349, parse-cycle 476, compute 494, compute-format 570, export-text 598, dom-refs 624, state 661, events-method 669, render 698, events-input 784, copy 847, export-download 901, theme 927, web-only 975, events-init 988.
- Shell: Design B "Signs", `body class="tool hue-text"`, skip link, theme button, `.keep` (Download this tool + Inspect Annotated Source), prose (how to use, how the estimate is made + 2-row formula table, limits, FAQ in 3 closed `<details>`), footer with ledger link + 2 closed `<details>`, `[data-web-only]` hidden on `file://`.

## Tag table (line numbers)
| Line | Tag | Text |
| :-: | :--- | :--- |
| 290 | [LIMIT] | Calendar limits and the 42-week warning, days (ACOG 700) |
| 296 | [LIMIT] | MIN_CYCLE = 21 days |
| 297 | [LIMIT] | MAX_CYCLE = 45 days |
| 299 | [LIMIT] | MIN_YEAR = 1900 |
| 300 | [LIMIT] | MAX_YEAR = 2200 |
| 301 | [LIMIT] | MAX_TEXT_INPUT = 16 chars |
| 302 | [DECISION] | TEXT_NAME fixed download file name |
| 303 | [ASSUME] | Conception estimate = LMP + (cycle - 14); 14-day luteal offset assumes a 28-day cycle |
| 304 | [DECISION] | Empty start date shows a hint, not an error (live page showed an error on load) |
| 350 | [SECURITY] | Date text parsed with a strict anchored regex after a length cap |
| 477 | [SECURITY] | Cycle text checked with a digits-only regex after a length cap |
| 753 | [SECURITY] | All output written with textContent; no HTML built from input |
| 848 | [SECURITY] | Temporary textarea for copy fallback, removed right after the command |
| 902 | [SECURITY] | Blob URL built from plain text only and revoked after the click |
- [TODO-REVIEW]: none left open.

## Features vs live copy
- Kept: LMP and conception methods; date input with the same 1900-2200 limits; cycle length 21-45 (hidden in conception mode); as-of date (defaults to today) + "Use today"; error box with the same messages; results (estimated due date + weekday + long date, gestational age, countdown + trimester, estimated conception date); cycle-adjust note; conception note; 42-week overdue warning; Copy results + Reset; same formulas, same worked numbers; Escape resets.
- Added: Download summary (`helpercove-due-date-calculator.txt`, plain text), copy fallback for `file://` (temporary textarea + execCommand), inline summary text shared by copy and download, prose FAQ kept as closed panels.
- Changed: an empty start date shows the idle hint instead of the red error the live page showed on load ([DECISION] line 304); singular grammar "1 week 2 days" (live printed "1 weeks 2 days"); the "Use today" button sits next to the as-of date.
- Dropped: ads and ad slots, tracking, shared site header/footer, JSON-LD/FAQ schema, related-links block, service worker and the tests folder (live CSS/JS merged into the one file).

## Numbers and sources
- ACOG Committee Opinion No. 700: EDD = LMP + 280 days + (cycle - 28); EDD = conception + 266 days; gestational age from conception adds 14 days; trimesters at 14w0d and 28w0d; overdue warning past 294 days (42 weeks). UTC calendar-day math (`Date.UTC`, `DAY_MS`) so DST never shifts a date. Same as live `assets/calc.js`.

## Self-check (ran on a copy in `v1-site\hc-scratch\sbx-due-date\`, outside the repo)
- Static: P0 CSP meta equal to the template; `PENDING_STAMP` once; 4 zone markers; no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/storage/network text; every `byId()` id exists in the markup; 17 unique anchors; JSDoc before all 30 functions.
- Engine (Node vm on Zone 3): all 14 live `tests/calc.test.js` cases pass with the same numbers (e.g. LMP 2026-12-01 cycle 28 -> 2027-09-07 Tuesday, 2 weeks 4 days, 262 days remaining, conception 2026-12-15; cycle 32 -> 2027-09-11 with "+4 days for a 32-day cycle"); plus edge cases: empty/null/huge/type-bad input, cycle 20/46/29.5/abc/100/-5/1e2, impossible dates 2026-02-30 and 2026-02-29 (vs leap 2028-02-29), future date, as-of before start, overdue boundary 294 (no) vs 295 (yes), due today, singular "0 weeks 1 day" / "1 week 2 days", negative cycle adjustment, leap-day add. 0 failed.
- DOM stub (Node, no browser): load shows the hint with no error and actions disabled; valid date renders all tiles/notes and enables actions; cycle 32 shows the adjust note; bad cycle/future/as-of-before errors hide the results; overdue warning; conception mode hides cycle + conception tile and shows the note; Copy writes the full summary and sets "Results copied."; Download builds the same text + newline as `.txt` and revokes the URL; Use today; Reset and Escape restore the form and focus the date field; theme toggle flips light/dark + aria label. 0 failed.
- Not run: repo gate / Playwright / real browser (the router runs the gate after this hand-off), real clipboard on `file://`. Rubric scores stay UNVERIFIED.

## Notes for review
- `.keep` and the nav are `[data-web-only]`; on a saved copy they hide and the brand/category links lose `href` (template behaviour).
- Suggested browser checks: default view, LMP 2026-12-01 (cycle 28 and 32), conception 2026-12-15, as-of 2027-10-20 overdue note, 320 px layout, dark theme, Copy and Download on `file://`.
