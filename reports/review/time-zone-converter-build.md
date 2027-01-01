# Time Zone Converter — Step 1 Build Report (batch-37)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2027-01-01.
File: `src/time-zone-converter.html` — 1,743 lines, 96,794 B raw, 25,728 B gzip.
Zones: Zone 1 metadata, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller — all 4 present.
Functions: 69 (named functions and IIFEs). `[SEC:]` anchors: 27 (unique). JSDoc blocks: 70.
CSP: exact P0 line (`connect-src 'none'`). No network, no storage, no URL state, no innerHTML.

## Risk and decision tags

| Line | Tag | Note |
|---:|---|---|
| 327 | [DECISION] | All user-facing JS text lives in MSG; slots filled by fillMsg |
| 350 | [LIMIT] | Named limits (8 cities, 8 results, 24 hours, date 1970–2100) |
| 377 | [DECISION] | Fallback IANA zone list and names missing from older supportedValuesOf lists |
| 382 | [DECISION] | Bundled city list (89 entries) from the spec |
| 472 | [DECISION] | Default added cities and US/Europe/Asia presets |
| 616 | [DECISION] | Abbreviation locale map (en-GB / en-AU / en-IN / en-US) |
| 642 | [SECURITY] | Input values checked against strict patterns before use |
| 702 | [ASSUME] | Browser `Intl` time zone database is current |
| 972 | [DECISION] | Best window end = hour after the last good column |
| 1076 | [DECISION] | In-memory state only; no storage, no URL query state |
| 1098 | [SECURITY] | All DOM writes use textContent or created nodes |

No `[TODO-REVIEW]` left.

## What was built (vs spec)

- Inputs: date (default 2026-06-15, 1970–2100), time (10:00), source zone (browser zone, fallback UTC), "Use my time zone", 24/12-hour clock, duration 30/60/90, city search (up to 8 results), up/down/remove, US/Europe/Asia presets, Copy summary, Reset to now. No URL state.
- Outputs: converted table (Place, Local time, Date, Offset, Hours vs source; source first), DST notice (`role="status"`), 24-column planner with green/amber/night cells, weekend stripes, good-overlap outline, full titles, click-to-set-time, best windows line, copy summary, Intl fine print.
- Pure functions: `getZones`, `isValidZone`, `partsInZone`, `getOffsetMinutes`, `resolveWallTime`, `offsetLabel`, `formatTime`, `periodFor`, `isWeekend`, `slotIsGood`, `buildPlanner`, `bestWindows`, `searchCities`, `validDateString`, `validTimeString` (DOM-free in Zone 3).
- Validation: bad date/time fall back to defaults with a short message; unknown zone refused; source zone never repeated; ninth city refused; duplicate zone refused.

## Self-check

- Node (temp copy of Zone 3 only, run outside the repo): test cases 1–11 run.
- Playwright (Chromium, `file://` page): 0 page errors, 0 console errors, 0 non-file requests; 320 px viewport has no sideways page scroll; 0 buttons or links under 24 px high; T42 script passes (195 pages, 0 failing).

Observed values (browser tz data via `Intl`; Chromium):
1. 2026-06-15 10:00 New York: NY 10:00 EDT UTC-4; London 15:00 BST UTC+1 (+5); Berlin 16:00 CEST UTC+2 (+6); Tokyo 23:00 GMT+9 UTC+9 (+13).
2. Sydney: Tue 16 Jun 2026 00:00 AEST UTC+10 (+14).
3. 2026-01-15: London 15:00 GMT UTC+0; Berlin 16:00 CET UTC+1.
4. Kolkata UTC+5:30; Kathmandu UTC+5:45.
5. NY 2026-03-08 02:30: gap; resolved 03:30 EDT (UTC-4), gap 60 min.
6. NY 2026-11-01 01:30: overlap; 01:30 EDT = 05:30 UTC and 01:30 EST = 06:30 UTC; earlier used.
7. Berlin 2026-03-29 02:30: gap → 03:30 CEST (UTC+2); 2026-10-25 02:30: overlap → 00:30 UTC and 01:30 UTC; earlier used.
8. Planner NY + London, 60 min: good columns 9, 10, 11; best window `09:00 – 12:00` (rule-derived, not hard-coded).
9. NY + London + Tokyo: no good columns; weekend date 2026-06-14: weekend cells marked, 0 good columns.
10. `1969-12-31` rejected; `2100-12-31` accepted; `2026-02-30` rejected; `24:00` rejected; `Mars/Base` rejected; 9th city refused.
11. 12-hour: `10:00 AM`, `3:00 PM`, `11:00 PM`.

## Notes

- [DECISION] Abbreviation is the browser `Intl` short zone name with a small locale map. Tokyo shows `GMT+9` in Chromium (no JST short name); offset column still shows `UTC+9`.
- [ASSUME] `Intl.supportedValuesOf("timeZone")` omits some names (UTC, Asia/Kolkata, Asia/Kathmandu, Europe/Kyiv); `getZones` merges `FALLBACK_ZONES` so the spec test names are accepted.
- [IMPROVE] None needed for Step 1.
