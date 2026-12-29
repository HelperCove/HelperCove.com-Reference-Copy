# line-break-fixer — Step 1 build report (batch-19, Freebuff BUILDER / SELF_SMOKE)

- **File:** `src/line-break-fixer.html` — 49,835 B raw / 14,494 B gzip; 977 lines.
- **Zones:** Z1 Y · Z2 CSS Y · Z2 Markup Y · Z3 Y · Z4 Y.
- **Functions:** 40 named functions plus 1 anonymous controller wrapper (documented at its block).
- **Anchors:** 21 `[SEC:]` anchors, all unique: constants, messages, parse-input, line-types, compute-join, compute-block, compute-main, format-summary, state, status, copy-feedback, render, clipboard-fallback, copy, download, reset, events-input, events-keys, theme, web-only, controller.
- **CSP:** P0 exact line from template-master.html (`connect-src 'none'`); no storage, no worker/wasm, no network; no innerHTML/outerHTML/document.write/eval/new Function.
- **Design B "Signs":** body `tool hue-text`; band + workspace card + .keep + prose + footer with ledger link and 2 closed `<details>`; light/dark via toggle (memory only); 320/768/1280 px checked.
- **Receipt (Zone 1):** Builder+Annotator Freebuff, SHA line `PENDING_STAMP`.

## Tag table (line numbers in src/line-break-fixer.html)

| Line | Tag | Text |
| :-: | :--- | :--- |
| 220 | [LIMIT] | MAX_INPUT_CHARS caps one pass at 2,000,000 characters so a huge paste cannot freeze the page. |
| 233 | [ASSUME] | The compound prefix list follows the live tool so words like "e-mail" and "self-hosted" keep their hyphen. |
| 237 | [DECISION] | Every user-facing message lives in MSG so reviewers see all text in one block. |
| 380 | [DECISION] | Keep the hyphen for compounds, capital starts and numbers, as in the live tool. |
| 455 | [PERF] | One synchronous pass, capped at MAX_INPUT_CHARS (2,000,000 characters). |
| 490 | [DECISION] | Memory only (P0, no storage): a reload starts empty with hyphen joining on. |
| 614 | [SECURITY] | Output goes to textarea value and textContent only; user text is never parsed as HTML. |
| 674 | [SECURITY] | The fallback selects only the page's own output text and writes no markup. |
| 705 | [SECURITY] | Copy reads the page's own output text and writes plain text only. |
| 759 | [SECURITY] | Blob from page text only; fixed file name; object URL released after the click. |

No `[TODO-REVIEW]` tags. Named limits: `MAX_INPUT_CHARS` 2,000,000 chars · `DOWNLOAD_NAME` fixed `helpercove-line-break-fixer.txt` · `COPY_FEEDBACK_MS` 1,600 ms · `ANNOUNCE_DELAY_MS` 20 ms · `REVOKE_DELAY_MS` 1,000 ms.

## Features vs live copy (v1-site\LineBreakFixer)

- **Kept:** live paragraph join on input, blank-line blocks (spaces/tabs count as blank), CRLF/CR normalization, Markdown heading/rule/bullet/numbered/lettered/parenthesized-list protection, wrapped list continuation rules (indent, lowercase, punctuation), hyphen/soft-hyphen join with compound prefixes/capitals/numbers kept, `Join hyphenated line ends` switch (`role="switch"`, `aria-checked`, default on), summary wording (`N paragraphs · M line breaks joined · K hyphen joins`), `Copy cleaned text` with async clipboard and hidden-textarea fallback, `Copied!` label for 1,600 ms, screen-reader announcer, blocked-clipboard error, stale-copy cancellation on newer edits, disabled Copy when output is empty, Escape leaves data alone.
- **Added:** Download .txt with fixed file name, Reset button, named input cap (2,000,000 chars) with error message, Design B shell, memory-only theme toggle, Escape blurs field and clears status.
- **Dropped:** ad slots/AdSense, service worker/offline manifest, shared site header/footer/JSON-LD/settings panel, external stylesheets and theme-init script.

## Self-check

- CSP meta equals P0; static scan: no fetch/XHR/WebSocket/Worker/wasm/storage; no innerHTML/outerHTML/document.write/eval/new Function; `node --check` pass.
- Pure logic Node test on Zone 3: 33/33 pass (empty, null, non-string, CRLF, blank lines with spaces, many blanks, hyphen join on/off, soft hyphen, Unicode hyphen, compounds, prefixes, capitals, numbers, headings, rules, bullets, numbered lists, list continuations, markup left as text, at cap, over cap with error, countLabel).
- Headless Playwright file:// smoke on a temp copy: 53/53 pass (initial state, live output + summary text, hyphen switch on/off, XSS payload stays text, no injected element, copy feedback, Download fixed name helpercove-line-break-fixer.txt with exact text, Escape keeps data, Reset, over-cap error with empty output and recovery, theme toggle light/dark contrast >= 4.5 for body/band/button/note, .keep and web nav hidden on file://, 2 closed details, no sideways scroll at 320/768/1280, 0 external requests, 0 page errors, 0 console errors).
- Not run: `scripts/build_and_stamp.py` (router runs the gate), full Playwright suite, final dist size/SHA.

## Notes

- [IMPROVE] Paragraph blocks are joined with one blank line (`\n\n`) and extra blank lines collapse, as in the live tool.
- [DECISION] A lowercase or indented line after a list item rejoins that item, as in the live tool; a capitalised line starts a new paragraph run.
