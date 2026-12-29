# Audio Converter (MP3, WAV, M4A, FLAC): Step 1 build
2026-12-28; built by Freebuff (Step 1 BUILDER / SELF_SMOKE); batch-27; DRAFT pending independent review.
Source: `src/audio-converter.html`, 1607 lines; raw 246,837 bytes; gzip-9 80,410 bytes. No dist built or stamped.
Zones: all 4 present (Zone 2 CSS + markup); 52 named functions in page code, each with a JSDoc header; 29 unique SEC anchors; 1 MSG object.
Inlined vendor: @breezystack/lamejs 1.2.7 (LGPL-3.0), unmodified `lamejs.iife.js`, 169,114 bytes, own script tag after Zone 4; sha256 `0be202ec162aa3042d5c5c4e6288ad326cff8cec7312c2894a0a91ad2f9aeda1`; defines `window.lamejs`.

| Tag | Line | Reason |
| --- | ---: | --- |
| [LIMIT] | 301 | 2 GB file, 4 h duration, 500 MB WAV output cap, 44.1 kHz stereo 16-bit, MP3 192/128/96 kbps |
| [DECISION] | 324 | all user-facing text in one MSG object (dynamic lines are functions in MSG) |
| [ASSUME] | 376 | browser `decodeAudioData` reads the listed containers only when it has the codec |
| [SECURITY] | 452 | untrusted file name, MIME type and size checked before any bytes are read |
| [SECURITY] | 662 | samples clamped to 16-bit, fixed ArrayBuffer, no strings or HTML built |
| [PERF] | 750 | MP3 loop: one 1,152-sample frame per step, yields every 8 frames |
| [DECISION] | 844 | memory only; no storage, no cookies |
| [ASSUME] | 845 | long files (up to 4 h) need large memory; the browser may refuse them |
| [SECURITY] | 1039 | output is a Blob URL; download name is fixed ASCII text, never the file name |
| [SECURITY] | 1100 | file bytes read with `file.arrayBuffer()` and decoded locally; never sent, stored or evaluated |

[TODO-REVIEW]: none open.

Features kept vs live: one audio file (picker + drag/drop, same accept list); validation (type/ext, empty, >2 GB, zero/NaN duration, >4 h); MP3 192/128/96 or WAV 16-bit PCM; stereo 44.1 kHz render with OfflineAudioContext; planned-output size line and WAV 500 MB refusal; progress bar (0-95% encode, 100% flush); Cancel during MP3 encoding; `<audio>` preview; UTC download name `helpercove-audio-converted-YYYYMMDD-HHMM.mp3|wav`; Reset, Blob URL revoke, pagehide revoke, AudioContext close; live engine helpers (limits, estimates, formatBytes, formatDuration, channelText, outputAudioName).
Changed vs live: LAME is inlined in the page (a CSP-safe lazy script load would need eval); ads, shared header, service worker and JSON-LD dropped; the page hue is `hue-text` per the build prompt.
Added: error alert + polite status both carry each error; Escape resets when idle; Convert stays clickable on the empty state so it can say what is missing (it is disabled only while busy/loading or when the plan is refused).

Self-check (headless Chromium via Playwright, file://, temp script outside the repo, 51 checks, 0 failed):
- load: 0 page errors, 0 console errors, 0 CSP violations, 0 network requests, `window.lamejs` present; `node --check` on the page script exit 0.
- empty input: #run-btn click -> "Choose an audio file to convert." (no NaN/Infinity/undefined); bad type, empty file and malformed `.mp3` each rejected with a message.
- 1 s stereo WAV fixture: decode readout; plan MP3 192 (24.0 KB) and WAV (176 KB); WAV convert -> RIFF/WAVE, 176,444 bytes, 16-bit stereo 44.1 kHz; MP3 192 -> 25,077 B, MP3 96 -> 12,528 B (smaller); MPEG frame sync present; download names correct; preview `blob:` URL; progress `aria-valuenow` 100.
- unicode + markup file name shown as text (no element injected); Reset restores the first state; Cancel on a 20 s file -> "Conversion cancelled.", no result shown, Convert usable again.
- helper limits: 2 GB and 4 h boundaries pass/refuse as specified; WAV cap refuses 2,835 s (500,094,044 B) and allows 2,834 s; estimates, formatBytes/formatDuration, channelText, extensionLabel, sampleRate, UTC name, mono->stereo WAV, missing encoder rejects with code `encoder-missing`.
- layout 320/768/1280 px: no sideways scroll; theme button -> dark; no storage or cookies written.

[IMPROVE] A 4 h input needs very large memory (decoded + rendered + encoded copies); the browser may refuse it. Kept from the live tool.
[DECISION] The vendor script runs at load (no eval under the page rules); it only defines `window.lamejs`, no side effects.
