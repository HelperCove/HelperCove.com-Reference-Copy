# regex-tester build report (batch-10, Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-26)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent). File: `src/regex-tester.html`, 1,356 lines, 71,984 B raw / 19,524 B gzip.

## Shape

- Zones: 4/4 (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). Zone markers match the template.
- Design B "Signs": body class `tool hue-text`; category band ("File & Text" -> `index.html#text`), workspace (`.stage.two`: inputs card + results card), `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link and 2 closed details. Six closed FAQ `<details>`. `[data-web-only]` and brand/category links hide on `file://`.
- CSP: exact P0 meta line from `src/template-master.html`; no external resource, no inline network call, no storage.
- Functions: 47 named functions, each with a JSDoc header (plus the template theme/`followSystem`/click/`hideWebOnlyOnFile` helpers). `[SEC:]` anchors: 20, unique.

## Anchors (line)

constants 264, messages 286, parse-flags 351, parse-error 378, limits-check 392, compute-match 409, compute 440, segments 509, format-summary 538, export-report 592, export-summary 619, state 647, dom-lookup 651, render 681, export-copy 1079, export-download 1174, events-form 1205, theme 1266, web-only 1315, init 1328.

## Risk tags (line)

| Tag | Line(s) | Where |
|---|---|---|
| `[LIMIT]` | 270, 272, 274, 276 | MAX_MATCHES 500; MAX_TEXT_CHARS 20000; MAX_PATTERN_CHARS 400; MAX_REPLACE_CHARS 400 |
| `[LIMIT]` | 400 | limits-check WHY (caps keep huge input from slowing the page) |
| `[ASSUME]` | 441 | compute: browser RegExp runs on the main thread; nested quantifiers can backtrack; caps do not interrupt one slow exec call |
| `[DECISION]` | 442 | compute: main-thread regex keeps P0 (no worker/WASM), same as live; pattern is compiled data only |
| `[SECURITY]` | 468 | `new RegExp(source, flagString)` inside try/catch (compiles pattern only) |
| `[SECURITY]` | 500 | `input.replace(new RegExp(...), repl)` returns plain text; string tokens only |
| `[SECURITY]` | 897 | renderHighlight: createTextNode / textContent / createElement only |
| `[SECURITY]` | 932 | renderMatchList: createElement + textContent only; rows show literal text |
| `[SECURITY]` | 1125 | handleCopy: only plain text from the current result is copied; stale-copy guard |
| `[SECURITY]` | 1179 | handleDownload: plain-text Blob with fixed name DOWNLOAD_NAME; URL revoked |
| `[DECISION]` | 1251 | onKeyDown: Escape resets only when focus is outside input/textarea/select |

## Features kept / added / dropped vs live (`v1-site\RegexTester`)

- Kept: pattern input (no `/` slashes), flags g (default on), i, m, s; optional replacement preview with JavaScript tokens (`$1`, `$&`, `$$`); sample text; 120 ms debounced live render; highlighted matches (marks) with `∅` for zero-length matches; match list with index, length, text and numbered capture groups (`(not matched)` for absent groups); first-match-only note when g is off; 500-match cap (`500+ matches`, stop note); Copy matches report (same layout as live `formatMatchesReport`), Copy preview; Clear (resets to default flags, focus back on pattern); inline `Invalid pattern: ...` error; empty-pattern and missing-text prompts; 1600 ms `Copied!` / `Copy failed` feedback; clipboard API with hidden-textarea fallback; stale-copy guard.
- Added: Download summary `.txt` (`helpercove-regex-tester.txt`, fixed name); named caps pattern 400 / text 20,000 / replacement 400 characters with messages; summary line and replace note styled as text; theme toggle and skip link from the v2 shell; Escape reset outside text fields.
- Dropped: ads, tracking, service worker and offline manifest, shared site header/footer, breadcrumb, JSON-LD schema, related links, `window.RegexTesterReady` test hook.

## Self-check (temp copy in `v1-site\hc-scratch\sbx-regex`, outside the repo)

- Static: P0 CSP exact; `PENDING_STAMP` once; 4 zone markers; 20 unique `[SEC:]` anchors; JSDoc on all 47 functions; no HTML-string sinks, no dynamic code API, no storage or network API; no `[TODO-REVIEW]`.
- `node --check` on the extracted script: OK.
- Engine parity vs live `assets/regex.js` in a Node VM: 0 differences on 17 cases (defaults, groups, unmatched groups, zero-length, m/s/i flags, first-match-only, 500 cap, no matches, invalid pattern, empty pattern, empty text, XSS text, Unicode, `$` token), plus `buildSegments`, `formatMatchesReport`, limits and summary helpers.
- Headless Chromium on `file://`: defaults; 3 matches highlighted + listed + groups; g off -> 1 match; replacement preview `[abc] [xyz]` with note; `(not matched)` group; invalid pattern error then fix; `\b` zero-length marks (4); 500 cap; 20,001-char text -> "Input too long"; XSS payload stays literal text and does not run; copy buttons show feedback; Download gives `helpercove-regex-tester.txt` with the expected text; Escape and Clear reset; theme toggles; no sideways scroll at 320/768/1280 in light and dark; 0 outside requests; 0 console/page errors. Failed checks: 0.
- Not run: the repo gate (the router runs it), real clipboard write outside headless Chromium, contrast measurement by script.

## Notes for review

- [DECISION] `new RegExp` is the tool's engine; it compiles the pattern as data. No `eval` or dynamic code API exists in the file.
- [DECISION] Text, pattern and replacement caps are new (the live tool had none); messages live in `MSG` and values in named constants.
- [IMPROVE] Holdout cases worth checking: `$` replacement escapes (`$$`), named groups (stored in the record, not listed in the UI), non-g replace preview (first match only), and the 20,000/400/400 boundaries.
