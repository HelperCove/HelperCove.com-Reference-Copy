# Build report — json-to-csv (batch-34, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/json-to-csv.html` — 776 lines, 42,063 bytes raw / 13,286 bytes gzip.
- Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y. 20 JSDoc headers, 23 named functions, 20 `[SEC:]` anchors.
- Spec: `C:\WEBSITES\_team\specs\build\json-to-csv.md`. CSP P0 exact (connect-src 'none'); no AI, no storage, no network, no live copy.

## Tag table
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 253 | input 5 MB, output 20 MB, flatten depth 5 key levels |
| [LIMIT] | 258 | delimiter list: comma, semicolon, tab, pipe |
| [DECISION] | 265 | sample JSON shown on boot |
| [SECURITY] | 375 | RFC 4180 quoting of user cells; output only to .value / textContent |
| [SECURITY] | 592 | Blob URL download, revoked after click |
| [SECURITY] | 614 | local FileReader read, 5 MB cap, type check |
| [ASSUME] | — | none |
| [TODO-REVIEW] | — | none |

## Anchors
`[SEC:limits]` 252, `[SEC:messages]` 268, `[SEC:byte-size]` 293, `[SEC:value-kind]` 306, `[SEC:flatten]` 318, `[SEC:cell-text]` 358, `[SEC:csv-escape]` 374, `[SEC:convert]` 391, `[SEC:state]` 458, `[SEC:dom-helpers]` 462, `[SEC:render-errors]` 485, `[SEC:render]` 505, `[SEC:copy]` 559, `[SEC:download]` 591, `[SEC:file-read]` 613, `[SEC:events-input]` 638, `[SEC:bind-events]` 665, `[SEC:boot]` 705, `[SEC:theme]` 712, `[SEC:web-only]` 761.

## Built vs the spec
- All inputs and defaults: sample JSON on boot; file picker + drag-drop (.json/.txt, 5 MB); delimiter select; Flatten nested objects (on); Include header row (on); Convert to CSV (live 250 ms debounce, immediate on option change, form submit prevented); Reset to sample.
- All outputs: tone card, three stat cards (rows, columns, delimiter), read-only `#csvOut`, Copy CSV + Download data.csv (disabled while invalid), inline error list, limits note.
- Pure functions kept per spec: `flattenRow(obj, flatten)`, `convert(text, opts)` returning `{ok, csv, rowCount, columnCount, delimiterLabel, headerIncluded}` or `{ok:false, errors:[...]}`; helpers `utf8Bytes`, `isPlainObject`, `cellText`, `escapeField`.
- Limits and messages: 5 MB input, 20 MB output, depth 5 key levels. Messages match the spec strings; JSON parse errors show `Invalid JSON: <parser message>`.
- Edge rules: top-level object wrapped; array of primitives → `value` column; `null`/scalar top level → error; `[]` → `No rows to convert.`; mixed arrays → non-objects go to `value`; arrays of arrays → no header, widest row sets columns, short rows padded empty; null/undefined → empty cell; numbers/booleans via `String`; objects/arrays via `JSON.stringify`; RFC 4180 quoting; CRLF records.
- SEO title and description and the 3 FAQs match the spec. Design B "Signs" shell, `hue-text`, light/dark, 320/768/1280 px.

## Decisions (spec silent)
- `[DECISION]` Zero columns (e.g. `[{}]`, `[[]]`) → error `No columns to convert.` so no empty CSV is offered.
- `[DECISION]` File with a wrong extension/type → `Choose a .json or .txt file.` (spec only named the picker accept list).
- `[DECISION]` Reset to sample also restores the default options (comma, flatten on, header on).
- `[DECISION]` Flatten depth counts key levels with top-level keys as level 1; an object at level 5 stays JSON text.
- `[DECISION]` Escape (when focus is not in a field) also restores the sample, as in the page template.

## Self-check (run)
- Node pure test of Zone 3: 26/26 pass — spec test cases 1–11, empty input, bad delimiter, depth 5/6, tab/semicolon, no-header, mixed array, `[{}]`, null/boolean/unicode cells.
- Headless Chromium (Playwright) smoke on `file://`: 25/25 pass — boot output, stats/tone text, invalid input disables buttons and shows the error, delimiter/header/flatten changes, reset, submit prevented, theme toggle, no sideways scroll at 320/768/1280 px, bad-file and good-file load, 0 network requests, 0 console errors, exact P0 CSP meta.
- Static: no innerHTML/outerHTML/document.write/eval/new Function, no storage, no network APIs, 4 zone markers present.
- Note: the output textarea shows LF line ends in the DOM (browsers normalize textarea value); `state.csv`, Copy and Download keep CRLF as the spec requires.
- Self-check tools ran from temp files outside the repo; no other repo files were touched.
