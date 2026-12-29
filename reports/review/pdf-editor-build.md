# pdf-editor rebuild (Wave 2 item 7) — build report

- File: `src/pdf-editor.html` — 197,486 B raw source (was 195,892 B). Zones 1-4 present; 28 unique `[SEC:]` anchors; every function has a JSDoc header; one MSG object.
- CSP meta unchanged: exact P0 (`connect-src 'none'`). P0-safe: no worker, wasm, storage or network API added.

## What changed
1. **Whiteout as a real page overlay — verified, already wired, now tested and reworded.** The export path (`[SEC:overlay-stream]` + `[SEC:export]`) appends a content stream to each page that draws `1 1 1 rg ... re f` for every whiteout. A fresh end-to-end test (below) confirms the white rect lands in the exported page content, covers the text in every rotation (0/90/180/270), and the exported PDF renders white there. On-page copy, tool hint, mini-hint and the `[DECISION]` note now say this plainly: saved as a real white overlay in the exported PDF; it does not erase the text underneath.
2. **Preview uses HCRender's `notices` better.** `doRenderStage` now shows a persistent `#previewNotice` caption under the preview bar (new MSG string `previewSkipped`) when HCRender reports skipped content (image decode/budget, nested forms, long or damaged content), clears it on clean/blank pages, and keeps the short status line.
3. **Preview colour matches export.** `drawOps` now resolves op colours through `pdfColor()` (same helper as export), so an invalid/missing colour previews black like the exported stream instead of inheriting the previous fill style.
4. **Multi-line text overlay.** `#textEditor` is now a `<textarea rows="2">`; preview metrics and export already split `\r?\n` into lines. Tool hint and placeholder mention Enter for a new line.
5. _shared/pdf-core.js and _shared/pdf-render.js were not edited (not owned here).

## Risk tags (key lines)
- `[SECURITY]` `drawOps` (canvas preview, clamped numbers only / textContent), `buildOverlayStream` (only clamped numbers + WinAnsi-encoded strings written to PDF syntax).
- `[LIMIT]` overlay canvas 4096 px / 16 MP; text 2,000 chars/box; 200 pages; 150 MB source; output 1 GB cap.

## Checks run (Chromium 1.66, inlined temp copy outside the repo, `file://`)
- `node --check` on the page script: OK.
- `hc-scratch/pdf_editor_test.mjs`: 2-page text PDF -> whiteout, text, rect, ellipse, highlight, line, freehand, image placed via the real UI; export downloaded; output parsed with HCPdf: page 1 content has whiteout `re f`, the added text, stroke ops and `/HCIm1 Do`; HCRender render of the output is white where the whiteout covers the text; 0 console/page errors; no horizontal overflow at 320 px light, 768 px dark, 1280 px dark. 11/11 PASS.
- `hc-scratch/pdf_editor_rotate_test.mjs`: black-page PDF rotated 0/90/180/270; whiteout dragged at a display rect; exported page renders white inside that rect and black outside. 8/8 PASS.
- `hc-scratch/pdf_editor_notice_test.mjs`: broken DCT image page shows `#previewNotice` ("Preview note: ..."); clean page hides it; two-line text overlay exports both `(Line one) Tj` and `(Line two) Tj`. 5/5 PASS.
- Trust-copy and footer markers from v2.0.0 kept (band trust, save row, drop-trust, boundary, fun-fact, support-note, signoff, ► summaries).

## Left undone / limits
- Preview is still approximate: shading, patterns, Type 3 fonts, soft masks, inline images and exotic colour spaces are skipped by the shared HCRender (on-page text says so).
- Whiteout covers content in every viewer but the underlying text keeps existing in the file (stated on the page; true redaction needs a redaction tool).
- Not run here: build/stamp/gate (main agent), Firefox/Safari, 768 px light / 320 px dark combos.
