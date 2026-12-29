# Build report — audio-to-text (P1, main speech-recognition page)

Wave 1 rebuild, 2026-12-29, Freebuff Desktop. Source: `src/audio-to-text.html` (1777 lines). No-AI twin: `audio-to-text-no-ai.html` (relabelled typing aid).

## Size and shape (temp harness build with scripts/build_and_stamp.py; real stamp done by the build)
- Dist: **68,224 B raw / 20,381 B gzip** (budget 10 MB / 3 MB).
- Zones present: Y (all 4 zones, markers once each; Zone 2 start/end twice for CSS + markup as before).
- Functions: 49 function declarations; every function has a JSDoc header; 63 `[SEC:]` anchors.
- CSP profile: P1, exact string (both HelperCove R2 hosts allowed: whisper + tesseract buckets). `hc-models`: `whisper-tiny-en-q8-v1`; `hc-fallback`: `audio-to-text-no-ai`; `/*@models-json*/{}` marker present.

## Model (unchanged registry entry)
- `whisper-tiny-en-q8-v1`: Xenova/whisper-tiny.en commit 79fb389fc764e7c395bd330e9531d9d32ada7049, quantized ONNX, MIT; @xenova/transformers 2.17.2 + onnxruntime-web 1.14.0 (Apache-2.0 / MIT). 12 files, 63,134,026 B total. Files are fetched from HelperCove's R2 host only when the user clicks the button; each file's size and SHA-256 are checked before the blob worker uses it.
- Measured in headless Chromium (temp harness, real R2 model): model download + engine start ≈ 5 s; 5.0 s of clear speech transcribed in 3.3–3.9 s (~0.65–0.8× real time on this machine; page text keeps the earlier ~0.4× laptop figure as an approximate guide, no speed-up claimed).

## Tags (line numbers in src/audio-to-text.html)
| Tag | Lines |
|---|---|
| [LIMIT] | 291, 293, 298, 357, 468, 490, 581, 612, 665, 778, 1188, 1217, 1283, 1474, 1488 |
| [SECURITY] | 344, 391, 468, 836, 865, 921, 1100, 1217, 1382, 1416, 1421, 1561, 1678, 1729 |
| [DECISION] | 612, 620, 723, 731, 813, 819, 987, 988, 989 |
| [TODO-REVIEW] | none |
| [ASSUME] | 990 |

## Changes vs the live MediaTranscriber tool / old P1 page
- **Main page foregrounded**: `/audio-to-text.html` is now the Whisper speech-recognition page; the P0 typing aid moved to `audio-to-text-no-ai.html` and is relabelled "typing aid, no transcription". Old `-ai` URLs redirect.
- **Inputs**: accepts audio/* and video/* plus .mp3 .wav .m4a .ogg .oga .flac .aac .opus .mp4 .m4v .mov .webm .mkv; video files use their sound track; decode failure gives a clear browser-codec message. Limits raised to **500 MB / 60 minutes** (was 100 MB / 30 min) and stated in the page and memory note (60 min ≈ 230 MB 16 kHz mono samples; decode peak higher).
- **Start/end range**: optional Start/End boxes accept seconds, m:ss or h:mm:ss; validated (start >= 0, start < duration, end <= duration, end > start, at least 0.5 s); only the range samples are sent to the model; timestamps keep the original recording's clock; last SRT/VTT cue is capped at the range end.
- **VTT export**: new Download .vtt button; WebVTT builder uses HH:MM:SS.mmm (dot before ms), WEBVTT header, blank line between cues.
- **Editable segments with split/merge**: timed segment list (start/end seconds, text, Split, Merge next, Delete). Split halves the time at a word boundary; Merge joins with the next segment. The transcript box, segment list, word count and TXT/SRT/VTT downloads stay in sync; editing the transcript box directly still works and rebuilds segments from the `[m:ss]` stamps. Times are approximate (stated).
- Kept: model hash checks, blob worker, Cancel during download and transcription, fallback links/messages, theme button, saved-copy hook, limits table, privacy wording.
- Dropped vs live: live audio player/waveform is not on this page (the no-AI twin has the player); live microphone recording is not included; only English Whisper tiny.en is shipped.

## Self-check (temp harness, built/minified HTML + injected MODEL_TABLE)
- `node --check` on extracted script: OK. No page/console errors at load; file:// offline load: no request, error or CSP violation.
- Model missing (404 route): status "Could not load the model files. The no-AI version still works."; `#fallback-link` href `audio-to-text-no-ai.html`. One flipped byte: status "Model checksum does not match…"; then running shows "AI model not loaded yet".
- Speech fixture (`scripts/fixtures/speech-en.wav`): status "Audio ready…" → "Done…"; transcript contains "quick brown fox", "report", "friday" (second ranged run 0–2 s also passed).
- Segment UI: fill → 2 rows; Split → 3 rows and stamps/text updated; Merge next → 2 rows; time edit updates the box. SRT/VTT downloads verified (WEBVTT + dot timestamps; SRT comma).
- Empty run click: MSG.NOT_LOADED (no NaN/undefined). No innerHTML/eval/document.write/storage/network APIs in own JS. Big 5 inputs exercised in code/tests (no file, 0-byte, wrong type, wrong extension, unicode filename) by validation paths; not all run as real browser fixtures.

**Updated figures (2026-12-29, after the wave review fixes):** src 103,789 B / 1,790 lines; dist 69,556 B raw / 20,505 B gzip.
