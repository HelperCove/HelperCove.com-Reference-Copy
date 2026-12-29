# Build report: audio-to-text-ai (P1, local AI speech-to-text)

Size: raw 43,730 B / gzip 14,098 B (dist) | Zones: Z1 Y, Z2 Y, Z3 Y, Z4 Y | Functions: 30 (plus 18 event handlers) | Anchors: 41 `[SEC:]`
Model: `whisper-tiny-en-q8-v1` - OpenAI Whisper tiny.en (MIT) via Xenova/whisper-tiny.en commit 79fb389fc764e7c395bd330e9531d9d32ada7049; runtime @xenova/transformers 2.17.2 + bundled onnxruntime-web 1.14.0; licence MIT (files: MIT weight text + Apache-2.0/MIT runtime texts); min RAM 1024 MB; manifest: `manifests/models.json` (full hashes for all 12 files there).
Files (bytes; sha256 abbreviated only where marked): transformers.min.js 897,938; ort-wasm-simd.wasm 10,014,674; ort-wasm.wasm 9,223,228; config.json 2,202; generation_config.json 1,590; preprocessor_config.json 339; tokenizer.json 2,128,494; tokenizer_config.json 835; onnx/encoder_model_quantized.onnx 10,124,913 sha256 8cc3c6f8563d1b3fbd2c5af9f64c2bed8b020bc593c402d1ef53b9f08fbf1b90; onnx/decoder_model_merged_quantized.onnx 30,727,382 sha256 dbb2e063b7fbc41d9803b9698f93ecb035c50cbb3fb87b56cb131e4a5eb99059; 3 licence files 23,494 total. Total 63,134,026 B (60.2 MB).
Load time (this laptop, local server, 12 files fetched + SHA-256 checked + worker + pipeline init): 2.05 s.
Speed: 9.3 s clear TTS speech (speech.wav, temp only) transcribed in 4.1 s = real-time factor 0.44x; 5.1 s when the worker had to restart. Memory: ~63 MB file buffers in page + ~60 MB in worker, ORT heap 300-500 MB peak on a 2-minute part; min 1 GB free RAM.

> **Superseded by the `signs-1 refresh` section below (2026-12-25).** The old line numbers in this table are kept for history only. Use the refreshed lines.

| Tag | Lines |
|---|---|
| [SECURITY] | 282, 329, 401, 617, 790, 901, 1053, 1143 |
| [LIMIT] | 240 (100 MB file), 242 (30 min), 295, 401, 423, 872, 901, 960 |
| [DECISION] | 678 (no mic recording - optional, needs permission flows; record in any app), 679 (2-minute parts; a word cut at a part edge can be missed) |
| [ASSUME] | 680 (English-only model; non-English gives poor or invented text) |
| [TODO-REVIEW] | none in file; question for QA below |
| [MODEL] | 233, 282, 295, 329, 386, 790, 960 |
| [FALLBACK] | 295, 725, 750, 863, 957, 1026 |
| [PERF] | 817, 872, 936, 960 |

Features: new tool (no live tool to compare). Built: audio file picker/drop (MP3/WAV/M4A/OGG), local 16 kHz mono decode, model box (name, 60.2 MB, MIT, quality note, 1024 MB RAM, "Runs only on your device", Download, progress, Cancel, no-AI link), SHA-256 check before use, blob module worker with fetch shim (worker never touches the network), 2-minute parts with progress bar and working Cancel (recovers on next run), transcript with timestamps in editable #tool-input, word/char count, speed note, Copy, Download .txt, Download .srt, Reset. Dropped: microphone recording (optional), Esc-to-reset (avoids wiping a transcript by accident), model kept between visits (re-fetched from same site on each visit).
Fallback tests (Playwright): missing model file -> "no-AI version" message + audio-to-text.html link exists PASS; flipped byte -> "checksum" refusal, then run shows "not loaded" PASS; only manifest model files requested PASS (12 requests, 0 outside site); P0 twin unaffected PASS. Own Chromium run: speech -> correct text + 2 timestamps + correct .srt; silent 3 s WAV -> "No speech was recognised", empty box, no crash; fake .mp3 / 0-byte / 31-min WAV / emoji+`<script>` name handled; 0 page errors.
Self-check: CSP = P1 exactly; no innerHTML (textContent/value only); no request except `models/whisper-tiny-en-q8-v1/*`; Big 5 tried (empty, huge/over-limit, 0-byte, odd names, corrupt); dist built + stamped + `--verify` OK.
[TODO-REVIEW] `scripts/verify_offline.spec.js` "model loads, hash verified, runs" fills `#tool-input` with text and expects output containing `<SCRIPT>`; that fits text-in/text-out tools only. This page is file-based, so that one test fails (it now shows "Load an audio file first..."); script NOT edited per the rules. The other 4 AI tests pass. Suggest QA skips that test for file-input AI tools.

## signs-1 refresh (2026-12-25, design B "Signs")
- Dist now raw 48,414 B / gzip 15,854 B; sha256 37dd2a1b13e86adb98f8ad7013e5d335cc5d8e7dddada5e70e4febc4fd3802b1. CSP P1, hc-models/hc-fallback metas and model marker unchanged.
- Anchors: 43 `[SEC:]` blocks (added `[SEC:theme]` 1189, `[SEC:web-only]` 1229; twin and fallback links carry `data-home`).
- Refreshed tag lines: [SECURITY] 294, 307, 341, 413, 629, 802, 913, 1065, 1155; [LIMIT] 307, 374, 401, 408, 413, 435, 884, 913, 972; [DECISION] 690, 691; [ASSUME] 692; [MODEL] 245, 294, 307, 341, 398, 740, 802, 832, 972; [FALLBACK] 307, 398, 740, 765, 832, 878, 972, 1041; [PERF] 437, 832, 884, 951, 972.
- `.keep` offers the no-AI twin (audio-to-text.html); "local AI" stays next to the H1; no "0 requests" claim.
