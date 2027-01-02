# bingo-card-maker — build report (batch-40, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/bingo-card-maker.html` — 1 file, 1,599 lines, 605,169 B raw / 232,971 B gzip. `pdf-lib` 1.17.1 (MIT, 525,099 B) is inlined unmodified in one vendor `<script data-vendor="pdf-lib">`; own code is about 80 KB.
- **Zones:** Y — Zone 1 receipt (L1-23), Zone 2 CSS (L35-238) + markup (L241-558), Zone 3 logic (L562-1218), vendor library block, Zone 4 DOM controller (L1223-1592).
- **Functions:** 50 named own functions (plus the inline `widthOf` arrow inside `buildBingoPdf`); every named function has a JSDoc header.
- **`[SEC:]` anchors:** 15, all unique, one per block (largest block is buildBingoPdf, ~190 lines — see [DECISION] notes).
- **CSP:** P0 exact meta (L31): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no worker/wasm.
- **Shell:** Design B "Signs" from `template-master.html` (band, workspace, `.keep`, prose, footer ledger link + 2 closed `<details>`), `body class="tool hue-text"`, light + dark themes. No ad slots.
- **Vendored block:** `pdf-lib` 1.17.1 (MIT + bundled Apache-2.0 TypeScript helper notice) with licence text in `<script type="text/plain" id="license-notices">`. No other library.

## Anchor index

constants 298 · messages 331 · parse-words 377 · entries 404 · validate 442 · random 483 · text-width 623 · layout 749 · serialize 801 · files 887 · pdf-builder 930 · state 1135 · theme 1519 · web-only 1554 · events 1567

## Risk tags

| Tag | Lines | Where |
|---|---|---|
| `[LIMIT]` | 299 | `[SEC:constants]` MAX_ENTRIES 75, MAX_CARDS 100, ENTRY_LEN 60, TITLE_LEN 60, CARD_RETRIES 200 |
| `[SECURITY]` | 378 | `[SEC:parse-words]` user text trimmed, clipped, kept as plain strings |
| `[SECURITY]` | 802 | `[SEC:serialize]` untrusted JSON parsed with JSON.parse and shape-checked |
| `[SECURITY]` | 931 | `[SEC:pdf-builder]` PDF text filtered to WinAnsi-safe characters |
| `[LIMIT]` | 1124 | `MAX_JSON_BYTES` 2 MB JSON import cap |
| `[DECISION]` | 1136 | `[SEC:state]` memory only; v1 localStorage autosave dropped; Save JSON only |
| `[SECURITY]` | 1409 | `downloadBlob` local Blob URL revoked after 2 s |
| `[SECURITY]` | 1467 | `loadJsonFile` 2 MB cap, plain text read, shape check |
| `[TODO-REVIEW]` | none | none open |
| `[ASSUME]` | none | none open |

## What was built vs the spec

- Kept: title (≤ 60), word or numbers 1–75 mode, sample list of 40 words, trim/collapse/dedupe case-insensitively/first spelling/60-char clip/75-entry cap, grid 3/4/5 with free center, 1–100 cards, 1/2/4 cards per page, Generate, Print / Save as PDF, Download PDF, Save JSON, Load JSON, Reset.
- Engine functions match the spec names: `parseWordList`, `numberEntries`, `entriesFor`, `neededFor`, `validateSettings`, `randInt` (crypto.getRandomValues + rejection sampling, injectable RNG), `shuffle` (Fisher–Yates), `generateCards` (unique keys, bounded retries, calling list), `fitCellText`, `fitTitle`, `wrapToWidth`, `layoutBingo` (500/300/256 pt boxes, US Letter 612×792, calling-list page), `exportJson`, `importJson`, `fileDateStamp`, `pdfFileName`, `buildBingoPdf`.
- PDF: card pages plus final `Calling list` page (4 columns, sequence numbers, shrink/wrap fit); footer has only the disclaimer and `Page X of Y`; real Helvetica metrics guard every line before drawing; no site name/logo.
- Preview: screen sheets use the same layout geometry scaled by CSS transform to the panel width; print copy (`#print-root`) prints at full Letter size; calling list also shown as chips.
- Changed/dropped vs v1: no localStorage (memory only); no online caller/multiplayer/audio (as spec); preview is DOM-based, not canvas.

## Self-check (all run on a temp script outside the repo)

- `node --check` equivalent: extracted Zone 3 + Zone 4 scripts parse cleanly (`new Function` OK); vendor script parses cleanly.
- Node tests of the pure engine: 35/35 assertions PASS — spec cases 1–14 (`parseWordList` 75/60 caps, `neededFor` 8/15/24/25, too-few error "needs 24 entries, 20 given", validation errors for grid/per-page/count, 100 cards unique with FREE at index 12, 4×4 FREE at index 5, layout page counts 5/26/2, boxes inside page and not overlapping, calling page 4 columns/75 entries, literal `<b>&</b>`/`<script>` text, file names on 2026-12-31, JSON round trip + invalid JSON/missing settings rejected).
- Playwright file:// run on `src/bingo-card-maker.html`: 0 page errors, 0 console errors, 0 external requests; default load shows 4 sheets, 200 cells, 8 FREE cells, "8 unique cards (no duplicate arrangements).", 40 calling chips, 2 closed footer details, site-only blocks hidden; 320 px scrollWidth = innerWidth 320; theme toggles to dark. Error path: 20 entries + 5×5 free shows "This card needs 24 entries, 20 given." and keeps the old preview. Numbers mode hides words, 4×4 without free, 4 cards at 4/page gave 1 sheet, 64 cells, 0 FREE, 75 chips.
- PDF download via the real button (`file://`): download name `helpercove-bingo-20270101.pdf` (local date), 5,078 B, header `%PDF-`, loaded with pdf-lib in Node: 2 pages, 612 × 792 pt (4 cards at 4/page + 1 calling page).
- Static scan of own code: no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`, `alert/confirm/prompt`, storage, cookie, network sink; `Math.random` only inside the unmodified pdf-lib vendor block (unused `addRandomSuffix`).
- Not run: print dialog preview, scanning the printed page, full 100-card PDF visual check, Firefox/Safari.

## Decisions / notes for review

- `[DECISION]` Screen preview scales the 612×792 sheet with `transform: scale()` so text is real DOM text (textContent only) and stays truthful to the PDF geometry; print uses a separate unscaled copy in `#print-root`.
- `[DECISION]` Pure text-fit helpers use a small character width table (Helvetica-like); the PDF builder passes real `PDFFont.widthOfTextAtSize` as `widthFn` and shrinks any line that still exceeds its box, so the pure functions stay testable in Node.
- `[DECISION]` `buildBingoPdf` is one ~190-line function (all drawing in one place); inner steps are commented; it is the only [SEC:pdf-builder] block.
- `[DECISION]` `winAnsiSafe` maps characters outside WinAnsi (emoji etc.) to `?` because pdf-lib StandardFonts refuse them; preview keeps the original text.
- `[DECISION]` `generateCards` returns `{ok:false,error}` on invalid settings; after 200 retries per card it allows a duplicate and `unique` becomes false (reported in the result line).
