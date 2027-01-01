# Blood Pressure & Symptom Log — Step 1 build report (Freebuff)

- **Page:** `src/blood-pressure-log.html` · batch-36 · spec `blood-pressure-log.md`
- **Size:** 47,806 B raw / 14,345 B gzip · 849 lines · P0 CSP (`connect-src 'none'`), no library
- **Zones:** Z1 Y · Z2 Y (CSS + markup) · Z3 Y (pure logic) · Z4 Y (controller)
- **Functions:** 20 named functions + 15 function expressions, 29 JSDoc headers · 22 `[SEC:]` anchors

## Tag table (line numbers)

| Tag | Line | Note |
| --- | --- | --- |
| `[SEC:constants]` | 293 | limits and fixed text |
| `[LIMIT]` | 294 | SBP 50–300, DBP 30–200, pulse 30–250, notes 200 chars |
| `[SEC:messages]` | 301 | `MSG` object holds all user text |
| `[SEC:parse-whole]` | 321 | strict whole-number parse |
| `[SEC:parse-datetime]` | 338 | date/time check + local timestamp |
| `[SEC:validate-reading]` | 361 | check order from the spec |
| `[SEC:category]` | 397 | 2017 ACC/AHA thresholds, first match wins |
| `[DECISION]` | 413 | unclassifiable pair returns "—" |
| `[SEC:average]` | 417 | round half-up, pulse over rows with a pulse |
| `[SEC:counts]` | 440 | zero-filled count per range |
| `[SEC:csv-field]` | 457 | RFC 4180 quoting |
| `[SEC:csv]` | 471 | header + rows, newest first |
| `[SEC:local-date]` / `[SEC:local-time]` | 494 / 507 | local YYYY-MM-DD and HH:MM |
| `[SEC:state]` | 523 | `rows` in page memory only |
| `[SEC:controller]` | 532 | status, buildRow, render |
| `[SECURITY]` | 568 | user text to DOM with textContent only |
| `[DECISION]` | 629 | crisis alert while any row is crisis |
| `[SEC:events-form]` | 670 | submit: validate, add, sort newest first |
| `[SEC:events-symptoms]` | 706 | None clears others; others clear None |
| `[SEC:export]` | 731 | Blob download + URL revoke |
| `[SECURITY]` | 738 | local Blob/object URL only, no request |
| `[SEC:print]` | 753 | `window.print()` |
| `[SEC:clear]` | 762 | confirm text from spec |
| `[SEC:init]` | 778 | default date/time = now local |
| `[SEC:theme]` / `[SEC:web-only]` | 785 / 834 | template helpers |

## Built vs spec

- Reading form: date/time (default now, local), systolic, diastolic, pulse, arm/position select (4 options, Left arm seated default), 8 symptom checkboxes (None clears the others), notes (maxlength 200). Buttons: Add reading, Export CSV, Print, Clear all.
- Table newest first with Date and time, Reading, Pulse, Range, Symptoms, Notes and Delete per row; table scrolls in `.table-wrap` at 320 px. Summary bar: count, average SBP/DBP, average pulse ("—" when none), range of the average, count per range. Crisis alert line with the exact constant text; disclaimer plus no-save note.
- CSV: `blood-pressure-log-YYYY-MM-DD.csv`, header `date,time,systolic,diastolic,pulse,range,symptoms,arm,notes`; RFC 4180 quoting; empty log exports the header only. Print CSS shows table, averages and disclaimer only. No storage, network or HTML sinks.

## Test cases (Node on the extracted Zone 3 code)

1: 118/76 → Normal. 2: 122/78 → Elevated. 3: 128/82 → Stage 1. 4: 134/78 → Stage 1. 5: 142/88 and 150/95 → Stage 2. 6: 185/118 → Hypertensive crisis (+ alert). 7: 170/125 → Hypertensive crisis. 8: 120/80, 130/86, 140/90 → average 130/85 → Stage 1; pulse average 65 uses rows with a pulse only. 9: 40/320 → "Systolic: enter a whole number from 50 to 300."; 120/130 → "Systolic must be higher than diastolic."; pulse 20 and notes > 200 → named field errors. 10: notes `Take with coffee, seated` → quoted CSV cell; empty log → header only, averages "—".

Node result: 35/35 checks passed (all 10 cases, boundaries 180/120, 181/120, 120/80, 119/79, quote/newline CSV, leap day, 24:00). `node --check` on the full script OK. Static grep: no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`. Browser run not done: theme, 320 px layout, form flow, print dialog and Blob download are UNVERIFIED.

## [DECISION] / [ASSUME] notes

- [DECISION] Message wording for limits is chosen here (spec fixes only the SBP≤DBP sentence, the clear-all confirm text and the crisis text).
- [DECISION] A crisis alert stays while any log row is in the crisis range.
- [ASSUME] CSV rows follow table order (newest first); the spec does not name a CSV row order. An empty pulse exports as an empty CSV field.
- [DECISION] After a successful add, systolic/diastolic/pulse/notes and symptoms clear; date, time and arm stay.
- [IMPROVE] A `beforeunload` warning could remind users to export before closing; not added (spec says nothing is saved and clear/reload starts empty).
