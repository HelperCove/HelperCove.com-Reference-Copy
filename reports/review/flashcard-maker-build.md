# flashcard-maker — Step 1 build report (Freebuff), batch-14, 2026-12-27

- File: `src/flashcard-maker.html` — 116,167 B raw / 31,541 B gzip, 2,124 lines. All 4 zones present: Zone 1 receipt L3, CSS L28-189, markup L193-371, Zone 3 pure engine L374-1079, Zone 4 controller L1080-2121.
- CSP: P0 exact (`connect-src 'none'`), one file, no external resources, no storage, no worker/wasm. Body `tool hue-text`, Design B "Signs" (`skip`, `themeBtn`, `.keep`, 2 closed footer `<details>`; `.keep`, brand and category links hidden on `file://`).
- 74 named functions, each with a JSDoc header. 26 unique `[SEC:]` anchors. One `MSG` object (107 keys, all used). `textContent` and DOM text nodes only.
- Ported from live `v1-site\FlashcardMaker` (`assets/core.js`, `assets/app.js`): Leitner boxes (1, 2, 4, 7, 15 days), `isDue` / `reviewCard` / `deckStats`, bulk parser (pipe `front | back`, CSV `front,back,hint,tag`, header skip, quoted fields), `toCsv` / `csvField`, typing compare (`normalizeAnswer`, `levenshtein`, `compareTyping`), multiple choice (`canMultipleChoice`, `buildChoices`), deck normalize / export / import, print pairing. UI: deck bar (select, new, rename, duplicate, delete), study panel (Flip / Multiple choice / Typing tabs, shuffle, restart, stats, keys), editor (add/edit, bulk preview + add, search, select, up/down, delete confirm, reset-progress confirm), Export JSON / Import JSON / Export CSV / Print, theme toggle.

## Tag table (line numbers in `src/flashcard-maker.html`)
| Tag | Lines |
|---|---|
| [SECURITY] | 698, 943, 957, 1027, 1116, 1696, 1715, 1736, 1766, 1838, 1942 |
| [LIMIT] | 378 (LIMITS block), 1766 |
| [DECISION] | 820, 1000, 1083, 1418, 1736, 1865 |
| [ASSUME] | 510, 557 |
| [PERF] | 847, 1566 |
| [TODO-REVIEW] | none |

## Changed vs live (plain words)
- No storage: decks and progress live in memory only (v2 rule), so a reload clears them; Export JSON / Import JSON is the backup path ([DECISION] L1083).
- Card images stay in memory as compressed data URLs (longest side 1,000 px, WebP with JPEG fallback) and travel inside the JSON backup instead of IndexedDB ids ([DECISION] L1000). Images are never uploaded.
- Flip shows one face at a time (no 3D animation) ([DECISION] L1418).
- Escape closes an open inline panel, edit or confirm; otherwise it flips the card back to the front ([DECISION] L1865).
- Limits in `LIMITS` (L378): 2,000 cards per deck, 20 decks, 5,000 chars front/back, 500 hint, 100 tag, 80 deck name, 200,000 bulk paste, 200 typed-answer chars, 5 MB picked image, 25 MB JSON backup, at most 4 multiple-choice options.
- Print uses the browser dialog; `window.print()` is inside a try/catch ([DECISION] L1736). CSV fields are exported as typed ([DECISION] L820). Progress is not in the JSON backup (live parity).
- Bulk parse errors are structured codes formatted by MSG in Zone 4, with the same wording as live ("Line N: ...").
- Dropped: ads/ad slots, site header and settings panel, service worker, JSON-LD/FAQ schema, related links, `window.FlashcardApp` global.

## Self-check (temp copy in `hc-scratch/sbx-flashcard-maker`; repo copy byte-identical)
- Static: `node --check` OK; CSP exact P0; no `innerHTML` / `eval` / `new Function` / `document.write` / storage / network sinks; only 2 https links in markup (Inspect Annotated Source, ledger); 74/74 functions have JSDoc.
- Engine parity vs live `assets/core.js`: 943 checks, 0 differences (dates, random ranges, shuffle, Leitner, deckStats, bulk cards/skipped/error lines, CSV, compareTyping, multiple choice, normalizeDeck, export/import text, pairPages). v2-only checks: limits, image data URL gate, bulk "long" code.
- Headless Chromium from `file://` with network off (`check.js`): 148/148 passed — first load, add/edit/delete/reorder/search, bulk pipe and CSV with error lines, Flip / Multiple choice / Typing (correct, wrong, close match), keyboard (Space, Enter, arrows, K, J, 1-4, Escape), deck new/rename/duplicate/delete, JSON and CSV downloads (names and content), JSON import (good, bad, image deck), image pick (PNG compressed, `.txt` rejected), print rows/sheets/paper, theme toggle, no sideways scroll at 320/768/1280 light and dark, contrast >= 4.5:1, 0 external requests, 0 page/console errors, 0 CSP violations.
- Not run: the repo gate (the router runs it), a real OS file picker, clipboard, print dialog, screen reader.
