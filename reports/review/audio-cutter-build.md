# Audio Cutter / Trimmer: Step 1 build
2026-12-28; built by Freebuff (Step 1 BUILDER / SELF_SMOKE); batch-27; DRAFT pending independent review.
Source: `src/audio-cutter.html`, 2087 lines; raw 270,229 bytes; gzip-9 85,314 bytes. One file, P2 CSP.
Zones: all 4 present. 78 named functions (all with JSDoc headers), 19 [SEC:] anchors, 40 MSG entries.
Vendor: `@breezystack/lamejs` 1.2.7 `lamejs.iife.js` (169,114 bytes, LGPL-3.0) inlined unmodified in Zone 3 after `[SEC:vendor-lamejs]`, marked `[DECISION]`; used only for MP3 download. Vendor code is excluded from the function count.

| Tag | Line | Reason |
| --- | ---: | --- |
| [DECISION] | 351 | lamejs inlined unmodified so the page stays one offline file (no CDN, no separate file). |
| [LIMIT] | 392 | 10 clips; 100 MB and 60 min per file; 2 h joined; fades 0..10 s; gain -24..12 dB; gap 0..10 s; bitrates 128/192/256/320. |
| [PERF] | 768 | MP3 encoding yields every 8 chunks of 1152 samples. |
| [DECISION] | 833 | No browser storage: edits are not saved across reloads. |
| [SECURITY] | 1073 | Picked/dropped files pass type, size, clip-count, decode, length and total checks first. |
| [ASSUME] | 1074 | `decodeAudioData` supports the listed formats; failure shows one clear message. |
| [PERF] | 1216 | Peaks capped at 2048 buckets; one bar per pixel column. |
| [LIMIT] | 1628 | Offline render frames capped at 2 h x 44.1 kHz. |
| [SECURITY] | 1721 | Download uses a local Blob URL only; revoked after 1.5 s. |

[TODO-REVIEW]: none open.

Features kept from the live tool (`v1-site\AudioTrimmerJoiner`):
- Multi-file add by picker or drag/drop (MP3, WAV, OGG, OGA, M4A, AAC, FLAC); up to 10 clips; per-file 100 MB and 60 min; 2 h joined limit.
- Clip list with order (Up/Down), Remove, selection; gap 0..10 s between clips; total duration readout.
- Clip editor: waveform canvas with time-based peaks, highlights for fades, trim start/end handles (pointer drag + keyboard sliders, 0.05 s steps), numeric trim start/end, trimmed length, fade in/out, volume gain, Reset trim; hints when a value is adjusted.
- Transport: Play/Pause, Play selection, Stop, playhead and `m:ss.mmm / m:ss.mmm` readout.
- Join preview with `m:ss.d / m:ss.d` readout; Download WAV (16-bit stereo 44.1 kHz PCM); Download MP3 (128/192/256/320 kbps, lamejs, progress); file names `helpercove-audio-YYYYMMDD-HHMM`.
- Limits message when the edit is over 2 hours; export/preview buttons disabled until a valid project exists.
- Two-step Clear all (press again to confirm).

Changed vs live:
- Edits are not auto-saved in `localStorage` (v2 rule: no storage). Gap, bitrate and trims reset on reload.
- Licences/ads/shared header/footer/service worker/JSON-LD/site analytics of the old site are dropped (v2 shell has its own header, footer and 2 closed details).
- lamejs is inline in the page instead of a separate vendor file.
- The old page's tests folder is not ported.

Self-check (headless Chromium, page opened from `file://`, test files in the system temp folder, deleted after):
- CSP P2 meta present and exact; 0 console errors, 0 page errors, 0 external requests including during MP3 encode.
- Two synthetic WAV files added: 2 clips, total 0:02.500, editor shown, 2 handles, waveform drawn.
- Trim end 0.5 s -> `0:00.500`; trim start 0.9 s adjusted to 0.49 with the hint message; Reset trim restores 0:01.000.
- Fades 0.3 s, gain -6 dB, gap 1 s -> total 0:03.500; handle keyboard ArrowRight moved start 0 -> 0.05 s.
- Clip order moved; preview readout `0:00.0 / 0:03.5`; WAV download 617,444 bytes; MP3 download 84,636 bytes (frame sync FF FB); status messages shown.
- Bad file `note.txt` rejected with the "not an audio file" message; two-step Clear all empties the list; theme button switched light -> dark.
- JavaScript off: H1 and text visible; 4 closed `<details>`. No sideways scroll at 320, 768 or 1280 px with and without a clip.
- Static: no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, storage APIs, `fetch` or XHR in page code; `textContent` only; `node --check` on the inline script passes.

[IMPROVE] M4A/AAC and FLAC decode depends on the browser's own `decodeAudioData` support (message shown on failure). Long files are decoded in memory as one AudioBuffer per clip; 10 clips at 60 min each is bounded by the 2 h joined limit only after decoding, so a very large valid clip can still be decoded before it is rejected for total length.
