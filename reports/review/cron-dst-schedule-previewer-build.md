# cron-dst-schedule-previewer — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-30)

- File: `src/cron-dst-schedule-previewer.html` — 70,358 B raw / 20,974 B gzip, 1,330 lines.
- Zones: 1 receipt, 2 CSS + markup, 3 pure logic, 4 DOM controller — all present.
- Functions: 42 named and inner. `[SEC:]` anchors: 17.
- CSP: exact P0 meta from `template-master.html` (`connect-src 'none'`). Body class `tool hue-text`. Design B "Signs" shell: band, workspace card, keep box, prose, footer with 2 closed details.
- Spec: `C:/WEBSITES/_team/specs/build/cron-dst-schedule-previewer.md` (source of truth).

## Tag table

| Tag | Lines |
|---|---|
| `[SECURITY]` | 446 (`parseField`, user text to regex), 1033 (`renderRuns`, output via textContent), 1144 (`copyText`, clipboard fallback) |
| `[LIMIT]` | 337 (9 zones only), 341 (runs 1–50), 342 (400-day search), 343 (120-char expression), 344 (start years 2000–2099), 875 (120 ms typing debounce) |
| `[DECISION]` | 695 (spec test row 1 conflict, see below), 973 (weekday ranges; Sunday listed last) |
| `[ASSUME]` | 699 (listed zones change offset on whole hours) |
| `[PERF]` | 692 (scan cap: at most 576,000 minute steps) |
| `[TODO-REVIEW]` | none |

## Built vs the spec

- Visual builder with 6 schedule types (minute, hour at minute, day at time, week on days, month on day, custom) plus the 7 macros. Builder output: `* * * * *`, `M * * * *`, `M H * * *`, `M H * * 1-5`, `M H D * *`.
- 9-zone whitelist select, UTC default; start date + time default = now rounded up to the next whole minute in the zone; runs 1–50, default 10.
- Parser: `*`, lists, ranges, steps (`*/15`, `1-10/2`, `5/10`), month names JAN–DEC, weekday names SUN–SAT, 0 and 7 = Sunday; Vixie OR day rule; all validation messages from the spec.
- Preview: minute-by-minute UTC scan of `Intl` time-zone data (hourCycle h23), capped at 400 days; table columns # / local / UTC / offset (`UTC+0`, `UTC−5` with U+2212) / note; "Repeated hour — runs twice" and "Offset changed (…)"; DST notes box lists each transition and any skipped/repeated scheduled slot.
- Plain-English description uses the exact spec strings; Copy expression, Copy summary (with clipboard fallback), Reset, Escape reset; 24-hour times everywhere; "No run found within 400 days." when nothing matches.
- No libraries, no network, no storage, no audio, no external fonts. Scroll containers only for the table at 320 px (page itself does not scroll sideways).

## Test cases run (Node on extracted Zone 3)

| Row | Result |
|---|---|
| 2 (`30 1 * * *`, Europe/London, fall) | PASS: 24 Oct 01:30 UTC+1 (UTC 00:30); 25 Oct 01:30 UTC+1 (UTC 00:30); 25 Oct 01:30 UTC+0 (UTC 01:30) with "Repeated hour — runs twice"; 26 Oct 01:30 UTC+0. Note: "Sun 25 Oct 2026 — clocks go back 02:00 → 01:00 (UTC+1 → UTC+0); 01:30 occurs twice." |
| 3 (`0 9 * * 1-5`, America/New_York) | PASS: Fri 6 Mar 09:00 UTC−5 (UTC 14:00); Mon 9 Mar 09:00 UTC−4 (UTC 13:00) with "Offset changed (UTC−5 → UTC−4)"; Tue 10 Mar. Note: forward 8 Mar, 02:00 → 03:00 |
| 4–9 (descriptions and run lists) | PASS: "Every 15 minutes, every day"; "At 00:00, on day 1 of the month"; "At 12:00, Monday"; `@daily` expands to `0 0 * * *`; OR rule for `0 0 13 * 5`; "At 08:30, Monday to Friday"; "At 09:00, Monday, Wednesday and Friday"; "At 00:00, on day 1 of the month in January" |
| 10 (validation) | PASS: exactly the 7 spec error messages |
| 1 (`30 2 * * *`, Europe/London, spring) | **CONFLICT IN SPEC** — see note |

- **Spec test row 1 note (for the lead):** the spec says clocks jump 01:00 → 02:00 on Sun 29 Mar 2026 and then expects 02:30 to be skipped. A jump from 01:00 to 02:00 skips 01:00–01:59 only; 02:30 BST exists and runs at UTC 01:30. The page follows the spec's own jump fact and its per-UTC-minute rule: `30 2 * * *` runs on 29 Mar at 02:30 UTC+1 (UTC 01:30) with "Offset changed (UTC+0 → UTC+1)". The "does not exist… no run that day" note is produced when a scheduled time falls inside the skipped hour; checked with `30 1 * * *`: "Sun 29 Mar 2026 01:30 does not exist in Europe/London (clocks jump 01:00 → 02:00); no run that day." Same rule checked for America/New_York 8 Mar 2026. Lead: please confirm the rule or correct the spec row.

## Self-check done

- Node on the extracted Zone 3: test rows 2–10 plus offset checks (New York, Sydney, Tokyo), `zonedToUtc` for normal, gap and repeated times, no-run case (`0 0 31 2 *`), summary text.
- Playwright headless on the `file://` page: default state (expression `0 9 * * *`, 10 rows, status "Done…"), London spring/fall, New York, all 7 errors + week-with-no-day error, `@daily`, builder types (minute/hour/week/month/day), copy buttons, Reset, Escape, theme toggle; 0 requests, 0 console or page errors, 0 px sideways scroll at 320, 768 and 1280 px.
- Static: exact P0 CSP; no innerHTML, eval, document.write, storage, cookie, fetch, XHR, WebSocket, beacon or external assets; the only `https://` links are the GitHub source and ledger links in the keep box and footer.

## [DECISION] / [IMPROVE] notes

- `[DECISION]` 695: follow the jump fact (02:30 exists on 29 Mar) and flag the spec row 1 wording for the lead.
- `[DECISION]` 973: weekday builder makes ranges (Mon–Fri = `1-5`, matches the spec example) and lists Sunday as `0` last; all 7 days ticked gives `*`.
- `[DECISION]`: a start time inside a spring gap moves forward to the first valid instant after the jump; a repeated start time uses the earlier instant. Default start uses the exact rounded "now" instant even during a repeated hour.
- `[DECISION]`: an unknown `@macro` and an empty expression use the spec's 5-field message; expressions over 120 characters get "Expression is too long (120 characters max)".
- `[IMPROVE]`: the offset refresh is checked at local :00 and :30 (whole-hour zones); add explicit transition instants if a half-hour DST zone is ever added to the whitelist.
