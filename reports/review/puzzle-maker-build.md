# puzzle-maker — Step 1 build report (batch-15, Freebuff)

- File: `src/puzzle-maker.html` — 1,698 lines, 86,349 B raw / 23,849 B gzip (no size cap).
- Zones: Zone 1 receipt Y, Zone 2 CSS+Markup Y, Zone 3 Pure Logic Engine Y, Zone 4 DOM Controller Y.
- Functions: 48 named functions (plus 28 arrow handlers, each with a one-line comment: element, call, failure display).
- Anchors: 24 unique `[SEC:]` anchors. CSP: P0 exact meta from template (`connect-src 'none'`). Model(s): none.
- Design B "Signs": hue-text, category band, workspace card, .keep (Download + Inspect Annotated Source), prose with limits table, footer ledger link + 2 closed `<details>`, light/dark, 320/768/1280, print stylesheet.

## Tag table
| Line | Tag |
| :--- | :--- |
| 341 | [LIMIT] Word search: 2-30 words, 40 letters max per word, 20,000 chars max in box, grid 10-25 |
| 348 | [LIMIT] Crossword: grid 5-21 per side, clue text 160 chars, title 60 chars |
| 479 | [SECURITY] parseWordList: trim, length cap, linear regex, cleaned before placement |
| 745 | [SECURITY] parseCrosswordRows: upper-case, cut to grid width, char check, unknown -> block + message |
| 903 | [DECISION] starter word lists/grids are original to this tool |
| 980 | [SECURITY] el(): textContent/properties/setAttribute only; no markup string parsed |
| 1036 | [SECURITY] downloadText: Blob object URL, fixed file name, URL revoked |
| 1143 | [SECURITY] crossword row input: bounded regex clean on each keystroke |

[TODO-REVIEW]: none. [ASSUME]: none.

## Features vs the live tool
- Kept: word search (starter themes Animals/School/Holidays, 2-30 words, auto or fixed grid 10-20 growing to 25, direction presets, forward/backward, upper/lower, random or one chosen filler letter, regenerate, unplaced words named, answer key checked before export); crossword (manual grid rows with # blocks, starter grids Animals/School/Space, sizes 5-21, automatic Across/Down numbering, clue per slot kept by start cell, blank numbered grid + clue lists + answer grid preview, validate for missing clues/stray cells/long rows/answer mismatch, clear grid); enabled-when-valid action (download blocked on a failed answer-key check); 4.5:1 contrast, 44 px controls, 2-column sheets on wide screens.
- Added: `Download .txt` (puzzle + answer key in plain text, fixed name `helpercove-puzzles-YYYYMMDD.txt`), `Print` (print stylesheet prints the sheets only), `Reset` on the word search, visible limits table and privacy/FAQ prose.
- Dropped: PDF output (live used vendored pdf-lib, ~300 KB, not appropriate for a single P0 file with no library; replaced by .txt and Print). Dropped ads, analytics, service worker, site header, JSON-LD and meta SEO tags.
- Hardened vs live: word line length cap 40 (MAX bound before regex), word box cap 20,000 chars, clue cap 160, title cap 60, regexes linear only.

## Self-check
- Static: P0 CSP meta present and exact; no external URL resources; `node --check` on the inline script PASS; no innerHTML/outerHTML/document.write/eval/new Function; no localStorage/sessionStorage/fetch/XHR/WebSocket; no Math.random (uses `crypto.getRandomValues`); 24 unique anchors; every function has a JSDoc header; all user-facing text in one MSG object.
- Big 5 inputs (empty, zero, negative, huge, malformed): PASS — empty word box, 20,001-char box, 41-letter word, 1-letter word, digit word, 32 words, block char in a grid row, blank filler letter, blank clue, empty grid, <img onerror> title and <b> clue all handled as text or errors.
- Smoke (headless Chromium on a temp copy outside the repo, file://): 44/44 checks passed — initial Animals puzzle 20/20 placed, regenerate differs, error messages, lowercase + chosen filler letter, fixed 12x12 grid, .txt download (fixed name, puzzle + answer key) for both tabs, crossword starters 6/8/6 slots valid, missing-clue and clear-grid errors, row clean, Escape blurs, theme toggle, [data-web-only] hidden on file://, no sideways scroll at 320/768, zero external requests, zero page/console errors.

## Notes
- [DECISION] Text download + print replaces PDF; it keeps a one-file P0 page with no vendored library and no network.
- [DECISION] Title limit tightened to 60 characters (matches the live input maxlength).
