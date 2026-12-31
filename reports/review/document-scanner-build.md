# document-scanner — Step 1 build report (Freebuff subagent, 2026-12-31)

- File: `src/document-scanner.html` — 1,917 lines; 622,562 B raw / 236,254 B gzip. Own script: 74,109 B (Zones 3+4, 75 named functions with JSDoc). Inline pdf-lib 1.17.1: `pdf-lib.min.js` (525,099 B, MIT `LICENSE.md`), copied byte for byte from `C:\WEBSITES\DocumentScanner\assets\vendor\pdf-lib\`.
- Zones: 4/4 Y. `[SEC:]` anchors: 22 (unique). CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). No network, storage, worker, wasm, AI or external fonts.
- Shell: Design B "Signs"; body `tool hue-text`; band link `pdf-tools.html` "PDF and documents" (doc-16 group, same as sibling PDF pages); save row, keep box, fun fact, support note, footer and 2 closed details as the template. Title and meta description from the spec.

## Features built vs the spec

- Add pages: Upload images (JPG/PNG/WebP, max 20 MB each, max 20 pages; non-images, big files and extra files each get one message) or Take photo (getUserMedia rear camera; tracks stop on Close, capture, reset, pagehide and hidden tab; denied/unavailable shows the fallback message).
- Per page: 4 draggable corner handles (44 px buttons, pointer capture, clamped to the image, 0.1 px rounding), Auto-detect edges (best-effort, null note), Reset crop (4% inset), Rotate left/right, Filter Original / Auto Color (default) / Grayscale / Black & White; reorder up/down, delete; thumbnails; page summary "N of 20 pages…".
- Export: Page size Fit to image (default) / A4 / US Letter; Download PDF (`helpercove-scan.pdf`, pages in list order, JPEG 0.92 on white, pdf-lib `embedJpg`); Download page JPG (`helpercove-scan-page-N.jpg`); progress status, Cancel after the current page, export blocked while any page shows "Adjust the corners"; Reset is a two-click confirm (4 s window), Escape triggers it outside form fields.
- Engine: exact spec constants and formulas — corner order by angle around centroid, quad rules (2 px gap, 1% area, bounds, bow-tie), W/H formula with 2,400 px cap, 8x8 homography by Gauss-Jordan with partial pivoting, bilinear sampling, BT.601 luma, B&W >= 160, Auto Color 0.5%/99.5% clip + 1.1 contrast, Fit <= 842 pt / A4 595.28x841.89 / Letter 612x792 with 24 pt margin centered, auto-detect corner-average heuristic. All v1 spec messages kept word for word in `MSG`.

## Tag table

| Line | Tag | Text |
|---|---|---|
| 315-318 | [LIMIT] | 20 pages; 20 MB per image; 2,400 px warped long edge; 2,200 px edit copy |
| 332-337 | [ASSUME] | Auto Color clip 0.5/99.5 and contrast 1.1; auto-detect diff 90, min 20 points, min 2% area (from v1) |
| 339 | [DECISION] | Two-click Reset and fixed B&W threshold 160 kept as in the spec |
| 400 | [DECISION] | `fmt`/`plural` helpers instead of a template library; all text in `MSG` |
| 697 | [PERF] | Warp output at most 2400 x 2400 px, one RGBA buffer |
| 873 | [PERF] | Auto-detect samples at most about 300 x 300 points |
| 895 | [SECURITY] | Only engine JPEG bytes and numbers enter pdf-lib; no user text reaches the PDF writer |
| 974 | [SECURITY] | All DOM output via `textContent` and `removeChild`; no markup strings |
| 1080 | [SECURITY] | Blob object URLs revoked after the click |
| 1173 | [SECURITY] | File type/size checked before decode; object URLs revoked on load and error |
| 1208 | [SECURITY] | Uploads checked by MIME type and byte size; page count capped before decode |
| 1693 | [PERF] | Yield to the UI thread between pages so status and Cancel stay responsive |

No `[TODO-REVIEW]` left open. `[SEC:]` anchor table: 312 constants · 341 messages · 402 helpers-text · 427 geometry · 559 perspective · 708 filters · 828 pages · 894 pdf-export · 921 engine-api · 937 controller · 949 dom-refs · 961 state · 973 helpers-dom · 1100 page-model · 1246 camera · 1315 render-list · 1424 render-editor · 1546 page-actions · 1638 export · 1746 events · 1853 theme · 1901 web-only.

## Self-check (temp copy outside the repo; Playwright Chromium on the repo's `file://` page)

- `node --check` of the main script: OK. Engine checks in the page: 12/12 pass — constants/default corners, corner order, identity + trapezoid homography (±1e-6), destination size (2400 x 1800), luma 76/150/29, threshold 159/160, degenerate quad message, Fit/A4/Letter geometry, identity warp pixel match, auto-detect on a synthetic bright page, 3-page `buildPdf` (414 x 310 -> A4 595.28, Fit 400, Letter 612; 3,919 B) and its three error messages.
- UI smoke file://: 0 network requests, 0 console errors, 0 page errors; web-only links hidden and brand/category href removed; non-image rejected with the message; upload adds a page with Auto Color preview; filter switch reprocesses; Download PDF saves `helpercove-scan.pdf` (1 page, Fit size <= 842 pt, parsed with pdf-lib) and status shows "PDF downloaded: 1 page at fit to image."; page JPG name; theme toggle dark/light; Reset arms then clears; no sideways scroll at 320/768/1280 px.
- Not run here: camera capture (no camera in headless), full Big 5 gate suite, dist stamp/size manifest, contrast measurement, Firefox/WebKit. Size, CSP and Redesign columns stay UNVERIFIED until the router runs the gate.

## `[DECISION]` / `[IMPROVE]` notes

- `[DECISION]` Camera stays under the P0 CSP as the spec requires. The video uses a MediaStream `srcObject` (no URL load); if a browser blocks it, `startCamera` catches the failure and shows the upload fallback message.
- `[DECISION]` The header "Runs right in your browser…" strip and the "You can even turn off your Wi-Fi" line do not claim "0 requests" for the camera path; nothing is sent anywhere.
- `[DECISION]` `buildPdf` error order follows the v1 engine: library check, empty list, then per-page size check.
- `[IMPROVE]` None. No OCR (out of scope per spec).
