# Build report — mp4-to-mp3 (batch-24, Step 1 BUILDER / SELF_SMOKE)
Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE) · 2026-12-27
Page: `src/mp4-to-mp3.html` · Tool: MP4 to MP3 & Audio Extractor (live `/file-and-text/mp4-to-mp3/`, rank 29)
Size: **264,164 B raw / 85,495 B gzip**, 1,941 lines. Own code: lines 1–1743. Vendored lamejs 1.2.7 + LGPL-3.0 licence text: lines 1744–1941.
CSP: P2 exact (`connect-src 'none'; 'wasm-unsafe-eval'; worker-src blob:; media-src blob:`) at line 25.
Zones: 4/4 present. Functions in own code: 71 definitions (66 named + 5 handlers/helpers); JSDoc blocks: 72; `[SEC:]` anchors: 25 (all unique). No arrow functions in own code.

## Tag table (own code; line numbers in `src/mp4-to-mp3.html`)
| Line | Tag | Text |
| --- | --- | --- |
| 313 | [LIMIT] | 2 GB file, 4 h input, 30 min / 1 GB warning, 0.01 s minimum selection, 10 s fade, −24..+12 dB gain |
| 504 | [SECURITY] | file name, MIME type and size from the user are checked before any read; messages come from MSG only |
| 812 | [DECISION] | MP3 encoder (lamejs 1.2.7, LGPL-3.0) inlined at the end of the file, not loaded by a script tag (P2 allows no external script) |
| 813 | [PERF] | 1152-sample chunks, UI yield every 8 chunks, cancel checked every chunk; input length capped in handleFile |
| 991 | [SECURITY] | canvas colours come from CSS tokens; no user text is drawn and no HTML is generated |
| 1129 | [SECURITY] | user file bytes read once with `file.arrayBuffer()` and decoded locally; no upload or network path |
| 1235 | [ASSUME] | OfflineAudioContext output has TARGET_CHANNELS (2) at TARGET_SAMPLE_RATE (44100); renderSelection reads channels 0 and 1 |
| 1269 | [SECURITY] | the blob URL is made from our own output bytes and revoked after 1.5 s |
No open `[TODO-REVIEW]`. No `[MODEL]`/`[FALLBACK]` block (no AI, P2 no-AI page).

## `[SEC:]` anchors
312 constants · 332 messages · 376 text-format · 503 file-rules · 589 plan · 665 peaks · 707 pcm16 · 750 wav-encode · 795 names · 811 mp3-encode · 894 controller · 901 dom-refs · 917 state · 990 wave-draw · 1070 plan-ui · 1128 file-load · 1234 render · 1268 download · 1292 export-wav · 1320 export-mp3 · 1368 preview · 1443 reset-clear · 1486 events · 1680 theme · 1730 web-only.

## Features kept vs live
- Same ids and flow: drop zone + Choose file, file panel (name/meta, warning, duration/channels/rate/kept length), waveform canvas + playhead, trim start/end, fade in/out, gain dB, Reset edits, Play selection/Stop, MP3 bitrate 192/128/96, Convert to MP3, Download WAV.
- Same limits and messages: 2 GB / 4 h, warnings at 1 GB / 30 min, 0.01 s minimum selection, fades ≤ 10 s scaled when overlapping, gain −24..+12 dB, 44.1 kHz stereo output, names `helpercove-audio-YYYYMMDD-HHMM.mp3|.wav`.
- Added: progress bar with **Cancel** button (and Escape cancels a running export, otherwise resets edits); theme-aware canvas colours; `[SEC:]` anchors, JSDoc, MSG object; theme button, skip link, web-only hiding.
- Vendored: `@breezystack/lamejs` 1.2.7 unmodified (LGPL-3.0; licence text above the library) in its own `<script>` after Zone 4. `encodeMp3` is the live wrapper (1152-sample chunks, progress, yield, cancel).

## Features dropped or changed
- No ads, tracking, service worker, shared site header, or lazy script-tag loader (P2 CSP allows inline scripts only; lamejs is inlined and `window.lamejs` is always present).
- Helper-only live functions not ported (not used by the UI): `processChannels`, `parseMp3Info`, `shortenName`, and the shared audio-engine clip/timeline helpers (`trimFrames`, `clampTrim`, `effectiveFades`, `fadeGainAt`, `buildTimeline`, `validateProject`, `checkFileSize`, `isAllowedFileName`, `formatTime`, `formatReadout`).
- Prose is shorter than live; FAQ is folded into prose sections; no JSON-LD, no breadcrumb JSON, no "Credits and license" live link out (the licence note stays in prose).

## Licence note for the owner (important)
- The live page and its spec require `@breezystack/lamejs 1.2.7` (**LGPL-3.0**) for MP3 export. No permissive-licence offline MP3 encoder exists here: LAME and Shine are LGPL, `encoRust` (MIT/Apache-2.0) has no prebuilt WASM and this machine has no Rust toolchain. The library is unmodified, kept in one clearly marked block with its source URL and full licence text, and the page (AGPL-3.0) links to its source. This matches the repo's own live spec. If the owner rejects LGPL, replace `encodeMp3` / the vendor block or drop MP3 export — say so at review.

## Self-check (temp checks only; no build script run)
- `node --check` on both inline scripts: OK. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/`fetch(`; 0 `localStorage`/`sessionStorage`.
- Playwright Chromium, `file://` (70 checks, 0 fail, 0 console errors, 0 outside requests): P2 CSP exact, one H1, exactly 2 closed footer details, export buttons disabled before load, theme toggle, `.keep` hidden on `file://`.
- Pure functions in the page context: validateFile (bad type, empty, >2 GB, video ok), buildPlan (start/end clamp + 0.01 s, fades scaled, gain clamps ±, hint), sampleGainAt, computePeaks, formatClock/Bytes/SampleRate, channelText, extensionOf, exportBaseName, encodeWav (44 B + 4 B/frame).
- Files: bad type message, empty file message, undecodable file shows the decode message, 1 s stereo WAV named `clip.mp4` loads as "Video discarded; audio kept", duration/channels/rate/kept shown, trim/fade/gain edits and hints, Reset edits, Escape reset.
- Exports: WAV (0.2–0.7 s trim) header 44.1 kHz stereo, length 0.5 s ±60 frames, named `helpercove-audio-…wav`; MP3 at 128 kbps: MPEG-1 Layer III, 44.1 kHz, 128 kbps, ~0.5 s, decoded by ffmpeg with no errors, named `helpercove-audio-…mp3`.
- Cancel: a 60 s file shows Cancel during encoding; Cancel stops it with the cancelled message, hides the progress bar and unlocks the buttons.
- Layout: no sideways scroll at 320/768/1280 px with the panel open; waveform canvas painted in light and dark theme. Not run: Firefox/Safari, screenshots, real H.264/AAC MP4 (the browser's own decoder path is the same `decodeAudioData` call).
- Helpers and temp files are in `v1-site/hc-scratch/mp4to3/` (not in the repo).
