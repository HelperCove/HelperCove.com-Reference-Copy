# Ringtone Maker build report — Freebuff (Step 1 BUILDER / SELF_SMOKE)

- File: `src/ringtone-maker.html` — 1,548 lines; 75,364 bytes raw; 20,596 bytes gzip (level 9).
- Zones: Z1 Y, Z2 Y, Z3 Y, Z4 Y (markers exact; 4 zones).
- Functions: 46 named functions (all with JSDoc headers; helpers `writeAscii`, `parseColor`, `snapTime`, `plainFromAudioBuffer`, `plainToAudioBuffer` added to the spec names).
- [SEC:] anchors: 35, all unique (list below).
- CSP: exact P0 meta line from `src/template-master.html` (`connect-src 'none'`). No network, no storage, no worker/wasm, no external file. No `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`.

## Tag table (line numbers)

| Tag | Lines | Notes |
| :--- | :--- | :--- |
| [SECURITY] | 297, 459, 747 | strict time regex; WAV byte builder; local file read |
| [LIMIT] | 251 | `LIMITS` block (50 MB, 10 min, 0.5–40 s clip, 30 s warn, 2 s fade) |
| [DECISION] | 268, 433, 1319 | extra message wording; fade ramp `i/(N-1)`; M4R stop timer |
| [ASSUME] | 1088 | decoded sample rate (context rate) is used for the exported WAV |
| [PERF] | 529 | one-pass peak reduction; waveform drawn with one `putImageData` |
| [TODO-REVIEW] | — | none left open |

All [SEC:] anchors:
```
250 constants  266 messages  296 parse-time  317 format-time  335 parse-fade  352 format-size
367 validate  394 slice  425 fades  458 wav-encode  522 wave-peaks  554 plain-buffer
575 constants-ui  577 state  611 format-support  653 render-status  668 busy-ui  683 render-length
700 render-result  746 file-read  765 decode  803 player-buffer  819 render-wave  905 events-wave
985 events-fields  1004 events-options  1029 events-load  1108 controller  1130 preview
1218 encode-m4r  1331 events-export  1395 events-reset  1424 theme  1475 web-only  1488 events-wire
```

## Built vs the spec

- Purpose, inputs and defaults: file picker + drop zone (MP3/WAV/M4A/OGG/FLAC, 50 MB, 10 min); waveform canvas with two drag handles; Start/End fields `00:00.00` / `00:30.00` or file length; live length line; Preview selection and Stop preview; Fade in/out 0–2 s (default 0.25 s); Format select WAV default, M4R added only when `MediaRecorder.isTypeSupported('audio/mp4')`, else the spec note shows; Make ringtone; Reset (0 / min(30 s, duration) / 0.25 s, closes AudioContext).
- Outputs: result line with name, duration, sample rate, channels, file size; Download link (`ringtone.wav` / `ringtone.m4r`); 30 s warning; errors in place of a result.
- Rules and messages: all 9 spec messages used verbatim; 6 extra messages chosen where the spec is silent (`noAudio`, `outsideAudio`, `clipTooShort`, `invalidBuffer`, `emptyResult`, and fade range text), all in `MSG` and listed under [DECISION].
- Pure helpers named in the spec: `parseTime`, `formatTime`, `sliceBuffer`, `applyFades`, `encodeWav`.
- SEO title and meta description: exact spec strings. FAQs: all 3 spec FAQs as closed `<details>`.
- M4R export: `MediaRecorder` (`audio/mp4`) from a `MediaStreamAudioDestinationNode`, stopped at clip end, 5 s guard timer, 0-byte or error → spec failure message. Not run in a browser here (no browser check done).
- Devtools: none. No library, no CDN. File picker accept list + `.ext` names.

## Self-check

- Node (temp script outside the repo, Zone 3 extracted from the page): 59/59 checks pass — WAV header + byte counts for test 2 (88,244 B, byte rate 88,200, block align 2) and test 3 (529,244 B, 132,300 frames, 2 channels), interleave order, tests 4, 5, 6 (first ramp sample 0, last ramp sample = source, N = 11,025), 7, 10; `parseFade`, `formatTime` round trips, `computePeaks`, error paths, input buffers not mutated.
- Whole inline script parsed with `vm.Script` (syntax OK).
- Not run: browser rendering, drag handles, preview audio, M4R recording, theme/a11y at 320/768/1280 px (left to Step 2/5).

## [DECISION] / [IMPROVE] notes

- [DECISION] Fade factor is `i/(N-1)` over the N ramp frames so test 6 holds ("first sample 0, last sample of ramp equals source sample"); the spec text says `i/N`.
- [DECISION] Validation order: fade sum vs clip is checked before the 2 s fade range so test 7 (25+25 s on 30 s) reports "Fade times are longer than the selected clip".
- [DECISION] Extra messages and M4R fallback handling (paragraph 2 above) where the spec gives no wording.
- [IMPROVE] M4R length may differ by a few ms from the clip because MediaRecorder start/stop timing is not sample exact.
- [IMPROVE] AudioContext is re-created after Reset; decoded buffers keep the first context's sample rate (same device rate in practice).
