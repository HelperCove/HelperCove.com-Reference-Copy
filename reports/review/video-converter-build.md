# video-converter — Step 1 build report (Freebuff, 2026-12-28)

File: `src/video-converter.html` — 851,272 B raw / 224,828 B gzip (-9), 1,653 lines. Budget <= 10 MB / <= 3 MB: OK.
Zones: Y. Zone 1 receipt (lines 1-19); Zone 2 CSS 28-123, markup 127-274; vendor script 275-282 (Mediabunny 1.66.8, 767,157 B inlined, only the final `export{...}` changed to a returned object setting `globalThis.Mediabunny`); Zone 3 pure logic 343-1167; Zone 4 DOM controller 1169-1650.
Functions: 48 named functions (Zone 3 pure helpers + engine wrappers + Zone 4 controller), 50 JSDoc headers. Anchors: 25 `[SEC:]`, all unique.
CSP: P2 exact line, `connect-src 'none'` (wasm-unsafe-eval, worker-src blob:, media-src blob:). Body: `tool hue-text`. Details: 4, all closed. No innerHTML/outerHTML/document.write/eval/new Function/storage; no http(s) links in code (only the template GitHub links).

## Tag table
| Line | Tag |
|---|---|
| 345 | `// [LIMIT]` limits block (2 GB, 30 min, 1920 px, 1-60 fps, 600 s hint, yield 4 frames, probe 60) |
| 368 | `// [DECISION]` fixed bitrate table per bucket and quality, no CRF search |
| 691 | `// [DECISION]` download name is generated (UTC stamp), never the source file name |
| 788 | `// [SECURITY]` `loadSource`: untrusted local file parsed by Mediabunny; limits checked before decode |
| 1035-1037 | `// [SECURITY]`, `// [PERF]`, `// [ASSUME]` `convertSource`: local file only, main-thread loop with frame yield, no worker / no ffmpeg.wasm, even dimensions + probed codec |
| 1362 | `// [SECURITY]` `handleFile`: type and size checked again (drop bypasses accept=), file text via textContent only |
| TODO-REVIEW | none open |

## Anchors (line): constants 344, format-table 367, messages 388, engine-error 434, format-helpers 450, dimensions 531, bitrate 558, pad-rect 591, converter-helpers 615, capabilities 730, load-source 787, codec-wrappers 849, muxer 902, export 1034, state 1170, messages-ui 1191, result 1257, support-ui 1297, plan 1326, file-load 1361, convert 1438, events-wire 1529, theme 1582, web-only 1625, init 1638.

## Features vs live copy (`v1-site\VideoConverter`)
Kept: picker + drag/drop; video readout (size, length, fps, audio); format MP4 (H.264+AAC) / WebM (VP9/VP8+Opus); resolution Original/1080p/720p/480p; quality; frame-rate cap 30/60/24/15; audio bitrate 128/96/64; planned size line; long-video hint; phone large-file hint; >1080p note; progress with frame count and ETA; Cancel (AbortController); result preview + download; Reset; same limits (2 GB, 30 min, 30-minute input, 12 Mbps top); same output name pattern; same format-unavailable messages.
Added (v2 shell): P2 CSP meta, Design B signs shell (band, workspace card, keep block, prose, footer with 2 closed details), theme toggle (memory only), file:// web-only hiding, `#run-btn` stays clickable on the empty page and shows "Add a video first…", Escape resets.
Dropped: ad slots, AdSense script, JSON-LD/OG/canonical SEO tags, shared site header/footer, "keep this tab open" line, multi-clip trim/gap path of the shared engine (unused by the converter), old `convertBtn` id (now `run-btn`), old `status` id (now `status-msg`). All other ids kept.

## Self-check (run on the built file, temp scripts outside the repo)
- Node smoke (35 checks, PASS): vendor global loads and exposes Input/Mp4OutputFormat/WebMOutputFormat/BufferTarget/VideoSampleSink/AudioBufferSink/CanvasSource/BlobSource/ALL_FORMATS/Quality; outputDimensions (1080p, 4K cap, 480p, portrait, no upscale); bucket; bitrate; estimateSize (60 s 1080p = 60.96 MB); padRect; acceptsVideoFile; validateOptions; durationOk; chooseFormat; outputFileName; planOutput; both script blocks compile.
- Playwright Chromium on file:// (PASS): 0 console errors, 0 external requests, empty `#run-btn` click shows a message, theme button swaps light/dark and label, 0 px sideways scroll at 320 px, web-only blocks hidden on file://, a .txt file is rejected with the error box, Reset works.
- Real conversion (PASS): 1 s 320x180 WebM made with MediaRecorder, loaded, plan line shown, converted to WebM, result preview + download blob with name `helpercove-video-converted-20261228-1934.webm`, 0 console errors.
- Not run: audio-track conversion (the synthetic clip had no audio), MP4 (H.264) encode, 2 GB / 30 min limits, full Big 5 rubric (gate + QA do those).

## Notes for reviewers
- [DECISION] Video encode runs on the main thread with a yield every 4 frames (live engine did the same; Mediabunny + WebCodecs need no worker).
- [IMPROVE] A worker OffscreenCanvas path could keep the UI smoother on long videos; left out to stay close to the reviewed live engine.
- The vendor bundle is the live file byte-for-byte except its last `export{...};` statement, replaced by `return {...};` inside an IIFE with "use strict".
