# age-calculator build report (Step 1, Claude Sonnet, 2026-12-26)

File: `src/age-calculator.html` (P0, no AI, no storage, no network).
- Size: raw/gzip NOT measured (no shell in this session); the router gate will report it.
- Zones 1-4 present: Y (markers match the template).
- Functions: about 33 including inner handlers, all with JSDoc headers (approximate; Grep count).
- `[SEC:]` anchors: 13 (constants, messages, calendar, parse-date, compute, format, state, render, state-today, copy, events-controls, theme, web-only).

## Tag table (line numbers as reported by Grep)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 216 | year range 1800-2200 |
| [SECURITY] | 228 | anchored date regex, no ReDoS |
| [SECURITY] | 351 | user text only matched, never run or inserted as HTML |
| [DECISION] | 399 | Feb 29 birthday counted on Mar 1 in non-leap years |
| [SECURITY] | 586 | result written with textContent |
| [SECURITY] | 664 | copy writes fixed-format text only |
| [ASSUME] / [TODO-REVIEW] | none | |

## Features vs live tool
- Kept: date of birth and as-of date (picker plus typed field), live result, years/months/days, total months/days/weeks/hours/minutes, weekday born, next birthday and countdown, Feb 29 note, Use today, Copy results with manual-copy fallback, Reset.
- Added: Escape key resets, aria-invalid on bad fields, light/dark theme button, thousands separators via Intl.NumberFormat.
- Dropped: ads, tracking, header/footer of the old site, JSON-LD and meta tags, FAQ section (replaced by 2 short prose paragraphs), disclaimer box (one note line).

## Self-check
- CSP meta copied exactly from the template (P0).
- Grep: no innerHTML/eval/new Function/storage/fetch/XHR in code (one comment mentions innerHTML).
- NOT run: no browser or node was available in this session. Nothing was executed, so the calculation, the 320/768/1280 px layout, contrast and keyboard flow are UNVERIFIED.

## Notes
- [IMPROVE] Escape resets the whole form, including when it is pressed inside the date picker; reviewers may prefer to limit it.
- [IMPROVE] Date-year range edge: as-of 2200-12-31 gives a next birthday in 2201 (still computed, outside the input range).
- [DECISION] Typed text is used only when the picker is empty, same as the live tool.
