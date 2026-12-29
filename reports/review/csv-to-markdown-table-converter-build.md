# Build report — CSV to Markdown Table Converter (`csv-to-markdown-table-converter`), batch-20

- Built by: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27.
- File: `src/csv-to-markdown-table-converter.html` — 1,128 lines, 56,214 B raw / 16,291 B gzip.
- Zones: 1 receipt Y · 2 CSS + Markup Y · 3 Pure Logic Y · 4 DOM Controller Y (markers match template-master.html).
- Functions: 43 named (JSDoc header on every one); anchors: 26 unique `[SEC:]`; CSP: exact P0 meta (`connect-src 'none'`).
- Design B "Signs": `body class="tool hue-text"`; category band (File & Text), workspace card, `.keep` (Download + Inspect Annotated Source), prose with guide tables/examples, footer with ledger link + 2 closed `<details>`; light/dark from template tokens only.

## Risk tags

| Tag | Lines |
|---|---|
| [SECURITY] | 435 `[SEC:parse-csv]` plain char state machine on user text; 513 `[SEC:escape]` Markdown/HTML cell escaping; 617 `[SEC:convert]` fixed whitespace/BOM regex only; 771 `[SEC:render-output]` textContent only; 840 `[SEC:copy-fallback]` temp textarea; 864 `[SEC:events-copy]` plain-text clipboard |
| [LIMIT] | 285 MAX_INPUT_CHARS 1,000,000; 287 DEBOUNCE_MS 80; 289 COPY_FLASH_MS 1600; 618 convert input cap |
| [DECISION] | 293 delimiter table; 300 tie order comma > tab > semicolon; 304 one MSG object; 679 state in memory only (P0); 1031 Escape resets like the template |
| [PERF] | 436 single O(n) pass, n capped by MAX_INPUT_CHARS |
| [ASSUME] | none |
| [TODO-REVIEW] | none |

## Anchors (line numbers)

constants 284 · messages 303 · helpers 338 · count-delimiter 350 · detect-delimiter 395 · parse-csv 434 · normalize 488 · escape 512 · to-markdown 547 · to-html 584 · convert 616 · state 678 · status 695 · text-format 709 · render-output 770 · copy 794 · copy-fallback 839 · events-copy 863 · render-queue 903 · events 953 · format 975 · events-format 994 · events-reset 1015 · theme 1043 · web-only 1093 · init 1106

## Features kept / added / dropped vs live (`v1-site/CSVToMarkdownTableConverter`)

- Kept: quoted-field parser (RFC 4180 rules, doubled quotes, line breaks in quotes, unclosed quote to end, BOM ignored, CRLF/LF/CR, blank lines skipped, delimiter-only row kept), auto-detect delimiter (comma/tab/semicolon outside quotes, comma tie), manual Comma/Tab/Semicolon override, row padding to widest row, first row as header, Markdown escaping (`<br>`, doubled backslash, `\|`), HTML escaping of the five characters, Markdown table and HTML thead/tbody output (no tbody for a single row), live conversion with 80 ms debounce, stats "3 rows × 3 columns", delimiter hint, Copy with "Copied!" 1.6 s flash + textarea fallback + failure message, Clear (keeps format and delimiter, focuses the box), empty-input placeholder and "Nothing to copy" message, guide prose, tables and examples, privacy notes, FAQ text as prose.
- Added: 1,000,000-character input cap with named message; `[SEC:]` anchors and JSDoc; `role=region` output box with `aria-labelledby`; pressed-state format toggle buttons; status `ok`/`err` styling; Escape reset.
- Dropped: ads and ad slots, shared site header/settings button, shared CSS/JS, service worker and offline manifest, JSON-LD and FAQ markup, related-tool links, Google-hosted assets. No storage, no requests.

## Self-check (source page tested from `file://`; scripts in `v1-site/hc-scratch/sbx-csv-to-markdown-table-converter/`)

- Static: exact P0 CSP; 26 unique anchors; 43/43 functions with JSDoc; zone markers present; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/worker/wasm; only 2 https links (source link, ledger link); `node --check` on the inline script rc 0; ids unique, labels and aria targets exist, all buttons have type.
- Logic (Node, Zone 3): 58 checks PASS — detection (comma/tab/semicolon, quotes, ties, BOM, no delimiter), manual resolve, parsing edge cases, padding, escaping order (md + html), table structure, single row, blank, bad options, cap (1,000,000 ok, 1,000,001 rejected), 3,001-row input.
- Browser smoke (offline headless Chromium, 55 checks PASS): 0 external requests, 0 console/page errors; default state; live Markdown/HTML switch; tab auto-detect and manual semicolon; markdown/HTML escaping with `<script>` shown as text and no DOM injection; single row without tbody; padded rows; Copy status, clipboard text matches output, label reset on format switch; Clear keeps format and focuses box; Nothing to copy; Escape reset; too-long status; theme toggle; no sideways scroll at 320/768/1280 px; 3,001 rows × 8 columns converted in the UI in under 4 s.
- Not run: dist build/stamp and repo Playwright gate (router runs after Step 1); contrast not measured with a tool (colors come from template tokens).

## [DECISION] / [IMPROVE] notes

- [DECISION] 1,000,000-character cap added to keep the page responsive; the live tool had no cap. Message in MSG.tooLong.
- [DECISION] Escape resets the whole form, like the v2 template; the live tool had no Escape key.
- [DECISION] HTML output stays plain text in the output box, never inserted into the DOM as markup (same as live).
