# Running Pace Calculator — Step 1 build report (Freebuff subagent)

- File: `src/pace-calculator.html`, 1029 lines, 54,786 B raw / 15,498 B gzip (gzip -9 estimate).
- Zones: Zone 1 receipt Y, Zone 2 CSS Y, Zone 2 markup Y, Zone 3 logic Y, Zone 4 controller Y.
- Functions: 30 (12 pure helpers + 18 DOM/controller/theme functions); 21 `[SEC:]` anchors.
- CSP: P0 exact template meta line (`connect-src 'none'`); no network, storage, worker, wasm or library.
- Hue: `hue-home`; category link `home-health-tools.html` ("Home and health").

## Tag table

| Line | Tag | Note |
| :--- | :--- | :--- |
| 294 | [LIMIT] | Distance max 1000, field ranges 0-99 / 0-59, split cap 100 |
| 310 | [DECISION] | Half = 13.1094 mi, Marathon = 26.2188 mi (km value / 1.609344, 4 places) |
| 319 | [DECISION] | All dynamic user text in MSG; hour range message named |
| 433 | [DECISION] | Empty numeric field counts as 0 so "Enter a time/pace" can explain it |
| 539 | [PERF] | Split loop bounded by MAX_SPLITS (100 rows) |
| 540 | [LIMIT] | First 100 splits only; rest cut and flagged as truncated |
| 640 | [SECURITY] | Render uses textContent/createElement only; copy text from summaryText() |
| — | [ASSUME] | none |
| — | [TODO-REVIEW] | none open |

Anchors: constants, messages, round, format, parse-time, compute, splits, validate, summary,
state, controller, render, debounce, copy, reset, events-mode, events-presets, events-input,
events-keyboard, theme, web-only.

## Built vs the spec

- Modes Pace / Time / Distance with live update (200 ms debounce) and Reset to Pace defaults
  (5 km, 25:00). Distance input hides in Distance mode; pace fields hide in Pace mode.
- Presets: 5K, 10K, Half, Marathon; in miles mode the first two become 5 mi and 10 mi.
- Outputs: pace per km and per mile, speed km/h and mph (2 decimals), formula line; Time mode
  finish time `h:mm:ss`; Distance mode distance in the chosen unit (2 decimals) with the other
  unit alongside; splits table for Pace and Time modes (split no., distance, cumulative time,
  split time; partial row with exact total time; first 100 rows + note).
- Validation messages exactly as the spec: distance range, "Enter a time", "Enter a pace",
  minutes / seconds range, "Enter numbers only"; hours range message added ([DECISION]).
- Copy summary button (navigator.clipboard with a hidden-textarea fallback).
- FAQs and SEO title/description from the spec; local-only prose; footer ledger link + 2 details.
- [DECISION] Splits cap: the 100-row limit counts the partial row as a row.
- [DECISION] Empty distance is reported as the distance range message; empty time/pace fields
  become 0 so the mode message ("Enter a time" / "Enter a pace") shows.

## Self-check

- `node --check` on the full inline script: OK.
- Node smoke test on extracted Zone 3 (temp file outside the repo): 33/33 value checks passed,
  covering spec cases 1-10 (incl. 1:45:29, 3:09:53, 8:03 /mi, 4:58 /km, splits for 10 km and
  1.5 km, all validation messages, 100-row cap note, 60-minute pace switch).
- Playwright Chromium on the source page over `file://`: default 5 km / 25:00 shows 5:00 /km,
  8:03 /mi, 12.00 km/h, 7.46 mph, 5 split rows; Half + 5:00 gives 1:45:29 (22 rows); Marathon
  + 4:30 gives 3:09:53; Distance 30:00 + 6:00 gives 5.00 km (3.11 mi); Time 0 shows "Enter a
  time"; seconds 60 shows "Seconds must be 0–59"; Reset restores defaults; Escape inside a
  field does nothing; theme toggles; no console errors; 0 network requests; 320 px has no
  sideways scroll.
- `scripts/test_T42_accessibility.py`: 190 pages, 0 failing. `scripts/test_T53_escape_guard.py`:
  190 pages, 0 failing. Repo `check_site_quality.py` shows only the expected pre-gate note that
  audit receipt headers are not filled yet (the gate creates `reports/pace-calculator.json`).
- Not covered: the clipboard write itself was not exercised in headless mode (fallback path
  untested); no other browsers were tested.
