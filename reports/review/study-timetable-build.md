# study-timetable — build report (batch-40, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/study-timetable.html` — 1 file, 2,332 lines, 653,507 B raw / 241,254 B gzip. Built dist: stamped by the gate (`scripts/build_and_stamp.py`).
- **Zones:** Y — Zone 1 receipt (L1-23), Zone 2 CSS + markup, Zone 3 pure logic engine, Zone 4 DOM controller. Exact zone marker lines present.
- **Functions:** 85 named functions and arrow helpers; every function has a JSDoc header.
- **`[SEC:]` anchors:** 26, all unique.
- **CSP:** P0 exact meta: `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'`. No models meta, no external assets, no storage, no network.
- **Shell:** Design B "Signs" from `src/template-master.html` (header, band with category link to `study-tools.html`, workspace cards, `.keep`, prose, footer with ledger link, site links and 2 closed `<details>`), `body class="tool hue-text"`, light and dark themes.
- **Vendored block:** `pdf-lib` 1.17.1 (MIT, `C:/WEBSITES/RevisionTimetable/assets/vendor/pdf-lib.min.js`) inlined unmodified in `<script data-vendor="pdf-lib">`; licence text in `<script type="text/plain" id="license-notices">`. Own code is GNU AGPL-3.0. No other library.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 612, 862, 930, 1119, 1311, 1635, 2091, 2128, 2168 |
| `[LIMIT]` | 438 |
| `[DECISION]` | 447, 464, 817, 1060, 1420 |
| `[ASSUME]` | 1050 |
| `[PERF]` | 1058 |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

constants 437 · palette 446 · messages 463 · colour-helpers 556 · date-helpers 611 · time-helpers 774 · state 816 · subject-validation 861 · settings-validation 929 · scheduler 979 · session-edit 1118 · grouping 1228 · json-backup 1310 · report-layout 1419 · pdf-build 1634 · controller-init 1703 · controller-state 1732 · settings-form 1737 · subject-form 1813 · manual-session 1882 · results-render 1904 · actions 2058 · export-files 2090 · events 2238 · theme 2281 · web-only 2316

## Built vs the spec

- **Built:** start date, 7 free-hour inputs, blocked days (up to 120), session/break minutes, first session time, buffer days, weekly rest day; subjects (up to 20) with exam date, difficulty 1-5, optional confidence and 6-colour palette; greedy scheduler exactly per spec (horizonDays = start to last exam, slot-by-slot, weight x urgency / session penalties, buffer guard); manual add/edit/delete with overlap and exam-date checks; Monday-start week view with free days, exam lines and week totals; "Why" summary, skipped list, warnings; weekly and full report layouts (US Letter 612 x 792 pt, 48 pt margins, disclaimer + Page X of Y, generic PDF metadata); print pages rendered from the same layout blocks; weekly/full PDF download via inlined pdf-lib; JSON save/load with strict kind check and sanitising; example plan.
- **Not built (per v2 rules):** browser storage/autosave (v2 memory only), accounts, calendar sync, AI, ads, network.
- **Field names follow the spec:** settings `blocked` and `dayStart`; subject `colour`; palette blue, green, amber, red, purple, teal; default example Math blue / History amber.

## Self-check

- `node --check` on the extracted app script: PASS. Static scan: no innerHTML/outerHTML/insertAdjacentHTML/document.write/eval/new Function/storage/network sinks; no `localStorage` or `sessionStorage` text.
- Node run of the pure engine: all 13 spec test cases PASS (including 45 sessions / Math 23 / History 22, first sessions Math 16:00, Math 17:00, History 16:00 next day; rest day, blocked day, buffer, skipped, zero hours, manual overlap/adjacent/limits, week groups, JSON round trip, file names, weekly and full layout text, PDF page size 612 x 792 and metadata title/creator/producer). Script: `C:/Users/kinde/AppData/Local/Temp/tt_test.js` (temp, outside repo).
- Real `file://` Chromium run (temp script): 0 external requests, 0 page errors, 0 console errors; example plan generates; blocked-day validation fires; add subject, add/edit/delete manual session work; overlap rejected; weekly and full PDF downloads produce `helpercove-revision-weekly-YYYYMMDD.pdf` and `helpercove-revision-timetable-YYYYMMDD.pdf`; print pages show disclaimer and `Page X of Y`; theme toggles; no sideways scroll at 320 px; 2 footer details closed.
- Not run: real print dialog and a visual check on other browsers; full gate runs after hand-off.

## [DECISION] / [ASSUME] notes

- `[ASSUME]` (L1050): `horizonDays` is the start-to-last-exam span for every subject, as in the reference scheduler that yields the spec test numbers (45 sessions, Math 23 / History 22).
- `[DECISION]` `todayCount` is reset for every slot, matching the reference scheduler used for the spec test numbers.
- `[DECISION]` Report text wraps by an approximate character width; the PDF builder shrinks any line still wider than the text column, so print and PDF share the same blocks.
- No `[TODO-REVIEW]` left open.
