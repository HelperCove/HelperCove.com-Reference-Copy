# Build report: image-to-text (P0, no AI)

- File: `src/image-to-text.html`; raw 63,911 B / gzip 18,769 B (stamped dist).
- Zones: Zone 1 receipt Y, Zone 2 markup+CSS Y, Zone 3 pure logic Y, Zone 4 DOM Y. Functions: 23 own + `_shared/image-io.js` (included via build, unchanged).
- CSP: P0 exact. Model(s): none. `downloadName` uses `HCImg.asciiBaseName` + `sanitizeFileName`.
- Features: honest reader/typist (not OCR). Open PNG/JPG/WebP (picker, drag-drop, clipboard paste, sample); zoom 0.5x-4x, pan, rotate 90°, grayscale, invert, contrast 50-200%, threshold 0-255; crop from preview pixels; text box with word/char count, Copy, Download .txt, Clear; links to `image-to-text-ai.html`.

> **Superseded by the `signs-1 refresh` section below (2026-12-25).** The old line numbers in this table are kept for history only. Use the refreshed lines.

| Tag | Lines |
|---|---|
| [LIMIT] | 254 (50 MB), 256 (64 MP), 384 (960x640 preview loop) |
| [SECURITY] | 338 (download name), 466 (textContent), 590 (HCImg signature/header check, stale load drop), 744 (clipboard) |
| [DECISION] | 391 (manual pixel loop, not ctx.filter), 689 (crop bakes view pixels) |
| [TODO-REVIEW] | none |
| [ASSUME] | none |

Features changed/dropped vs live tool: new tool (no live version). No OCR and no model, as required.

Self-check:
- CSP meta present and equal to P0; zero network (Playwright: 0 own requests after load, no page errors).
- No `innerHTML` (the word appears only in the "never innerHTML" note); user names and messages use textContent.
- Big 5 tried (Playwright, temp script): no file (Download .txt shows "no text to export"), 0-byte file ("empty"), corrupt file renamed `.png` ("not a supported image", old image kept), unicode/emoji file name shown as text with no injected element, huge image relies on HCImg 50 MB / 64 MP guards; aspect/crop, filters, zoom, word count, .txt download verified.
- Build script bug found (not fixed, per rules): `minify_html` in `scripts/build_and_stamp.py` strips `<!--.*?-->` across the whole body, including `<script>` bodies. A JS string holding `"<!--"` followed later by `"-->"` deletes the code between them. `image-to-text` has no such pair; `audio-to-text` escapes its SRT arrow to avoid it. See `audio-to-text-build.md`.
- Official spec: `DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_offline.spec.js` -> image-to-text P0 test PASS.

## signs-1 refresh (2026-12-25, design B "Signs")
- Dist now raw 67,952 B / gzip 20,151 B; sha256 351a545c4a73647645753762b029a3114a1488b2b191eb27692d788214159509. Zone 1 receipt and CSP line unchanged.
- Refreshed table lines: [LIMIT] 404; [SECURITY] 358, 486, 611, 765; [DECISION] 411, 710, 968; [TODO-REVIEW]/[ASSUME] none.
- Zone 4 additions: `[SEC:theme]` 951, `[SEC:web-only]` 998 (hides `[data-web-only]` and removes href on brand, band, nav and `a[data-home]`).
- `[DECISION]` checkerboard preview backdrop became flat `var(--bg)` (no tints/gradients); canvas wrapper class renamed `.canvas-wrap` to keep the shared `.stage` grid class (id `stage` kept).
