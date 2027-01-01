# PDF to PowerPoint — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/pdf-to-powerpoint.html` — 1,701 lines, 4,879,555 bytes raw / 2,379,477 bytes gzip. Gate-minified copy: 4,846,115 bytes raw / 2,370,786 bytes gzip (budget: <= 10 MB / <= 3 MB).
- Zones: all 4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller).
- Functions: 59 named functions (16 in Zone 3, 41 in Zone 4) + 1 class `InlineBinaryDataFactory` (constructor, fetch, destroy) + 2 init IIFEs (`initTheme`, `hideWebOnlyOnFile`); 60 JSDoc blocks, JSDoc on every function.
- Anchors: 34 unique `[SEC:]` anchors: constants 445, messages 477, format 524, parse-range 580, layout 621, placement 639, render-scale 659, estimate 677, deck-limit 693, validate-pdf 713, names 733, notes 757, notes-join 775, controller 812, state 824, engine-boot 859, engine-data 887, doc 964, file-load 1003, limit 1093, result 1155, thumbnails 1173, download 1228, render-queue 1251, cancel 1361, reset 1376, events-file 1410, events-mode 1481, events-options 1515, events-run 1525, events-download 1540, init 1595, theme 1642, web-only 1691.
- CSP: exact P2 line (`connect-src 'none'; worker-src blob:; media-src blob:`). No network, no storage, no AI, no model.
- Design B "Signs": `body class="tool hue-text"`, category band (link to `pdf-tools.html`, "PDF and documents"), workspace cards, `.keep` (Download + Inspect Annotated Source), prose with 3 FAQ `<details>`, footer with ledger link and 2 closed `<details>`. Light/dark from the template tokens only.

## Tag table (line numbers)
| Tag | Line | Note |
| --- | --- | --- |
| `[SEC:constants]` | 445 | named limits and defaults |
| `[LIMIT]` | 446 | `LIMITS`: 150 MB file, 100 pages/deck, 40 pages + 60 MB warning, DPI 24-400, 4096 px side, JPEG 0.82, 0.22 B/px + 20,000 B per page, slide 10 in / 13.333 x 7.5 / 10 x 7.5, 6 thumbs at 120 px, engine wait 5000 ms |
| `[DECISION]` | 469, 473 | defaults (All pages, 144 DPI, Match aspect, notes on); download name `helpercove-slides-YYYYMMDD.pptx` |
| `[ASSUME]` | 471 | fixed deck title `HelperCove PDF to PowerPoint`; the file name goes only in the deck subject |
| `[SEC:messages]` | 477 | one `MSG` object holds all user text |
| `[SEC:parse-range]` | 580 | `parsePageRange(input, total)` |
| `[SEC:layout]` | 621 | `slideLayout(option, pageW, pageH)` |
| `[SEC:placement]` | 639 | `imagePlacement(pageW, pageH, slideW, slideH, fitMode)` |
| `[SEC:render-scale]` | 659 | `renderScale(pageW, pageH, dpi)` |
| `[SEC:estimate]` | 677 | `estimateDeckBytes(width, height, pageCount)` |
| `[SEC:deck-limit]` | 693 | `deckLimit(pageCount, estBytes)` |
| `[SEC:validate-pdf]` / `[SECURITY]` | 713 / 714 | size + `%PDF-` header check before parsing |
| `[SEC:names]` | 733 | `dateStamp`, `deckFilename` |
| `[SEC:notes]` / `[SEC:notes-join]` | 757 / 775 | `cleanNotes`, `joinTextItems`, `notesForPage` |
| `[SEC:state]` / `[DECISION]` | 824 / 825 | memory only; no storage, no cookies |
| `[SEC:engine-boot]` | 859 | blob worker URL, waits for the module, factory class |
| `[SEC:engine-data]` / `[SECURITY]` | 887 / 888 | `InlineBinaryDataFactory`: inlined fonts/CMaps only, never a URL |
| `[SEC:doc]` | 964 | `closeDoc`, `getPageSize` (cached, rotation included) |
| `[SEC:file-load]` / `[SECURITY]` / `[DECISION]` | 1003 / 1004 / 1062 | `handleFile`; local read only; `getDocument` options (`isEvalSupported:false`, `useWasm:false`, data copy) |
| `[SEC:limit]` | 1093 | `selectedPages`, `updateLimit` (estimate / warning / error line; Convert off on error) |
| `[SEC:result]`, `[SEC:thumbnails]`, `[SEC:download]` | 1155, 1173, 1228 | result clear, thumb canvases, blob download |
| `[SEC:render-queue]` / `[PERF]` | 1251 / 1252 | `convert`: one page at a time, white fill, JPEG 0.82, canvas freed per page |
| `[SEC:cancel]`, `[SEC:reset]` | 1361, 1376 | `requestCancel` (cancels the render task), `resetAll` |
| `[SEC:events-*]` | 1410-1540 | file/drop, mode, options, run, download handlers |
| `[SEC:init]`, `[SEC:theme]`, `[SEC:web-only]` | 1595, 1642, 1691 | init + listeners, template theme toggle, saved-copy hiding |
| `[TODO-REVIEW]` | — | none |

## Built vs the spec
- Inlined libraries (single file, no CDN, no fetch): `pdfjs-dist 6.5.438` (`pdf.min.mjs` as an inline module, export list written as `window.pdfjsLib = {...}`) + worker source in `#pdfjs-worker-src` started as a blob: worker; 14 standard font files and 168 CMaps as base64 JSON blocks served through `BinaryDataFactory`; `pptxgenjs 4.0.1` bundle (JSZip included). Licence notes kept in comments.
- Inputs and defaults: one PDF (picker or drop, 150 MB limit), pages All/Range (field `1-3` disabled, placeholder `e.g. 1-5,8`), quality 96/144/200 DPI (default 144), slide size match / 16:9 fit / 16:9 stretch / 4:3 fit / 4:3 stretch (default match), notes checkbox on. Buttons: Convert, Cancel, Download again, Reset.
- Outputs: top notice + top FAQ + notes marker line ("slides are images, not editable; no OCR, no AI"); estimate/warning/cap line; progress bar 0-100; status line with slide count and size; thumbnail row of the first 6 slides (small canvases) with a note; `helpercove-slides-YYYYMMDD.pptx` via `pptx.write({ outputType: "blob" })`; deck title `HelperCove PDF to PowerPoint`, subject = source file name; slides white with one JPEG image, optional notes.
- Test cases run (Node on Zone 3 + Chromium on the page): T1 `1-5,8` -> `[1,2,3,4,5,8]`; T2 `8,1-3,3` -> `[1,2,3,8]`; T3 all 6 messages match (plus `0-0`, `3-5` on 4 pages); T4 match 612x792 -> 7.7273 x 10, 792x612 -> 10 x 7.7273; T5 fit -> 5.7955 x 7.5 at x 3.7688, y 0 (checked in the slide XML: 3446191 / 0 / 5299405 / 6858000 EMU); T6 stretch -> 13.333 x 7.5 at 0,0; T7 96/144/200 DPI -> 816x1056 / 1224x1584 / 1700x2200, estimate 446,540 bytes -> "436 KB"; T8 45 pages at 144 DPI -> large-deck warning, Convert enabled; T9 101 pages -> cap error, Convert disabled; T10 3-page text PDF -> 3 slides, 1 JPEG each, notes = page text + marker line; T11 scanned 2-page PDF -> notes "No selectable text was found on this page..." + marker; T12 Cancel after page 1 of 10 -> no download, status idle, next convert builds 10 slides; T13 `.txt` / empty -> inline messages. Also exercised: Download again, thumbnails cap 6, reset, theme toggle, 320/768 px no sideways scroll, 0 requests, 0 console errors.

## Self-check done
- Extracted Zone 3 run in Node: 39 checks, all pass; `node --check` on Zone 3 OK.
- Chromium (Playwright) on the page from `file://`: 59 checks, all pass; no page errors, no CSP violations, no network requests. Same flow on the gate-minified copy: 3 slides, 0 errors, 0 requests. PPTX files opened with Python `zipfile`: slide count, slide size, image offsets, JPEG media, notes text, title and subject all match.
- Gate transform simulated in Python (no dist write): CSP survives minify, `minify_html` output parses (`node --check` on the bare script, the module and the worker), sizes within budget.
- `scripts/test_T42_accessibility.py`: 175 pages, 0 failing. `scripts/test_T53_escape_guard.py`: 175 pages, 0 failing. No `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, storage or `window.fetch` in the page code.
- Not run: password-protected PDF (no encrypted fixture made; `onPassword` destroys the task and shows the unlock message), a 60 MB+ deck warning by size, a JPX (JPEG 2000) image page.

## Decisions and notes
- [DECISION] Worker source edits for a classic blob worker: the trailing `export{WorkerMessageHandler};` is removed and the two `import.meta.url` uses (Emscripten wasm helpers JBig2 / OpenJPEG) become `self.location.href`; `useWasm:false` means those helpers never run. `pdf.min.mjs` keeps its one `import.meta` (NodeCanvasFactory, never called in a browser).
- [DECISION] One `<script>` string literal in the PptxGenJS bundle (`<script>document.F=Object...`, a core-js fallback for old IE) has its `s` written as `\x73` so the site minifier's `<script>` regex does not match inside the library text. Behaviour is the same in modern browsers.
- [DECISION] Font and CMap data live in two `application/json` blocks and are parsed on first use; this keeps page load fast. WASM image decoders (JPX) and ICC profiles are not inlined, so a page that needs JPEG 2000 will show the page render error naming that page.
- [DECISION] All slides use the size computed from the first selected page; other pages are fit or stretched into that size (spec `slideLayout(option, pageW, pageH)` takes one page).
- [ASSUME] `onPassword` cancels the loading task (no decryption allowed); the exact rejection name may differ, so the flag `needPassword` decides the message.
- [DECISION] The message for a page that fails to render and the engine-missing message are named in `MSG`; the spec gave no exact text for them.
- [IMPROVE] Large decks rebuild the deck in one pass; a progress cancel is honoured between pages and cancels the current page render.
