# Build report — audio-noise-remover (batch-32, Step 1)

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-31.
- Page: `src/audio-noise-remover.html` — 294,790 bytes raw, 92,672 bytes gzip, 2,417 lines. Includes the inlined `@breezystack/lamejs` 1.2.7 browser build (169,114 bytes, unmodified, LGPL-3.0; credit in the page prose).
- Zones: Zone 1 receipt Y · Zone 2 CSS L29–L150 · Zone 2 markup L154–L383 · Zone 3 pure logic L403–L1243 · Zone 4 DOM L1245–L2414.
- Named functions: 94 (36 pure in Zone 3: validateFile, isAudioMeta, validateDuration, clampNumber, clampRange, formatBytes/Clock/Hz/Db/Number/Channels, buildHannWindow, buildBitReverse, buildTwiddles, fft, frameCountFor, frameEnergies, quietFrameCount, quietFrameIndices, noiseFloorDb, measureNoiseFloorDb, peakDb, fillFrame, buildNoiseProfile, createDenoiser, denoiseChannel, applyBiquad, applyHumNotch, applyHighpass, normalizePeak, processChannel, writeAscii, floatToInt16, writeWavHeader, writeWavSamples, encodeWav; 58 in Zone 4).
- Anchors: 29 unique `[SEC:]` anchors: constants, messages, format, validate, fft, analysis, profile, denoise, filters, normalize, process, wav, controller-refs, state, status, options, busy-ui, decode, record, clean-loop, results, playback, export-encode, download, canvas, events-file, events-options, events-actions, init.

## Tag table
| Tag | Line | Note |
| --- | --- | --- |
| `[SECURITY]` | L171 | Drop zone, picker and mic capture are local only; bytes never leave the tab. |
| `[SECURITY]` | L204 | Option values are read as numbers and clamped before use. |
| `[LIMIT]` | L405 | 100 MB / 300 s caps; UI and engine clamps; stereo 44.1 kHz; range 0.1–10 s; MP3 128–320 kbps. |
| `[LIMIT]` | L566 | File size checked before decoding (0 bytes empty, over 100 MB refused). |
| `[LIMIT]` | L1150 | WAV is 16-bit stereo 44.1 kHz (176,400 B/s, at most ~52.9 MB for 5 minutes). |
| `[DECISION]` | L406 | Periodic Hann window with window-squared overlap-add normalization. |
| `[DECISION]` | L407 | Engine clamps (0–48 dB, 0.25–4) wider than UI clamps (0–40 dB, 0.5–3). |
| `[DECISION]` | L446 | All user text in one MSG object. |
| `[DECISION]` | L749 | Frame energy and noise-floor meter use unwindowed mean square over FFT_SIZE. |
| `[DECISION]` | L750 | Silence floors at −120 dB (power 1e-12), never −Infinity. |
| `[DECISION]` | L917 | Gain computed for bins 0..512 and mirrored to the upper half. |
| `[DECISION]` | L918 | Time smoothing starts at previous gain 1.0 and converges in ~5 frames. |
| `[DECISION]` | L919 | Overlap-add accumulators are Float32 to keep a 5-minute clean near 300 MB. |
| `[DECISION]` | L1312 | State is memory only: no web storage, cookies, IndexedDB or network. |
| `[DECISION]` | L1330 | Category band uses Audio and video (`hue-av`, audio-video-tools.html), not the brief's generic `hue-text`. |
| `[DECISION]` | L1331 | Fixed canvas colours with ≥ 4.5:1 contrast on both themes. |
| `[DECISION]` | L2259 | Original drawn 3 px, cleaned overlay 1.3 px so grey stays visible under teal. |
| `[ASSUME]` | — | none |
| `[TODO-REVIEW]` | — | none |

## What was built vs the spec
- All inputs and defaults from the spec: picker + drag-drop (mp3, wav, m4a, aac, ogg, oga, opus, flac, webm, mp4, m4v, mov, mkv, aiff, aif; `audio/*`, `video/webm`, `video/mp4`, `application/ogg`), 100 MB and 5-minute checks with the named messages, Record voice (MediaRecorder) through the same decode path, profile Auto / range (0.1–10 s, end clamps to `min(duration, start + 10)`), reduction 0–40 default 24, sensitivity 0.5–3 default 2.2, Hum Off / 50 / 60 Hz, 80 Hz high-pass, Normalize, Reset, Clean, Cancel, Clear.
- DSP exactly as specified: `decodeAudioData` → `OfflineAudioContext` stereo 44,100 Hz; STFT 1024 periodic Hann, hop 256; Auto profile = mean magnitude of the quietest 10% frames (at least 4) by frame energy; Range profile = mean magnitude of the chosen frames; spectral subtraction `gain² = max(floor², 1 − (sensitivity·N/|X|)²)`, `floor = 10^(−dB/20)`, 3-bin gain smoothing, 0.6/0.4 time smoothing, window-squared overlap-add; Q 8 notches at f, 2f, 3f; 80 Hz high-pass Q 0.7071; peak normalize to 0.891 (skipped on silence); noise floor = quietest-10% mean power before → after; peak in dBFS.
- Main-thread chunked loop (CLEAN_CHUNK_FRAMES = 44, ~0.25 s per yield) with Cancel before each chunk and before each stage; Export in 1-second chunks with progress and Cancel. No worker, WASM, eval, innerHTML, storage or network; textContent only; exact P0 CSP meta.
- Outputs: info row (`0:04`, `Stereo (2)`, `44,100 Hz`, `Auto` / `a–b s`), waveform canvas (grey original, teal cleaned overlay, amber range), meters `before → after` one decimal, Peak dBFS, preview player Original / Cleaned / Stop via Web Audio (no blob media URL under P0), WAV 16-bit stereo 44.1 kHz and MP3 128/192/256/320 kbps (default 192) named `helpercove-clean-audio-YYYYMMDD.wav|.mp3`.

## Self-check (temp copies outside the repo; Node 26 + Playwright Chromium on file://)
- `node --check`: Zone 3 script OK, full page script OK. Static scan: id references all exist; no forbidden APIs in page code.
- Pure-logic harness, 36/36 PASS: T1 empty, T2 120 MB, T3 301 s, T5 start 2 / end 1 invalid, T6 end clamps to 0.5 on a 0.5 s file, T7 clamps 60→40 and 0.1→0.5, range 10 s cap, NaN range; T4 info formats; FFT round-trip error 3e-16; T8 fixture (2 s fan-like noise + 2 s swept-harmonic speech + noise, Auto profile, defaults): floor −44.6 → −65.8 dB (drop 21.2 dB on this fixture; spec quotes about 12 dB for its own fixture), speech-region RMS change 0.64 dB (< 1 dB); T9 60 Hz hum fixture (60/120/180 Hz): floor −17.2 → −62.3 dB (drop 45.1 dB; spec quotes about 39 dB); T10 silent channel + normalize: zeros, no NaN; T11 WAV header RIFF/WAVE/fmt/data, 16-bit stereo 44.1 kHz, 176,400 frames for 4 s, peak −1.00 dBFS after normalize; MP3 192 kbps: MPEG-1 Layer III, 44.1 kHz, ~2.04 s for 2 s input.
- Browser smoke (Playwright Chromium, file://), 32/32 PASS: 0 http requests and 0 console/page errors; no sideways scroll at 320/768/1280; load 4 s WAV → info `0:04 | Stereo (2) | 44,100 Hz | Auto`; T5 invalid range disables Clean with hint, valid range re-enables and shows `0–1 s`; T7 input clamp; Clean → `-43.1 dB → -57.0 dB`, `-1.0 dBFS`; canvas has grey and teal pixels; play/stop; WAV export `helpercove-clean-audio-20261231.wav` 705,644 bytes; MP3 192 export 97,175 bytes; stale hint; theme toggle; Reset; Clear.

## Not covered / notes
- Record voice and the microphone-denied path were not run headless (no microphone in the test browser).
- Cancel during clean/export was not exercised in the browser smoke; the loop checks the job id before every chunk and stage (QA should test it).
- [DECISION] Body is `tool hue-av` with category link `audio-video-tools.html` ("Audio and video"), matching the site's audio category instead of the brief's generic `hue-text`; batch-31 used the real site category after the breadcrumb fix.
- [DECISION] Channels shows the decoded channel count; Sample rate shows 44,100 Hz (the processing rate after resampling to stereo 44.1 kHz).
- [DECISION] Default export format is WAV; the bitrate select shows only for MP3.
- [DECISION] On load, the noise range resets to 0–min(1, duration); clamped range values are written back on change (not while typing).
- [DECISION] Escape cancels a running job when busy; otherwise it restores the default settings (the template behaviour).
- [DECISION] Memory: a 5-minute stereo clean peaks near 300 MB (Float32 overlap-add buffers); the page states this.
