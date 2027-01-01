# Voice Changer — Freebuff Step 1 Build Report

- **File:** `src/voice-changer.html` — 1,979 lines, 258,594 bytes raw, 82,931 bytes gzip (includes the inlined encoder).
- **Zones:** Y/Y/Y/Y (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). Zone 3 = lines 312–1065; Zone 4 = lines 1066–1976.
- **Functions:** 59 named functions (14 async/pipeline helpers, 17 inlined-lamejs-free helpers counted separately; every page function has a JSDoc header).
- **Anchors:** 43 `[SEC:]` anchors.
- **CSP:** exact P0 meta line from `src/template-master.html` (`connect-src 'none'`). Inline library: `@breezystack/lamejs` 1.2.7 (LGPL-3.0), unmodified browser IIFE, inlined in its own `<script>` tag after Zone 2; credit and link in prose. No external resources, no network, no storage, no Worker, no WASM.

## Risk and review tags

| Tag | Line | Note |
| :--- | ---: | :--- |
| [LIMIT] | 314 | 5 minutes, 100 MB file, pitch −12..+12 caps |
| [DECISION] | 315 | Phase-vocoder window 2048, 1/4-window hop; effect values named |
| [ASSUME] | 802 | Old Radio filter order and biquad Q = 0.7071 (spec names no Q) |
| [ASSUME] | 851 | Phase-vocoder and resampler settings follow the spec; measured in this report |
| [SECURITY] / [DECISION] | 979 | Inlined lamejs 1.2.7 for MP3 export only; output built in memory |
| [SECURITY] | 1168 | Browser decoder is the only parser; local bytes only |
| [DECISION] | 1305 | Playback via Web Audio, not `<audio>` (P0 blocks blob: media) |
| [SECURITY] / [LIMIT] | 1502 | File enters via FileReader; 100 MB and 5-minute caps run before processing |
| [SECURITY] | 1559 | Microphone only on Record click; tracks stopped on Stop/Clear/pagehide |
| [SECURITY] | 1807 | Download link points only to the in-memory blob: URL, revoked on Clear/replace |

No `[TODO-REVIEW]` items.

## Built vs the spec

- Pure functions: `PRESETS`, `EFFECTS`, `validateSemitones`, `validateDuration`, `validateEffect`, `semitonesToRatio`, `filenameFor`, `formatDuration`, `resampleLinear`, `fft(re, im, inverse)`, `phaseVocoderStretch`, `pitchShiftChannel`, `applyEffect` (robot 55 Hz ring modulation, radio 300 Hz HP + 3.4 kHz LP + tanh(3x), echo 220 ms / 0.35 / 0.35), `processChannels`, `encodeWav`, `encodeMp3`.
- UI: file picker + drop zone, Record/Stop microphone (auto-stop at 300 s), input/output waveform canvases, presets (Deep, Squeaky, Chipmunk, Robot, Old Radio, Echo), pitch slider + number input with inline `aria-invalid` message, effect select, WAV/MP3 format + bitrate selects, Process, Cancel processing, Play original / Play processed, Clear audio, Download link, status and error lines, two-column-free single card layout for 320/768/1280 px, light/dark themes, skip link, labels, focus styles, 2 footer details + 3 FAQ details, prose and credits.
- Limits and messages: 100 MB and 5-minute caps, decode error, empty clip, MP3 failure falls back to WAV with "MP3 encoding failed — download WAV instead."; local-date file names `helpercove-voice-YYYYMMDD.wav|mp3`.
- State: memory only, no storage; load token ignores stale async decodes; Clear resets input, result, players, canvases, statuses and any job.

## Self-check

- Node 41/41 checks on the extracted Zone 3 code (temp script outside the repo, with the vendor file loaded in the same context): test cases 1–11 (ratio, validation, 440 Hz pitch shift +5/+12/−5/−12: 586.8 Hz (+0.09%), 880.2 Hz (+0.02%), 325.7 Hz (−1.20%), 220.7 Hz (−0.33%), all 44,100 frames; mono→stereo; 48 kHz→44.1 kHz = 44,100 frames; robot sidebands at ~385/495 Hz, mean ≈ 0; WAV = 176,444 bytes; `formatDuration(65.4)` = `1:05.4`; MP3 encode 1 s at 192 kbps produced bytes; cancel returns null; empty input).
- Static scans on the whole file: `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `XMLHttpRequest`, `fetch(`, `WebSocket`, `sendBeacon` — all 0 hits. Exactly one P0 CSP meta line.
- Not run: browser/DOM, microphone, AudioContext decode/playback, canvas rendering, download click. These need the QA browser run.

## Notes

- [DECISION] Playback uses Web Audio (`AudioBufferSourceNode`) so no `media-src` is needed and the page stays P0. The "players" are Play original / Play processed buttons with status lines, not `<audio>` elements.
- [DECISION] `encodeWav` is synchronous (fast enough, ~0.1 s per 5-minute stereo clip); `encodeMp3` is async and yields each 4,096-frame block.
- [IMPROVE] A 5-minute stereo clip needs about 20,000 FFT frames per channel on the main thread; the page stays responsive through yields, but a full 5-minute run may take tens of seconds.
