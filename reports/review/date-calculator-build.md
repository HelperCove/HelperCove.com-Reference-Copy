# Build report — date-calculator (batch-08, Step 1 BUILDER / SELF_SMOKE, Freebuff)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/date-calculator.html`, 1,173 lines, 62,029 B raw / 17,237 B gzip. Tool: Date Calculator (live `/work-and-business/date-difference-work-hours-calculator/`, rank 74). CSP: P0 exact. Model(s): none.
Zones: 4 present (Z1 receipt, Z2 CSS + markup, Z3 engine, Z4 DOM controller). `[SEC:]` anchors: 19 unique. Named function declarations: 34 (plus 4 nested handlers). `PENDING_STAMP` once. No innerHTML/outerHTML/document.write/eval/new Function/storage/network/worker.

## Tag table (line numbers in src/date-calculator.html)

| Line | Tag | Note |
| :-: | :--- | :--- |
| 281 | `[SEC:constants]` | named limits and constants |
| 282 | `[LIMIT]` | dates 1900-2100; break 0-1,440 whole minutes |
| 283 | `[DECISION]` | public holidays are not excluded from weekday counts |
| 293 | `[SEC:messages]` | one MSG object with every message and dynamic text |
| 386 | `[SEC:format]` | Intl formatters and text helpers |
| 387 | `[ASSUME]` | en-US short date and 12-hour labels, UTC zone |
| 476 | `[SEC:parse-date]` | YYYY-MM-DD to UTC day number |
| 477 | `[SECURITY]` | strict regex + UTC round-trip check, never throws |
| 501 | `[SEC:parse-time]` | HH:MM to minutes after midnight |
| 502 | `[SECURITY]` | strict HH:MM regex, 0-1,439 minutes |
| 517 | `[SEC:parse-break]` | break minutes parsing |
| 518 | `[SECURITY]` | finite number, whole, 0-1,440 |
| 536 | `[SEC:compute-dates]` | calendar days, weeks, weekdays, weekend days |
| 575 | `[PERF]` | weekday loop at most about 73,400 days (1900-2100) |
| 602 | `[SEC:compute-shift]` | shift length, paid minutes, decimal hours |
| 655 | `[SEC:export]` | buildSummary for Copy and Download |
| 700 | `[SEC:state]` | defaults and last good results |
| 701 | `[DECISION]` | live two tabs become two stacked sections; Copy/Download cover both |
| 707 | `[SEC:render]` | result, blank and status renderers |
| 708 | `[SECURITY]` | textContent only for results and errors |
| 892 | `[SEC:events-dates]` | dates panel recalculation |
| 916 | `[SEC:events-shift]` | shift panel recalculation |
| 952 | `[SEC:copy]` | clipboard copy with execCommand fallback |
| 953 | `[SECURITY]` | plain-text summary, local clipboard only |
| 1012 | `[SEC:download]` | Blob download of the summary .txt |
| 1013 | `[SECURITY]` | blob URL only, fixed name, URL revoked |
| 1043 | `[SEC:events-actions]` | Reset handler |
| 1062 | `[SEC:events-keyboard]` | Escape handler |
| 1063 | `[DECISION]` | Escape resets only when focus is not on an input |
| 1107 | `[SEC:theme]` | theme toggle (memory only) |
| 1156 | `[SEC:web-only]` | hides site-only links on file:// |
| — | `[TODO-REVIEW]` | none left open |

## Features kept, added, dropped vs live

- Kept: all 8 inputs and both calculators; engine rules from live `assets/calc.js` (UTC day numbers 1900-2100, swap note on reversed dates, weekdays Mon-Fri inclusive of both dates, weekends count, 2-decimal weeks, weeks+days, overnight +24 h, equal times = 0, break equal/over rules, errors and messages, `en-US` `Intl` formatting); live example defaults (2026-01-01 to 2026-01-15, 9:00-17:30, 30 min break); live prose, rules table, 3 sources and FAQ wording shortened; Copy summary (clipboard + execCommand fallback).
- Changed: the two tabs ("Days Between" / "Work Shift") are two stacked sections on one card, so Copy and Download cover both sections; the live guide/FAQ/schema/ad slots/site header are replaced by the v2 shell (band, workspace, .keep, prose, footer with ledger link and 2 closed details).
- Added: Download summary (.txt, fixed name `helpercove-date-calculator.txt`), Reset for both sections, Escape reset outside inputs, theme toggle, `.txt` summary adds "Main result" when weekends are excluded.
- Dropped: all ads, tracking, service worker, JSON-LD/FAQ schema, shared site header/footer.
- Design B: `body class="tool hue-home"`; band links to `index.html#home` (Home & Project) because the batch brief fixes the hue class as `hue-home`. Tokens only; light + dark; contrast from the template palette (4.5:1 pairs).

## Self-check (temp copy in hc-scratch/sbx-date, outside the repo)

- Static: P0 CSP meta exact and single; `PENDING_STAMP` once; 4 zone markers; 19 unique `[SEC:]` anchors; every function has a JSDoc header; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/wasm text; all ids used in JS exist in the markup.
- Node VM + stub DOM (`smoke.mjs`): all checks pass — defaults (14 days, 2.00 weeks, 2 wk 0 d, 11 weekdays, 4 weekend days; 8 h 0 m, 8.00, 8 h 30 m, 30 min, 480), same date 0 days, reversed dates note, exclude weekends (11 days, label and summary), 2024-02-29 leap day, 1900-01-01..2100-12-31 (weekdays + weekends = days + 1), parse edges (2026-02-30, 1899, blank, 24:00, 9:00), every date/time/break error message and blank "—", overnight 22:00-06:00 break 30 = 7 h 30 m, equal times, break = shift, break > shift by 30, break 0, copy text and status, download blob name/type/text, nothing-to-copy, reset, Escape in input vs on body, theme labels; no NaN/Infinity/undefined in any rendered text.
- Real Chromium from file:// (Playwright in repo node_modules, `dom-check.cjs`): defaults render, `dateEnd` 2026-02-01 gives 31 days, blank start shows "Enter a start date." with "—", overnight gives 7 h 30 m, theme toggles to dark, `[data-web-only]` hidden on file://, 0 console errors, 0 requests, no sideways scroll at 320/768/1280 px.
- Not run here: the repo gate (build_and_stamp + verify_offline; the router runs it after Step 1), step 2/3/5 reviews, contrast measurement tool.
