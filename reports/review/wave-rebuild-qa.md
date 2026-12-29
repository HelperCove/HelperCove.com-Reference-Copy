# Wave 1 + Wave 2 rebuild — Step 5 QA (independent browser tester) — Freebuff — 2026-12-29

Scope: 11 pages rebuilt 2026-12-29 (`audio-to-text` P1, `audio-to-text-no-ai` P0, `image-to-text` P1, `image-to-text-no-ai` P0, `movie-maker` P2, `compress-pdf` P0, `pdf-to-word` P0, `pdf-editor` P0, `merge-pdf` P0, `split-pdf` P2, `compress-image` P2). Read-only against the built dist; no source, receipt, ledger or test-file edits. This file is the only repo write.

Environment: Windows 11, Git Bash; Playwright Chromium (chromium-1260) only; local 127.0.0.1 HTTP server over `C:/HelperCoveV2/HelperCove.com-Download-Copy/dist` (file times 2026-12-29 09:15, build after the movie-maker scrub CSS fix). Reference HEAD `bd0c40b` + uncommitted rebuild worktree; Download HEAD `844eabe` + modified dist. Every dist page stamp equals `manifests/tools.json` `sha256_dist`.

Scripts and full logs (outside the repo): `C:/WEBSITES/hc-scratch/wave2-qa-generic.mjs` / `.log`, `wave2-qa-happy.mjs` / `.log`, `wave2-qa-happy2.mjs` / `.log`, `wave2-qa-extra.mjs` / `.log`, `wave2-qa-probe.mjs`, `wave2-qa-probe2.mjs` (+ `.log`). Fixtures: `scripts/fixtures/speech-en.wav`, `hc-scratch/wave1-fixtures/pic.png`, helper-made text PDFs (1, 2, 3, 21 pages, 2-page dense), helper-made 1100x800 PNG.

## Batch totals

| Batch | Checks | Result |
|---|---|---|
| Generic (11 pages): load, 0 errors, 0 CSP violations, requests, storage/cookies, theme, 6 layouts, tiny controls at 320, focus ring, Tab order, empty action, wrong type, hostile file name | 279 | **279 PASS / 0 FAIL** |
| Happy path batch 1 (all pages) | 47 | 43 PASS / 4 FAIL, all 4 = script artifacts (see Notes) |
| Happy path batch 2 (pdf-editor, merge-pdf, split-pdf retest) | 25 | 24 PASS / 1 FAIL = same split-tab sampling artifact; `wave2-qa-probe2.log` shows split-tab thumbnails draw (min grey 129, 37 text px per 155x200 canvas) |
| Extra: 0-byte file + Unicode file name (8 pages) | 23 | **23 PASS / 0 FAIL** |
| **Open findings** | | **0 High, 0 Med, 1 Low note** |

Accepted limits (already agreed, not re-reported): HCRender preview is approximate; pdf-editor whiteout is a real overlay that does not erase the text under it; compress-image has no WASM AVIF encoder (tested: Chromium shows "This browser cannot encode AVIF images natively here. Choose WebP, JPEG, or PNG instead." on both rows and converts no AVIF); Playwright WebKit has no WebCodecs; caps compress-pdf raster 20 pages, split-pdf thumbnails 60, merge-pdf thumbnails 200; compress-image 50 MB / 64 MP, 300 images / 256 MB, up to 4 workers; docx not opened in Word.

## Per-page result

| Page | Stamp (12) | Raw / gzip | Generic | Happy path / notes |
|---|---|---|---|---|
| audio-to-text (P1) | d0959dfeafc3 | 69,451 / 20,675 | 25/25 | WAV loads ("Audio ready…"); run before model -> "AI model not loaded yet…"; fallback link -> audio-to-text-no-ai.html; 0 network requests before model click; 0 errors |
| audio-to-text-no-ai (P0) | 941bdfce9689 | 72,451 / 21,284 | 25/25 | WAV loads with "Typing aid only" message; typed text downloads as .txt and .srt with cues; 0 requests; 0 errors |
| image-to-text (P1) | 56d71f30ec2b | 229,187 / 63,962 | 25/25 | "Try sample image" makes a local 1200x850 sample; run before model -> clear message; fallback -> image-to-text-no-ai.html; 6 languages listed; 0 requests before model click |
| image-to-text-no-ai (P0) | 71ee7efb983b | 70,033 / 20,680 | 25/25 | pic.png loads; "Typing aid, no OCR" note visible; typed text downloads as .txt; sample button enabled; 0 requests |
| movie-maker (P2) | 75971e9f87ad | 860,922 / 226,838 | 25/25 | 320/768/1280 light+dark no overflow, #scrub 168x44 at 320; PNG adds 1 clip; empty export gives clear message; 0 requests; other browser/export checks are in the parent's separate `mm_extra` run (not repeated) |
| compress-pdf (P0) | 8e8ae6395021 | 287,798 / 77,681 | 26/26 | 2-page PDF loads, preview canvas 612x792 drawn; raster warning shows only in raster mode; raster run completes (small text PDF -> honest "Original unchanged… could not make a smaller file", original download 23,050 B, 2 pages); 21-page PDF in raster mode refused ("handles up to 20 pages at a time"); 0 requests |
| pdf-to-word (P0) | 1ccfbdc626cc | 139,631 / 40,661 | 26/26 | preview text correct; .docx download 6,231 B is a ZIP with 6 parts incl. `word/document.xml` and `[Content_Types].xml`, XML holds the page text; .txt download matches |
| pdf-editor (P0) | 52b7153700d0 | 262,208 / 70,532 | 26/26 | 2-page PDF opens ("Page 1 of 2"); real mouse whiteout drag creates op (Undo on, hint "Selected: whiteout"); text tool click opens and focuses the text field; typed two lines; export 1,259 B; inflated export streams hold `1 1 1 rg` rect and both text lines; exported PDF reopens in the editor with 2 pages; 0 requests |
| merge-pdf (P0) | 99b28d163451 | 233,147 / 62,154 | 26/26 | 2 PDFs -> merged-2-files.pdf, read back in pdf-editor as 3 pages; split tab after adding a PDF: 3 cards, 3 thumbnails drawn; reorder tab: 3 cards + thumbnails; rotate page 1 -> updated PDF, `/Rotate 90` present, 3 pages; 0 requests |
| split-pdf (P2) | 2c0d1f151952 | 736,228 / 268,500 | 26/26 | 3-page PDF -> 3 cards, 3 thumbnails (132x171) drawn, no cap note; no page selected at load -> actions disabled and hint says so; Select all -> range 1-3, ZIP `three_pages.zip` with 3 PDFs; single PDF = 3 pages; range "2" -> 1-page PDF (752 B); 0 requests |
| compress-image (P2) | 6cf5a3cc73dc | 122,605 / 33,361 | 24/24 | limits note visible (50 MB, 64 MP, 300 images/256 MB, 4 workers); 2 PNGs -> 2 rows done (14.1 KB -> 7.0 KB -50.2%; 604 KB -> 432 KB -28.5%), summary "179 KB (29% smaller) across 2 images"; row download RIFF/WEBP 7,210 B; ZIP `optimized-images.zip` with `pic.webp`, `big.webp`; AVIF -> clear unsupported message on both rows; compare dialog opens; 0 requests |

Generic checks per page (all PASS, light and dark): 0 page/console errors at load and after every step; 0 CSP violations; 0 requests beyond the page itself (P0/P2 and P1 before any model click); no localStorage/sessionStorage/cookie/getItem/setItem calls; theme button flips light->dark->light and the label follows; no horizontal overflow at 320/768/1280; all buttons/selects/ranges inside the viewport at 320 and none tiny (height >= 32 px, width >= 24 px — 22/22 layout checks); focus ring solid 3 px on the main action (or on #themeBtn where the action is correctly disabled with empty input); every Tab stop shows a solid 3 px outline; empty action gives a clear message or is disabled; `.txt` rejected with a clear sentence (and a valid file after it is accepted); hostile file name `<img src=x onerror=...>` with valid content creates no XSS, no `img[src=x]`, no dialog, no error, and shows as text.

Offline saved copy (`file://`, browser network off): `compress-pdf` and `merge-pdf` load with 0 requests, 0 errors, 0 CSP violations and all `[data-web-only]` nodes hidden. The other 9 pages are covered by the parent's repo gate, not by this pass.

## Findings

| ID | Severity | Page | Finding | Status |
|---|---|---|---|---|
| W-Q1 | Low | audio-to-text-no-ai, image-to-text-no-ai | After a wrong-type file is rejected (`.txt`), the file stays in the file input (`files.length = 1`). A clear error shows and a different valid file loads fine, but picking the same file again fires no change event in a browser, so the old error stays. Fix: clear the input value in the reject branch (the P1 pages and the PDF tools already do). | Open (not a blocker; no data loss) |

Notes on interim FAIL lines (all test-script artifacts, each rechecked clean):
- pdf-editor: first run sent raw mouse events while the canvas was below the fold, so the text click missed. Fixed with `scrollIntoViewIfNeeded()`; batch 2 passed all 7 checks.
- merge-pdf: (a) the merged PDF uses compressed object streams, so a plain `/Type /Page` text scan read 0 pages; page count was re-read in the pdf-editor UI (Page 1 of 3). (b) Split/reorder are single-file modes, so a PDF must be added while that tab is open; the empty state says "Choose 1 PDF…". (c) Split-tab thumbnail pixels were sampled every 400 bytes, which skipped the thin grey text; `wave2-qa-probe2` found drawn text (min grey 129, 37 px per thumbnail).
- split-pdf: no page is selected at load (documented hint), so the first download click had nothing to download. Select all / range tests passed.

## Not tested in this pass

- Firefox and WebKit on the 10 non-movie pages (Chromium only here).
- P1 model download/OCR/transcription (deliberately: P1 pages stayed offline).
- Boundary stress beyond the 21-page raster refusal and 0-byte files: 60/200-page thumbnail caps, 300-image batch, 50 MB / 64 MP file, 256 MB zip.
- Screen-reader pass, computed colour contrast, pixel-level visual review, print/save flows for pdf-to-word, real Word opening of the .docx.
- Full repo gate (parent agent runs the 304-test gate).

Verdict: CLEAN (0 High, 0 Med, 1 Low note)
