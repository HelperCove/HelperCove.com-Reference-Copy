# pdf-redactor — Step 1 build report (Freebuff subagent, 2026-12-31)

- File: `src/pdf-redactor.html` — 2,023,840 bytes raw / 613,687 bytes gzip; 1,973 lines (main script starts line 391).
- Zones: Z1 receipt Y, Z2 CSS+markup Y, Z3 pure logic Y, Z4 DOM Y. 52 functions (all with JSDoc). 14 `[SEC:]` anchors (unique).
- CSP: P0 exact (measured with build_and_stamp.csp_in_head: P0 match). No network, no storage, no Worker/WASM, no AI.
- Inline engines (byte for byte from `C:\WEBSITES\PDFRedactor\assets\vendor`): PDF.js 3.11.174 `pdf.min.js` + `pdf.worker.min.js` (Apache-2.0, LICENSE.pdfjs.txt) and pdf-lib 1.17.1 `pdf-lib.min.js` (MIT, LICENSE.pdf-lib.md).

## Tag table

| Line | Tag | Text |
|---|---|---|
| 392 | [SEC:constants] | named limits and marker colour |
| 393 | [LIMIT] | 4500 px cap, 0.012 min box side, 120-char name, no page cap |
| 394 | [DECISION] | PDF.js worker script inlined; runs main-thread loopback (no blob Worker) |
| 395 | [DECISION] | disableFontFace + useSystemFonts (no font loads) |
| 396 | [ASSUME] | pdf.worker.min.js sets globalThis.pdfjsWorker before open |
| 425 | [SEC:messages] | MSG object with every user-facing string |
| 449 | [SEC:geometry] | clamp01, round6, normalizeRect, createBoxFromPoints, moveBox, resizeBox, percentToPixels, redactedFilename, formatBytes, isPdfHeader, summarizeBoxes |
| 661 | [SEC:controller] | `$` helper and controller state |
| 665 | [SEC:state] | `$` helper and controller state |
| 789 | [SEC:web-only] | hide site-only links on file:// |
| 802 | [SEC:file-load] | openFile / loadDocument / password card / sample |
| 803 | [SECURITY] | file type, size, header and password checks before engine |
| 1644 | [SEC:export] | exportPdf |
| 1645 | [SECURITY] | rasterise + opaque paint + updateMetadata:false + blob URL |
| 1646 | [DECISION] | zero boxes: button stays clickable, shows MSG.noBoxes |
| 1712 | [SEC:events-file] | file picker, drop zone, sample button |
| 1783 | [SEC:events-password] | unlock / Enter / cancel |
| 1806 | [SEC:events-editor] | toolbar, pages, zoom, mode, undo, clear, pages toggle, download, again |
| 1898 | [SEC:events-canvas] | pointer down/move/up/cancel, keydown |
| 1944 | [SEC:resize] | fit re-render on window resize |
| 1961 | [SEC:teardown] | pagehide destroys the document |

## Built vs spec

- All spec inputs/outputs built: drop zone + Select PDF + Try a sample (3-page synthetic PDF built in memory); inline password card (retry, cancel, field cleared); toolbar (Previous/Next, Page X of Y, Fit/100/150, Draw/Pan, Undo Last Box, Clear Page, Download); thumbnail sidebar with per-page box badge, collapsed at <=720 px; box select/move/4-handle resize/44 px hit areas/× badge/Delete/Backspace/Escape; progress dialog; done card with Verify hint and Redact Another File.
- Export: per page render at min(3.0, 4500/longest) scale, JP/JPEG 0.92, boxes painted #000 with outward floor/ceil rounding, new pdf-lib doc `create({updateMetadata:false})`, page size = original points, no text layer.
- Exact spec messages used (all in MSG). Sample built with pdf-lib standard fonts only.

## Self-check (Chromium via Playwright, temp scripts outside the repo)

- Spec table rows 1-8, 10: pass (pure functions evaluated in the page). Row 9 on 3-page fixture: 3 pages 612×792, text items 0 on every page, pixel inside box `#000000`, outside white; raw bytes: no /Producer, /Creator, /Info, "HelperCove", "pdf-lib".
- sensitive-3page.pdf: export contains no /Producer, /Creator, /Info or secret token text; pypdf: 3 pages, 0 text, metadata None.
- Password fixture (user pw secret123): wrong pw -> retry message, field cleared; correct pw -> opens, field cleared, card hidden; Cancel -> landing, editor hidden. No console errors.
- 50-page fixture: opened in ~3.5 s, export in ~2.0 s, 50 pages, sizes kept (360×240), metadata None, 50 thumbnails, no errors.
- Invalid inputs: wrong type, empty, no %PDF- header, damaged header -> each spec message. Zero-box download -> MSG.noBoxes.
- Interactions: draw, move, resize SE and NW, tiny drag ignored, badge delete, Delete key, undo, clear, pan drag adds no box, page switch keeps boxes, zoom 150 width 918 px, sidebar toggle.
- file:// offline load (network off): 0 requests, 0 console/page errors, 0 CSP violations; [data-web-only] hidden. 320/768/1280 px: no sideways scroll; theme toggles light/dark.
- Minified copy (build_and_stamp.minify_html called in a temp script, not run as a build): same export checks pass; P0 CSP survives minify.

## Decisions / notes for review

- [DECISION] Worker: a blob: Worker is blocked on file:// pages and needs P2; instead `pdf.worker.min.js` is inlined as a script, so PDF.js uses its built-in main-thread (loopback) handler. CSP stays P0; PDF parsing runs on the main thread (50-page open ~3.5 s).
- [DECISION] Fonts: `disableFontFace:true`, `useSystemFonts:true`, `isEvalSupported:false`, `useWorkerFetch:false`: no font files load, no eval.
- Note: PDF.js/pdf-lib internals contain their own `fetch`/string literals but no call is made (0 requests measured; connect-src 'none').
- [IMPROVE] For very large PDFs a P2 blob-worker variant would keep the UI smoother, but it would not work from a saved file:// copy.
