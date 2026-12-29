# sign-pdf — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-27)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE)
File: `src/sign-pdf.html` — 2,420,037 B raw / 768,141 B gzip (3,143 lines). CSP profile: **P2** (exact P2 line from template-master).
Zones: 1 receipt Y · 2 CSS+markup Y · 3 pure engine Y · 4 DOM controller Y. Named functions: 93; JSDoc blocks: 99; `[SEC:]` anchors: 41 (all unique).
Layout: Zone 1 L1-21 · CSS L25-200 · markup L202-462 · pdf-lib 1.17.1 UMD L464-480 · PDF.js worker source text L483-512 · PDF.js main L515-545 · own JS (Zones 3-4) L548-3142.

## Vendored engines (inlined, unmodified except the ESM to classic wrappers)
- pdf-lib 1.17.1 (MIT, `pdf-lib.min.js` UMD → `window.PDFLib`), L464-480.
- PDF.js 6.5.438 (Apache-2.0): main L515-545 (trailing `export{...}` changed to `globalThis.pdfjsLib={...}`, `import.meta.url` → `location.href` in a Node-only branch); worker L483-512 (trailing `export` removed, `import.meta.url` → `location.href` in the optional WASM loaders), started from a `blob:` URL as a classic Worker and passed through `GlobalWorkerOptions.workerPort`.
- Not inlined (see [DECISION] L1640-1641): PDF.js CMaps (1.5 MB), standard font files (0.8 MB), optional WASM decoders (1.4 MB), the renderer worker. System fonts are used (`useSystemFonts: true`); nothing can be fetched (`connect-src 'none'`).

## Tag table (line numbers in src/sign-pdf.html)
| Tag | Lines |
|---|---|
| `[SECURITY]` | L1639 (PDF open), L2509 (PDF export), L2744 (signature upload) |
| `[LIMIT]` | L558 (LIMITS object), L1638 (PDF 250 MB / 100 MB), L2745 (signature image 8 MB / 24 MP / 1600 px) |
| `[DECISION]` | L591, L593, L596 (zoom / ink / system fonts), L1022 (worker as blob:), L1070 (pdf-lib UMD), L1094 (profile memory only), L1640, L1641 (no cMaps/fonts/wasm; no eval), L2510 (updateMetadata false), L2825 (profile storage) |
| `[PERF]` | L891, L918 (RGBA passes), L1826 (serialized page render) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |
| `[FALLBACK]` | none tagged; a missing worker shows `MSG.status.engineFailed` at L1670 |

## [SEC:] anchors (41, all unique; first line each)
constants L557 · messages L613 · pure-format L706 · pure-geometry L771 · pure-bytes L866 · pure-image L890 · pure-item-text L948 · pure-summary L976 · engine-boot L1021 · state L1069 · dom-helpers L1102 · history L1181 · font-measure L1261 · sig-image L1300 · sig-pad L1417 · profile L1524 · file-load L1603 · viewer L1725 · tool-select L1870 · item-layout L1887 · item-el L1924 · place L2120 · gestures L2230 · item-actions L2354 · export-png L2459 · export-pdf L2508 · export-summary L2585 · events-file L2604 · events-tools L2644 · events-sig-tabs L2665 · events-draw L2689 · events-typed L2714 · events-upload L2743 · events-profile L2824 · events-props L2867 · events-viewer L2962 · events-keys L3004 · undo-debounce L3032 · init L3050 · theme L3077 · web-only L3126.
Sub-handlers tagged in the same block: sig-pad L1435/L1453 · place L2172 · gestures L2231/L2317 · item-actions L2355. `[SEC:theme]` and `[SEC:web-only]` follow the template.

## Features (live tool → this page)
Kept: open PDF by picker or drag/drop (one PDF; 100 MB warn, 250 MB refuse; password/corrupt messages); lazy multi-page viewer with zoom steps, fit width, rotation-aware overlays; draw/type/upload signature with white removal, auto trim, system fonts, black/blue ink; place signature, initials, text, date, checkmark, X mark; drag, corner resize, rotate handle (Shift 15°), properties panel (text, quick fills, font, size, color, bold), rotate ±15°, duplicate, delete; keyboard (arrows, R ] [, Delete, F2/Enter, Escape, Ctrl/Cmd+Z/Y); placed-items list with jump/remove; undo/redo; export flattened PDF via pdf-lib (`updateMetadata: false`, crop boxes and /Rotate 90/180/270 mapped); plain-text summary; honest e-sign note.
Changed / dropped (on purpose): signer profile save, load and clear now live in page memory only (no localStorage, no storage); the Signature and Profile panels and the FAQ are plain sections (page has exactly the two closed footer `<details>`); ads, shared header/footer, service worker, JSON-LD and the old `index.html` links removed; PDF.js CMaps/standard fonts/WASM decoders and the renderer worker are not inlined; PDFs that need CMaps or JPEG2000/JBIG2 images may show missing text/images; PDF JavaScript actions are not run.
Verified by reading vs the live copy: all live element ids and data-* hooks are kept (plus template ids `themeBtn`, `themeLabel`).

## Self-check (temp copies outside the repo; Chromium via Playwright, offline context, file://)
- `node --check`: own JS, pdf-lib block, converted PDF.js main and worker all OK.
- 41/41 Playwright checks passed: exact P2 CSP; 1 H1; 2 closed `<details>`; 6 zone markers; own JS has no innerHTML/outerHTML/document.write/eval/new Function and no storage/cookie use; pdf-lib and pdfjsLib globals load; 0 outside requests, 0 page errors, 0 console errors, 0 CSP violations; saved file:// copy hides `[data-web-only]` and clears brand/category hrefs.
- Real flow on a generated 2-page PDF: open + render via the blob worker; place text, typed signature and checkmark (3 items); profile save/load/clear (localStorage.length and sessionStorage.length stay 0); export downloads `helpercove-signed-YYYYMMDD-HHMM.pdf` (bigger than the input, no "HelperCove" text inside); summary TXT has all 3 items and the note; exported PDF re-opens and renders in the viewer; theme toggles; no sideways scroll at 320 / 768 / 1280 px.
- Not run: gate (`build_and_stamp.py`), dark-theme contrast measurement, screenshots, Firefox/Safari, 250 MB refusal, encrypted PDF file, PDF.js CMap/CJK documents.

## [IMPROVE] / [DECISION] notes for reviewers
- [DECISION] Own code has no `innerHTML`, `eval` or `new Function`. Vendored pdf-lib and PDF.js contain their own internal patterns (they are inlined unmodified apart from the module wrapper); PDF.js eval paths are off (`isEvalSupported: false`).
- [DECISION] The example "not a certified e-signature service" text is unchanged from the live tool (owner wording); no rival names or prices were added.
- [IMPROVE] If QA wants CJK text rendering in the viewer, CMaps would add about 1.5 MB; left out to keep the page at 2.4 MB raw / 0.77 MB gzip.
