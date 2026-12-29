# screen-recorder — Step 1 BUILD REPORT (Freebuff, 2026-12-28)

- File: `src/screen-recorder.html` — 2,009 lines; 104,130 B raw / 27,784 B gzip.
- CSP: P2 exact (`connect-src 'none'`; `worker-src blob:` and `media-src blob:` allowed for the live blob media; no wasm or worker code is shipped).
- Zones: Zone 1 receipt Y; Zone 2 CSS + markup Y; Zone 3 pure logic Y; Zone 4 DOM controller Y.
- Functions: 64 (JSDoc header on every one). Anchors: 31 `[SEC:]` (all unique). `MSG` object holds all text.

## Anchor table (line numbers, current file)
constants 362, messages 384, format-time 438, mime-pick 499, geometry 529, trim-range 592, audio-mix 617, file-names 633,
error-text 685, wav-encode 730, state 788, dom-refs 798, mode-ui 880, support 912, preview-cam 991, bubble-compose 1072,
audio-setup 1160, level-meter 1200, countdown 1238, start 1290, stop 1466, finalize 1522, trim-ui 1614, save-blob 1646,
export-trim 1671, export-wav 1800, reset 1850, cleanup 1873, events 1894, theme 1942, web-only 1990.

## Risk tag table
| Tag | Line | Note |
| --- | --- | --- |
| `[LIMIT]` | 370 | MIN_TRIM_SECONDS 0.1 s |
| `[LIMIT]` | 371 | MAX_TRIM_SECONDS 600 (trim re-record cap, 10 min) |
| `[LIMIT]` | 372 | MAX_WAV_SECONDS 600 (WAV export cap, 10 min) |
| `[LIMIT]` | 373 | LONG_WARN_SECONDS 1800 (30 min warning) |
| `[LIMIT]` | 374 | VIDEO_BITRATE 4,000,000 bps |
| `[LIMIT]` | 377 | MAX_CANVAS_WIDTH 1280 px (bubble canvas) |
| `[LIMIT]` | 380 | LEVEL_FFT_SIZE 256 |
| `[SECURITY]` | 1073 | bubble canvas draws local capture streams only |
| `[ASSUME]` | 1161 | system audio only arrives when the picker's Share audio box is ticked |
| `[SECURITY]` | 1647 | local Blob saved through a short-lived blob: URL anchor |
| `[DECISION]` | 1672 | trim re-records via captureStream in real time (max 10 min), no inlined Mediabunny/WebCodecs |
No `[TODO-REVIEW]` left open. `[ASSUME]` at 1161 is for the security/QA reviewers to confirm.

## Features vs live copy (v1-site\ScreenCameraRecorder)
- Kept: screen / camera / screen + camera bubble modes; microphone and system-audio mix (mic 1.0, system 0.7 via Web Audio);
  3-2-1 countdown; 30/15 fps; 720p/1080p camera; camera picker + camera preview; bubble size small/medium/large (22/30/38%);
  bubble corner 4 corners; pause/resume; elapsed timer (paused time excluded); 30-minute memory warning; level meter; MIME pick
  (MP4 first, then WebM VP9/VP8); review player; trim sliders (0.01 s step, 0.1 s minimum); 10-minute trim limit; download
  original or trimmed; audio-only 16-bit WAV export; record-again confirm; beforeunload/pagehide cleanup; browser Stop-sharing
  track `ended` path; all live messages and limits (same MSG texts, same constants).
- Added: Design B "Signs" shell, `[SEC:]` anchors, JSDoc headers, `#run-btn` / `#status-msg` ids for the deterministic gate.
- Dropped: ad slots, Google ad script, shared site header/footer/service worker/offline manifest, JSON-LD and breadcrumbs (old site).
- Changed: trim is a real-time re-record via `video.captureStream()` + `MediaRecorder` in this tab instead of Mediabunny 1.66.8
  (767 KB) + WebCodecs. The page stays one file; the result is one more re-encode and takes the clip's length in real time.
  Audio WAV writer is the live 16-bit PCM encoder rewritten inline (44-byte RIFF header, stereo).

## Self-check (run on the source file opened from file:// on a temp Chromium profile, offline context)
- `node --check` on the inline script: OK. Zero `innerHTML/outerHTML/document.write/eval/new Function`, zero storage, zero network APIs.
- Chromium (Playwright, offline context) file:// load: 0 page/console errors, 0 requests, 0 CSP violations; `[data-web-only]` hidden;
  body class `tool hue-text`; footer ledger link + 2 closed `<details>`; 1 `h1`; skip link present.
- Empty/start click: `#run-btn` stays clickable; headless shows the named error text, no `NaN/Infinity/undefined`, no page error.
- Layout: no sideways scroll at 320/768/1280 px. Theme button flips light/dark; contrast checked in both: body 10.37/11.67,
  band h1 16.48/17.14, start button 16.48/17.14.
- Pure helpers exercised in page: formatTime, formatTimePrecise, bubbleRect, fitRect, trimRange (ok/bad/reversed), audioMixPlan,
  pickMimeType, exportFileName, audioExportName, formatBytes, errorMessage, clockElapsed, screenCaptureSupported, floatToPcm16,
  encodeWav (RIFF/WAVE header, byte length); mode switching shows/hides bubble and camera options; review trim UI full/sub-range/0.1 s edge.
- Not run: real screen/camera capture and real trim playback (needs a user gesture and a device; listed for Step 5 QA/browser run).
