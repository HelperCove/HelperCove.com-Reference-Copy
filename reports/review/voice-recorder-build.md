# Batch-34 build report — voice-recorder (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/voice-recorder.html` — 274,098 bytes raw (2,307 lines), 87,281 bytes gzip.
- Main script: 1,993 lines; inlined vendor: `@breezystack/lamejs` 1.2.7 `lamejs.iife.js` (169,216 bytes, LGPL-3.0, unmodified) in its own `<script>` block for MP3 export only.
- Zones: Zone 1 receipt Y · Zone 2 CSS + Markup Y · Zone 3 Pure Logic Y · Zone 4 DOM Controller Y (8 exact zone markers).
- Functions: 80 (all with JSDoc headers; 84 `/**` blocks including 4 internal helpers). Anchors: 29 unique `[SEC:]` names. One `MSG` object. CSP P0 exact (connect-src 'none').

## Tag table (line numbers in the file)
| Line | Tag | Text |
|---|---|---|
| 315 | [LIMIT] | Recording cap 20 minutes; import cap 100 MB and 60 minutes; output 44.1 kHz stereo. |
| 332 | [ASSUME] | Plain text for every message; callers put these strings into textContent only. |
| 817 | [SECURITY] | Sample values clamped to [-1, 1] before the 16-bit write; no user string enters the header. |
| 972 | [DECISION] | All clip data lives in page memory only; no storage API and no blob-held state. |
| 1691 | [DECISION] | A source with 3 or more channels keeps only the first two to stay stereo at export. |
| 1708 | [SECURITY] | Local files are read as bytes and decoded in memory; file names go to textContent only. |
| 1986 | [SECURITY] | Blob object URLs are created locally, clicked once and revoked. |
| 497, 547, 671, 705, 816, 864 | [PERF] | Silence scan, gate loop, resample loop, process copy, WAV write, MP3 slice yield. |
| — | [TODO-REVIEW] | None left open. |

## Built vs spec
- Record: Record/Stop button, live level meter, `m:ss` timer, level hint; 20-minute cap with 10-minute warning and auto-stop; `getUserMedia({audio:true})` only on click; preferred MediaRecorder type list; decode with `decodeAudioData`; all tracks stopped on Stop, reset and `pagehide`; plain messages for denied permission, no device, missing API.
- Import: picker + drop zone; size cap 100 MB, length cap 60 minutes; decode error message; inline Replace clip / Cancel prompt when the clip has edits; file path stays usable when recording is blocked (`file://` shows the spec message and disables Record).
- Editor: canvas waveform with ruler-free bars, trim shading, draggable handles, keyboard handle moves (Left/Right = start, Shift+Left/Right = end, 0.01 s), trim start/end inputs, fade in/out 0–10 s, gain −24..+12 dB, Play/Pause/Stop, Loop, Reset edits, A/B Original/Cleaned. Space toggles preview when focus is not in a field.
- Clean up (off by default): Auto-trim silence, threshold −60..−20 dBFS (default −40), min silence 0.1–2.0 s (default 0.3); noise gate threshold/attack/release/depth; Normalize target −1 or −3 dBFS.
- Export: WAV (44.1 kHz, 16-bit stereo, 44-byte RIFF header) and MP3 (128/192/256/320 kbps, default 192) with `Encoding… N%` label; filenames `helpercove-voice-YYYYMMDD-HHMM.wav|mp3`; neither control disabled while recording or without a clip.
- Pure helpers: `detectSilenceTrim`, `applyNoiseGate`, `peakNormalize`, `processChannels`, `sanitizeSettings`, `clampTrim`, `effectiveFades`, `fadeGainAt`, `dbToLinear`, `floatToPcm16`, `encodeWav`, `encodeMp3` (+ `resampleChannels`, `voiceFileName`).

## Self-check (Node, temp copy outside the repo)
- Extracted Zone 3 and the vendor script; `node --check` passed on both scripts and the vendor.
- 21/21 checks passed: WAV 1.0 s stereo 44.1 kHz = 176,444 bytes and RIFF size 176,436; 1.0 s mono = 50 windows; silence+tone+silence trims to 1.00–2.00 s; 0.25 s leading silence kept; all-zero clip → wholeQuiet; gate steady 0.12589 and loud gain 1; attack ramp monotonic, max step = upStep (0.004535) and 221 samples full scale; normalize −12 → −1 dBFS gives +11.0000 dB and peak 0.891251; silent normalize skips with gain 1; fades 10/10 on 4 s → 2/2; clampTrim(5,4,10) → "Start must be before end"; settings clamp; process trim length; resample 48k→44.1k length; filename pattern; MP3 encode of 0.25 s stereo returns 6,896 bytes and progress 100.
- Static scan of the main script: CSP meta exact P0; zero `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`, `alert(`, `confirm(`, `prompt(`; all element ids used by the script exist in the markup.
- Browser run: not done in Step 1 (no live microphone in this session); drag, recording, theme and 320 px layout are untested here.

## Notes
- [DECISION] Sources with more than 2 channels keep the first two.
- [DECISION] MP3 export slices 64 LAME blocks per `setTimeout(0)` yield to update the progress label on the main thread (no Worker in P0).
- [ASSUME] Gate gain starts at 1 and ramps to the block target; `file://` disables Record with the spec message.
- Vendor grep: the inlined LAME file contains one `http://www.mp3dev.org/` string (LAME version text, not a request) and no `</script`, `innerHTML`, `eval`, `fetch` or storage tokens; kept unmodified per LGPL-3.0.
