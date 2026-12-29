# Build report: ideal-weight-calculator (batch-09, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26.
File: `src/ideal-weight-calculator.html` — 858 lines, 43,209 B raw, 13,151 B gzip. P0 CSP exact.
Zones: 1 Y / 2 Y / 3 Y / 4 Y. Named functions: 23 (plus anonymous callbacks declared inline in the wire/init/theme blocks). `[SEC:]` anchors: 16 unique.

## Tag table (line numbers, current file)

| Tag | Line | Note |
|---|---|---|
| `[SEC:constants]` | 284 | conversions, height bounds, BMI band, caution range |
| `[LIMIT]` | 285 | NIST SP 811: 1 in = 2.54 cm, 1 kg = 2.20462262 lb |
| `[LIMIT]` | 288 | height bounds 122–213 cm / 48–84 in, rejected not clamped |
| `[LIMIT]` | 294 | healthy BMI band 18.5–24.9 (WHO/CDC) |
| `[LIMIT]` | 297 | results outside 30–150 kg set the caution note |
| `[LIMIT]` | 300 | input text over 12 characters rejected before regex |
| `[SEC:messages]` | 304 | one MSG object (errors, notes, copy, result text, formula data) |
| `[DECISION]` | 327 | formula coefficients as data shared by compute and the table |
| `[SEC:round]` | 336 | round1, Intl.NumberFormat formatter fmt1 (toFixed fallback) |
| `[SEC:parse-number]` | 366 | parseNumber; `[SECURITY]` | 372 |
| `[SEC:validate-sex]` | 382 | sex must be male or female |
| `[SEC:parse-height]` | 395 | metric/imperial height parse; `[SECURITY]` | 401 |
| `[SEC:compute]` | 424 | equationText, computeIdeal (4 formulas, average, healthy range, notes) |
| `[SEC:result-text]` | 503 | buildResultText (copy text, same as live) |
| `[SEC:state]` | 526 | in-memory lastText only |
| `[SEC:refs]` | 530 | element refs |
| `[SEC:render]` | 567 | syncUnits, clearTable, showIdle, showError, renderResult |
| `[SEC:render-table]` | 625 | renderTable, textContent only; `[SECURITY]` | 631 |
| `[SEC:events-form]` | 681 | update, onFieldChange, resetAll, key handlers |
| `[SEC:copy]` | 752 | clipboard write with manual hint fallback |
| `[SEC:theme]` | 793 | system theme follow + toggle, memory only |
| `[SEC:web-only]` | 842 | hide site-only links on `file://` |

`[ASSUME]`: formulas are stated at 5 ft 0 in and extended linearly under 5 ft (same as live, flagged with a note). `[TODO-REVIEW]`: none.

## Features kept / changed / dropped vs live

Kept: sex (male/female), metric cm / imperial ft + in, bounds 122–213 cm and 48–84 in with inches 0–11; Devine 1974, Robinson 1983, Miller 1983, Hamwi 1964 in kg and lb (1 decimal); average of the four; healthy BMI range 18.5–24.9; under-5-ft note; 30–150 kg caution; live update on input; Copy results text (same wording as `assets/calc.js` `buildResultText`); Reset; ids (`cmInput`, `ftInput`, `inInput`, `avgKg`, `avgLb`, `healthyText`, `formulaBody`, `noteUnder`, `noteCaution`, `copyBtn`, `resetBtn`, `copyStatus`) and radio names (`sex`, `unit`) kept.
Changed: page opens in a hint state instead of showing "Choose male or female" on load; the table shows Formula (with the equation under the name) | kg | lb; Reset also focuses the cm field; Escape resets; numbers use `Intl.NumberFormat` (en-US, 1 decimal) with a `toFixed(1)` fallback; all dynamic text lives in `MSG`.
Dropped: ads, tracking, shared site header/footer, JSON-LD and breadcrumb, related links (live copy only).

## Self-check (temp copy under `v1-site\hc-scratch\sbx-ideal-weight\`, outside the repo)

- Static: exact P0 CSP once, `PENDING_STAMP` once, all 4 zone markers in order, 16 unique anchors, JSDoc on all 23 named functions, every referenced id exists in markup, single script block, no innerHTML/outerHTML/document.write/eval/new Function/storage/network APIs.
- `node --check` on the inline script: pass.
- Engine tests (`logic.test.js`, throws the live `tests/calc.test.js` expectations at the extracted Zone 3): 14 passed, 0 failed — 10 live cases, bounds/negative/text (incl. `0x10`, `1e2`, comma, 30 chars), caution at 122 cm, 213 cm has no caution, result text and equation strings, `fmt1`.
- Headless Chromium from `file://` (Playwright): 49 passed, 0 failed — idle state, female 165 cm values, imperial male 5 ft 10 in values, inches 12 error, cm 100 and `abc` errors, under-5-ft note, caution note, Copy status, Reset and Escape, theme toggle, 0 console errors, 0 outside requests, no sideways scroll at 320/768/1280 px, saved-copy mode hides `[data-web-only]`.
- Not run: the repo gate (the router runs it), real clipboard write on `file://` (the manual hint path is covered by the fallback).

## Notes for review

- [DECISION] The example averages and formulas were checked against the live `assets/calc.js` results (live test cases 1–10 all match).
- [IMPROVE] A `touched` flag could show the first error only after the user picks a field; the current hint state is simpler and passes the empty-input case.
- Healthy lb is rounded from the unrounded kg (same order as live), so at 165 cm the top of the range reads 149.5 lb.
