# Build report — pdf-to-jpg (batch-25, Step 1 BUILDER / SELF_SMOKE)

- Builder: Freebuff subagent, 2026-12-28. Files: `src/pdf-to-jpg.html`, this report, `audit/pdf-to-jpg/AUDIT.md`.
- Size: 1,484,551 bytes raw; 401,745 bytes gzip (~0.38 MB); 1683 lines. Inline PDF.js 3.11.174 library (319,993 chars) + inline worker source (1,087,185 chars).
- Zones: yes, all 4 (Zone 1 metadata receipt; Zone 2 CSS + Markup; Zone 3 Pure Logic Engine; Zone 4 DOM Controller). Vendor script sits between Zone 2 END and Zone 3 START.
- Functions: 48 named functions in zones 3-4, all with JSDoc headers (50 `/**` blocks). 19 pure functions in Zone 3.
- Anchors: 28 `// [SEC:name]` anchors. CSP: P2 meta line (`connect-src 'none'`; `worker-src blob:` and `media-src blob:`; `script-src 'unsafe-inline' 'wasm-unsafe-eval'`).
- Data flow: `File.arrayBuffer()` -> header check -> PDF.js `getDocument({data, isEvalSupported:false})` -> worker from inline text via blob URL -> canvas -> `canvas.toBlob` -> blob URL download / stored ZIP.

## Risk tags (line numbers in src/pdf-to-jpg.html)

| Tag | Lines |
|---|---|
| [SECURITY] | 480 (file meta check), 504 (file name sanitize), 656 (ZIP bytes from page images), 1168 (local file read), 1197 (PDF signature before parse) |
| [LIMIT] | 300 (limits block: 100 MB, 100 pages, 10000 px side, 40 MP area, 25-page note, 80-char name, 10 ms yield) |
| [PERF] | 600 (CRC table once), 1263 (one page at a time + yield) |
| [ASSUME] | 301 (1 PDF point = 1/72 inch, so scale 1 = 72 dpi) |
| [DECISION] | 302 (over 100 pages refused, not partly rendered), 835 (CJK CMaps/extra standard fonts not bundled), 837 (file:// runs worker text on main thread) |
| [TODO-REVIEW] | none |

## Features vs live v1 page (PDFToImageConverter)

- Kept: JPG/PNG, scale 1x/1.5x/2x, JPG quality 50-100 (slider off for PNG), progressive page rendering with page cards, per-page download, one-click ZIP (stored ZIP writer, same names `name-page-01.jpg`, `name-jpg.zip`), Stop keeps finished pages, inline password prompt with retry and cancel, non-PDF/empty/damaged/too-big errors, canvas size clamp with notice, 25+ page note, drag-and-drop and picker, white page background, reset.
- Added: hard limits (100 MB file, 100 pages), explicit `MSG` object, theme toggle in memory only, skip link, downloaded-file mode (`file://` hides site-only links), inline engine so the single file works with no other files.
- Dropped: ad slots, shared header/SEO/JSON-LD/FAQ markup (replaced by Design B "Signs" prose), offline service-worker manifest, Change-file button (the file input is always shown), `networkBadge`. CJK CMaps + standard font files are not bundled.

## Self-check (temp copy outside repo: v1-site/hc-build-tmp/pdf-to-jpg)

- `node --check`: vendor library, page script, worker text all pass. `py_compile`/builder OK.
- Headless Chromium over http (127.0.0.1): 0 console errors, 0 page errors, requests only to the page itself (no external). Blob worker is used (`window.pdfjsWorker` undefined).
- `sensitive-3page.pdf`: JPG 2x -> 3 images 1224x1584; ZIP `sensitive-3page-jpg.zip` 98,650 bytes, `unzip -t` OK. PNG 1x -> 612x792, quality slider disabled. Quality 50 re-render OK.
- `password-protected.pdf`: panel shows; wrong password -> "Incorrect password..."; `secret123` unlocks; password box cleared. Cancel path not run.
- `large-50page.pdf`: Stop after 3 of 50 pages, ZIP stays disabled. Reset -> 0 cards, "Cleared.".
- Big 5 style: empty `.pdf` -> empty-file message; broken `.pdf` header/body -> damaged-PDF message; `.txt` -> not-a-PDF message; unicode name `résumé 报告 (final).pdf` renders and downloads as `résumé 报告 (final)-page-01.jpg`.
- 320 px viewport: 0 px horizontal overflow. Theme button flips to dark. `file://` copy: fake-worker path renders all 3 pages, no CSP error, site-only blocks hidden.

## Notes for reviewers

- Vendor code contains unused `fetch`/`XMLHttpRequest`/`importScripts` strings and one `eval("require")` in a Node-only branch (`isNodeJS`); page passes data in memory and sets no URLs, so none of these paths run. `isEvalSupported:false` is passed to `getDocument`.
- One `[IMPROVE]` idea for later: a smaller worker build or lazy worker parse would cut the ~1.45 MB raw size; current size is inside the 3 MB budget.
