# Build report: image-to-text-ai (P1, local AI OCR)

- File: `src/image-to-text-ai.html`; raw 64,936 B / gzip 19,537 B (stamped dist: `../HelperCove.com-Download-Copy/dist/image-to-text-ai.html`).
- Zones: Zone 1 receipt Y, Zone 2 markup+CSS Y, Zone 3 pure logic Y, Zone 4 DOM Y. Own functions: 31 + 12 helper closures; 22 `[SEC:]` anchors. CSP: P1 exact. No-AI twin: `image-to-text.html`.
- Features: PNG/JPG/WebP via picker, drop, Ctrl+V paste, sample image; OCR with confidence, editable text box, Copy, Download .txt, Clear, Cancel; English only. Limits: 50 MB, 64 MP source, OCR runs at <= 12 MP and <= 6,000 px per side (scaled down first).
- Model: `tesseract-eng-fast-v1`. Files (bytes / sha256 from `manifests/models.json`): `eng.traineddata` 4,113,088 / 7d4322bd...70b2; `worker.min.js` 111,162 / 38645599...b842; `tesseract-core-simd-lstm.wasm.js` 3,954,569 / 9d7c43fb...2dc7; plus licence texts. Licence Apache-2.0 (tessdata_fast commit 87416418657359cb625c412a48b6e1d6d41c29bd; tesseract.js 6.0.1; tesseract.js-core 6.0.0). Runtime: proven recipe in `reports/model-notes.md` (worker protocol spoken directly, blob: worker = core + worker scripts).
- Measured here (Chromium, local server, 1 laptop CPU): model fetch + SHA-256 + worker init 695 ms (~8.2 MB); sample 1200x850 printed page OCR 574 ms, repeat run 486-493 ms, confidence 95; 1 MP printed screenshot OCR 495 ms, text and confidence correct. Memory: worker holds 4 MB wasm core + 4 MB language data, about 100 MB in the worker; preview capped at 900x600 px (perf note at line 744).

> **Superseded by the `signs-1 refresh` section below (2026-12-25).** The old line numbers in this table are kept for history only. Use the refreshed lines.

| Tag | Lines |
|---|---|
| [MODEL] | 286, 290, 335, 393, 406, 448 |
| [FALLBACK] | 335, 448 |
| [SECURITY] | 290, 335, 393, 485, 517 |
| [LIMIT] | 246-250, 335, 370, 839 |
| [PERF] | 406, 448, 744, 839 |
| [DECISION] | none |
| [TODO-REVIEW] | none |
| [ASSUME] | none |

Fallback tests (official spec): missing model file -> message + working no-AI link PASS; one flipped byte -> checksum refusal PASS; only manifest model files requested PASS (5 files, all under `models/tesseract-eng-fast-v1/`); empty input graceful PASS; 0 requests outside the site. Own Playwright run: bad file (PDF bytes named `.png` with emoji/`<script>`), 0-byte file, blank white image (no crash, "No text was found"), sample and 1 MP image all pass, 0 page errors.
Script issue (not fixed, per rules): `scripts/verify_offline.spec.js` "model loads, hash verified, runs" fills `#tool-input` with text and expects `#tool-output` to contain `<SCRIPT>`; that text-in/text-out contract fits only the dry-run tool, so this one test fails (it expects "Done" after a text fill; a file-based OCR page needs an image). All other tests for this file pass.

Self-check: CSP meta present and equal to P1; no `innerHTML`; no literal `<!--`/`-->` in JS; no dead code; 0 page errors.

## signs-1 refresh (2026-12-25, design B "Signs")
- Dist now raw 69,825 B / gzip 21,221 B; sha256 6ce953daa8c0612041a74af37cb0befb170667cbcd78d425df19dcd6d71b0def. CSP P1, hc-models/hc-fallback metas and model marker unchanged.
- Anchors: 15 `[SEC:]` blocks (added `[SEC:theme]` 1068, `[SEC:web-only]` 1115; preview PERF note now line 777).
- Refreshed tag lines: [MODEL] 317, 321, 366, 424, 437, 479; [FALLBACK] 366, 479; [SECURITY] 321, 366, 424, 516, 548; [LIMIT] 366, 401, 871; [PERF] 437, 479, 777, 871; [DECISION] 1085; [TODO-REVIEW]/[ASSUME] none.
- `.keep` offers the no-AI twin (image-to-text.html); "local AI" stays next to the H1; no "0 requests" claim.
