# duplicate-line-remover — Step 1 build report (batch-16, Freebuff BUILDER / SELF_SMOKE)

- **File:** `src/duplicate-line-remover.html` — 51,432 B raw / 15,642 B gzip; 987 lines.
- **Zones:** Z1 Y · Z2 CSS Y · Z2 Markup Y · Z3 Y · Z4 Y.
- **Functions:** 33 named functions (plus 18 anonymous callbacks, each documented in its block).
- **Anchors:** 19 `[SEC:]` anchors, all unique: constants, messages, parse-input, sort-compare, compute-list, format-summary, state, dom-helpers, status, render, clipboard-fallback, copy, download, events-input, events-actions, events-keys, theme, web-only, controller.
- **CSP:** P0 exact line from template-master.html (`connect-src 'none'`); no storage, no worker/wasm, no network, no innerHTML/outerHTML/eval/new Function.
- **Design B "Signs":** body `tool hue-text`; band + workspace card + .keep + prose + footer with ledger link and 2 closed `<details>`; light/dark via toggle (memory only); 320/768/1280 px checked.
- **Receipt (Zone 1):** Builder+Annotator Freebuff, SHA line `PENDING_STAMP`.

## Tag table (line numbers in src/duplicate-line-remover.html)

| Line | Tag | Text |
| :-: | :--- | :--- |
| 281 | [LIMIT] | Caps keep one synchronous pass fast on a phone and stop very large pastes. |
| 282 | [LIMIT] | MAX_LINE_CHARS shortens any single line longer than 20,000 characters. |
| 296 | [DECISION] | Every user-facing message lives in MSG so reviewers see all text in one block. |
| 569 | [DECISION] | Memory only (P0, no storage): a reload starts with an empty list and seed 1. |
| 609 | [SECURITY] | User text goes to textarea value and textContent only; never innerHTML. |
| 681 | [SECURITY] | Clipboard fallback selects only the page's own output text; no HTML is written. |
| 702 | [SECURITY] | Copy reads the output textarea value and writes plain text only. |
| 758 | [SECURITY] | Blob from page text only; fixed file name; object URL revoked after the click. |
| 865 | [DECISION] | Escape never clears the list or output; it only blurs the field and clears the status line. |

No `[TODO-REVIEW]` or `[ASSUME]` tags. Named limits: `MAX_INPUT_CHARS` 2,000,000 chars · `MAX_LINES` 100,000 lines · `MAX_LINE_CHARS` 20,000 chars · `DOWNLOAD_NAME` fixed `helpercove-cleaned-list.txt` · copy label timers 2,000 / 4,000 ms.

## Features vs live copy (v1-site\DuplicateLineRemover)

- **Kept:** paste list, live before/after line counts, Remove duplicates, Ignore case (disabled while Remove duplicates is off), Remove blanks, Trim spaces, sort Original / A–Z / Z–A / Short–Long / Shuffle, Shuffle again (fresh seed), Reset, Copy list with "Copied!"/"Copy failed" states and manual-copy message, summary line wording, fixed operation order (split → trim → blanks → dedupe first copy kept → sort), alphaCompare `localeCompare('en',{sensitivity:'base'})` + code-unit tie-break, mulberry32 + seeded Fisher-Yates, code-point length for Short–Long, CRLF/LF split with one trailing break dropped.
- **Added:** Download .txt of the cleaned list (fixed file name), input caps with named messages (2,000,000 chars / 100,000 lines / 20,000 chars per line), Design B shell, theme toggle (memory only), Escape blurs field + clears status without deleting data.
- **Dropped:** ads/tracking scripts, service worker, shared site header/footer/JSON-LD, theme-init script, purple style (Design B hue-text).

## Self-check

- CSP meta equals P0; static scan: no fetch/XHR/WebSocket/Worker/wasm/storage; no innerHTML/outerHTML/document.write/eval/new Function; `node --check` pass.
- Pure logic Node test on Zone 3: 22/22 pass (empty, trailing newline, dedupe first copy, case on/off, blanks, trim on/off, sort original/az/za/short, shuffle seed stable and different seeds, CRLF, emoji code points, prototype-name lines, over 2,000,000 chars, over 100,000 lines, at 100,000 lines, long line shortened, non-string refused).
- Headless Playwright file:// smoke on a temp copy: 39/39 pass (initial state, live counts and summary text, XSS payload stays text, option toggles and disabled Ignore case, sort modes, shuffle + Shuffle again, over-limit errors with empty output, Copy status and label, Download fixed name helpercove-cleaned-list.txt with exact text, Escape keeps data, theme toggle light/dark contrast >= 4.5, Reset, .keep hidden on file://, no sideways scroll at 320/768/1280, 0 external requests, 0 page errors, 0 console errors).
- Not run: `scripts/build_and_stamp.py` (router runs the gate), full Playwright suite, final dist size/SHA.
- Not run: `scripts/build_and_stamp.py` (router runs the gate), full Playwright suite, final dist size/SHA.

## Notes

- [DECISION] Sort is text-based (`localeCompare`) as in the live tool, so "10" sorts before "2"; kept for live parity.
- [IMPROVE] A `[SEC:busy-ui]` state was not added because processing is synchronous and bounded to 100,000 lines.
