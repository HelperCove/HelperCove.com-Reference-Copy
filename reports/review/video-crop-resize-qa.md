# QA report — video-crop-resize (batch-35, Step 5 TESTER / RE_VERIFY, 2027-01-01)

- **Model:** Antigravity (Gemini) · **Target:** `src/video-crop-resize.html` / `dist/` · **CSP:** P0
- **Fixes re-verified:** S2-1 (single job token after `releaseSource`), S2-2 (`checkAbort` after `muxToBlob` and before result publish), S2-3 (`normalizeRatioKey` accepts `16x9`, `9x16`, `1x1`, `4x5`), S2-4 (WebM audio `["opus"]` only), S2-5 (`hasAudioTrack` + video-only retry with `AUDIO_DROPPED`), L3-1 (`formatSizeDecimal` rounds before unit step). All 6 confirmed closed.
- **Accepted findings:** S2-6 (tag table in builder report, not a source defect; 23 `[SEC:]` anchors present, P0 CSP blocks network) — agreed.
- **Spec & worked numbers (Node):** Cases 1–10 and 12 (12-min cap) all match spec.
- **Browser & Design B (Playwright, `file://`):** 0 external requests, 0 console/page errors, 0 storage; exact SEO title, meta description, 3 FAQs; `hue-av`, 2 closed footer `<details>`, ledger link, `[data-web-only]` hidden on `file://`; no sideways scroll at 320/768/1280 px; `#themeBtn` toggles theme; Tab focus works.
- **Big 5 inputs:** Non-video file, XSS filename + corrupt bytes, and empty 0-byte file handled safely with inline error and no DOM injection.
- **Sync & Size:** `python -I scripts/build_and_stamp.py --verify` OK; `831,138 B` raw / `218,909 B` gzip (within 10 MB / 3 MB); gate `batch-35-gate.txt` 393/393 passed.
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- **Note:** Real H.264/VP9 WebCodecs export (spec case 11) requires browser hardware/software encoders and was not run in headless Chromium.

Verdict: CLEAN
