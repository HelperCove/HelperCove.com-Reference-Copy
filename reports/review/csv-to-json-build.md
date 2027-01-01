# Build report — csv-to-json (batch-34, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/csv-to-json.html` — 948 lines, 47,941 bytes raw, 14,378 bytes gzip.
- Zones: Y (Zone 1 receipt header; Zone 2 CSS + Markup; Zone 3 Pure Logic Engine; Zone 4 DOM Controller). Markers exact as in `src/template-master.html`.
- Functions: 21 named (6 pure: `detectDelimiter`, `parseCsv`, `makeHeaders`, `setKey`, `inferValue`, `convert`; 15 DOM: controller, theme and web-only helpers). Every named function has a JSDoc header.
- Anchors: 26 unique `[SEC:]` anchors (Zone 3: constants, messages, detect-delimiter, parse-csv, headers, set-key, infer, convert; Zone 4: controller, status, render-errors, render-result, render-invalid, read-options, convert-run, debounce, file-load, copy, download, reset, events-input, events-file, events-buttons, init, theme, web-only).

## Tag table

| Tag | Lines |
| :--- | :--- |
| `[SECURITY]` | 284 (number regex), 358 (CSV parser), 472 (`__proto__` safe key write) |
| `[LIMIT]` | 266 (10 MB input), 268 (100,000 rows), 270 (20 MB output), 272 (1e15 number bound), 274 (5 lines for delimiter detect), 276 (250 ms debounce) |
| `[DECISION]` | 295 (NUL message wording), 406 (characters after a closing quote join the same field) |
| `[ASSUME]` | 487 (type inference tests the raw cell text, no trimming) |
| `[PERF]` | 528 (input byte cap before parse), 571 (output byte cap before render) |
| `[TODO-REVIEW]` | none |

## Built vs the spec

- Inputs: `#csvIn` sample `name,role\nAda,Engineer\nGrace,Admiral`; file picker + drop zone `.csv/.tsv/.txt`, max 10 MB, `FileReader` only; delimiter select Auto (default) / Comma / Semicolon / Tab / Pipe; checkboxes header (on), inference (off), pretty (on); live convert with 250 ms debounce, immediate on option change; Reset to sample; submit prevented.
- Outputs: tone card ("N rows × M columns as JSON", delimiter label, "Converted locally in this page; nothing is uploaded."); three stat cards (rows, columns, delimiter); read-only `#jsonOut`; Copy JSON (`navigator.clipboard.writeText` then select + `execCommand('copy')` fallback, inline status); Download `data.json` Blob with URL revoked; inline error list; limits note.
- Pure functions match the spec names: `detectDelimiter(text)`, `parseCsv(text, delim)`, `makeHeaders(cells)`, `inferValue(raw)`, `convert(text, opts)` -> `{ok:true, json, rowCount, columnCount, delimiterLabel, headerIncluded}` or `{ok:false, errors:[...]}`.
- Limits and messages: 10 MB input, 100,000 rows, 20 MB output, 1e15 number cap, BOM strip, NUL reject, unterminated quote `Line N: unterminated quoted field`, empty lines skipped, trailing newline adds no row, short rows fill `""`, extra cells `extra_1`, `extra_2`, ...; all spec messages are in `MSG` with exact wording.
- SEO title and meta description copied from the spec; the 3 spec FAQs are closed `<details>` in the prose; footer has 2 closed `<details>` and the ledger link.
- Design B "Signs": body class `tool hue-text`, category band "Code and data" (`code-tools.html`, `data-category`), workspace card, `.keep` (Download + Inspect Annotated Source), prose, footer; light/dark via tokens only; `.fields` and `.stats` collapse to one column at <= 560 px for 320 px.
- No library added. No storage, no network calls, no worker/wasm, no AI.

## Self-check (run 2027-01-01)

- CSP meta line 25 equals the P0 line from `template-master.html` (`connect-src 'none'`).
- Grep checks: no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`, `WebSocket`, `indexedDB`, `document.cookie`.
- Node smoke on the extracted Zone 3 code (temp script in system temp, outside the repo): 39 checks, all PASS — all 11 spec test cases plus compact output, tab/pipe detect, tie/none -> comma, literal quote in unquoted field, trailing comma, ragged header-off rows, NUL reject, bad delimiter value, `__proto__` header as own key, header trim/duplicate collisions, inference edge values (1e15 kept number, >1e15 string, TRUE, 1e3, +1 string, empty null), 100,000+1 rows rejected, sample input.
- Not run: browser rendering, theme toggle, a11y scan, real clipboard/download (no browser in this step); scores stay UNVERIFIED.

## [IMPROVE] / [DECISION] notes

- NUL message wording chosen (spec gives none): "This text contains a null character (NUL) and cannot be parsed."
- Inference uses the cell text exactly as parsed (no trim); headers are trimmed as the spec says.
- Duplicate headers are compared exactly (case-sensitive) and a real header that collides with a generated suffix gets its own next suffix (for example `a_2_2`).
- `columnCount` counts extra columns beyond the header row so the stat card matches the JSON keys.
- Header names become object keys through `Object.defineProperty`, so a `__proto__` column stays a normal key.
