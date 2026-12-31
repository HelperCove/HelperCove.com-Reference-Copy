# pdf-annotator — Step 1 build report (Freebuff subagent, 2026-12-31)

- File: `src/pdf-annotator.html` — 2,054,865 bytes raw / 620 KB gzip (620,323 bytes); 2,693 lines (main script starts line 395).
- Zones: Z1 receipt Y, Z2 CSS+markup Y, Z3 pure logic Y, Z4 DOM Y. 80 functions (all with JSDoc). 19 unique `[SEC:]` anchors.
- CSP: exact P0 meta line from `src/template-master.html` (connect-src 'none'); measured 0 requests, 0 console/page errors, 0 CSP violations in Chromium from `file://`. No storage, no Worker, no WASM, no AI.
- Inline engines (byte for byte from `C:\WEBSITES\PDFRedactor\assets\vendor`, the size fallback named in the spec): PDF.js 3.11.174 `pdf.min.js` + `pdf.worker.min.js` (Apache-2.0, LICENSE.pdfjs.txt) and pdf-lib 1.17.1 `pdf-lib.min.js` (MIT, LICENSE.pdf-lib.md). The worker script is a normal script, so PDF.js uses its built-in main-thread (loopback) handler.

## Tag table

| Line | Tag | Text |
|---|---|---|
| 395 | ZONE 3 START | Pure logic engine |
| 396 | [SEC:constants] | named limits, colours, tool names, disclaimer |
| 397 | [LIMIT] | 250 MB cap, 100 MB / 300 page warning, 200-char text, 5000 annotations, 50 undo steps |
| 398 | [DECISION] | PDF.js 3.11.174 + pdf-lib 1.17.1 inlined as scripts; main-thread loopback; P0 kept |
| 399 | [ASSUME] | pdf.worker.min.js sets globalThis.pdfjsWorker before open |
| 443 | [SEC:messages] | MSG object with every user-facing string |
| 471 | [SEC:geometry] | clamp01, clampNum, round6, normalizeRotation, displayedSize, displayToPdfPoint/Vector, imagePlacement, viewToCanonicalPoint/Delta, viewRectToCanonical, selectionRectsToNormalized, annotationBounds, moveAnnotation, resizeBox, resizeAnnotation, squareBox, breakLongWord, wrapText, layoutTextBox, arrowheadPoints, typeLabel, shortQuote, describeAnnotation, largePdfWarning, pad2, formatStamp, exportFilename, listFilename, formatLocalDateTime, isPdfHeader, buildAnnotationListText |
| 1195 | [SEC:theme] | applyTheme, initTheme (memory only) |
| 1244 | [SEC:web-only] | hideWebOnlyOnFile |
| 1258 | [SEC:controller] | controller IIFE |
| 1260 | [SEC:state] | state vars and element lookups, TOOLS list |
| 1631 | [SEC:render] | drawBoxText, drawAnnotations, drawOne, overlay mappers, previewFromDrag, redrawOverlay, updatePageUi, renderPage, renderTextLayer, updateOverlayPointer |
| 1813 | [SEC:model] | findAnnotation, pushUndo, restorePage, undo, redo, addAnnotation, deleteSelected, selectAnnotation, refreshList |
| 2005 | [SEC:tools] | setTool, refreshColors, buildToolbar |
| 2084 | [SEC:selection] | evtViewPoint, hitTest, handleAt, onPointerDown/Move/Up/Cancel |
| 2278 | [SEC:events-text] | onTextMouseUp (selection to highlight) |
| 2308 | [SEC:export] | nextFrame, downloadBlob, exportPdf, exportList |
| 2413 | [SEC:file-load] | openFile, loadPdf, goToPage |
| 2523 | [SEC:thumbs] | renderThumbs |
| 2565 | [SEC:events-file] | file picker, drop zone, stroke width |
| 2597 | [SEC:events-editor] | page, zoom, rotate, pages, undo/redo, delete, apply text, export buttons |
| 2639 | [SEC:events-keys] | undo/redo/delete/Escape shortcuts |
| 2673 | [SEC:resize] | fit re-render on window resize |
| 2680 | [SEC:teardown] | pagehide destroys the document |

## Built vs spec

- All landing checks and exact messages: >250 MB, wrong type, empty, non-PDF header, password-protected, damaged; large-PDF warning sentence (100 MB / 300 pages) in the status line.
- Viewer: Previous/Next, "Page X of Y", zoom Fit width + 50..300%, temporary Rotate view 90°, optional Pages thumbnails (off by default), Undo/Redo per page.
- 12 tools: Select, Highlight, Underline, Strikeout, Sticky note, Pen, Line, Arrow, Rectangle, Ellipse, Text box, Date stamp; highlight palette (4) and ink palette (6); stroke width 1-8 (default 2); note/text input with Apply text; Delete selected.
- Text layer from `page.getTextContent()`; selection turns into rects via `selectionRectsToNormalized` + `viewRectToCanonical`; scanned pages (no text layer) say so and draw rectangles.
- Annotation list grouped by page; click a row selects the mark and goes to its page; describeAnnotation rules incl. " (drawn rectangle)" and stamp date.
- Export: required confirmation checkbox; flattened per-page transparent PNG overlay at up to 2x / 3200 px via `embedPng` + `page.drawImage(imagePlacement)`; `PDFDocument.load(bytes,{updateMetadata:false})`; progress "Building page X of Y…"; download names `helpercove-annotated-YYYYMMDD-HHMM.pdf` and `helpercove-annotations-YYYYMMDD-HHMM.txt`; toolbar and list disclaimer per spec.

## Self-check (Chromium via Playwright, temp scripts outside the repo)

- Spec rows 1-10 (pure helpers, evaluated in the page): pass.
- Row 11 (1-page 612x792 text PDF, yellow highlight over "Hello world…", rectangle, note, line, arrow, ellipse, pen, text box, stamp): export has 1 page at 612x792; reopens with the text intact; yellow highlight pixels present on the page; no "HelperCove" in the PDF bytes or the list text; page count, size and annotation list content pass.
- Row 12 (export unticked): exact message, no download.
- Rotated page fixture (`/Rotate 90`): displays landscape; mark drawn in the view sits at canonical x 0.10-0.30, y 0.20-0.40 after export, with view rotation 90 applied during export; `/Rotate 90` and 612x792 kept; ink band measured 0.099-0.300 x, 0.200-0.399 y.
- Undo/redo, tool list (12), colour swatches, thumbnails, rotate view, 320/768/1280 px no sideways scroll, 0 network requests, 0 page errors: pass.
- Not run: repo gate (`build_and_stamp.py`, Playwright gate suite), contrast measurement, Firefox/WebKit, very large PDFs.
## Decisions / notes for review

- [DECISION] Engine choice: used the spec's size fallback (PDF.js 3.11.174 legacy build + its worker as a normal script) instead of PDF.js 6.5.438 ESM + Blob Worker, so the page stays exact P0 and works from a saved `file://` copy. Raw 2.05 MB / gzip 620 KB.
- [DECISION] View rotation: PDF.js viewport rotation = page `/Rotate` + temporary view rotation; canonical annotations are the displayed page at view rotation 0, which matches export `imagePlacement` with the page's own rotation.
- [FIX during build] First rotated-page test showed `rotation: 0` overrode the page `/Rotate`; changed base viewport to use the page rotation, then retested (ink band lands on the canonical box).
- [ASSUME] Text layer spans use the system sans font (no PDF fonts loaded; `disableFontFace: true`, `useSystemFonts: true`), so selection boxes follow the browser font metrics, not the embedded PDF font.
- [LIMIT] Export embeds one PNG overlay per annotated page; pages without annotations are copied untouched. Original text stays under the overlay (flattened marks are pixels, as the spec says).
