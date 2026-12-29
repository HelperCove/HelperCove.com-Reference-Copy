# trim-video — Step 1 BUILD REPORT (Freebuff, 2026-12-28)

- Tool: Trim / Cut Video (rank 57, live `/file-and-text/video-trimmer-joiner/`, live copy `v1-site\VideoTrimmerJoiner\`)
- File: `src/trim-video.html` — 2,010 lines, 879,179 B raw / 232,984 B gzip (excl. gate minify). Temp minified copy (`build_and_stamp.minify_html` called from a temp script, gate NOT run): 838,660 B raw / 222,698 B gzip. Budget: <= 10 MB / <= 3 MB.
- Zones: Y (4 markers: ZONE 2 CSS + Markup, ZONE 3 lines 393-1194, ZONE 4 lines 1196-2007). Vendor block lines 325-390.
- Engine: Mediabunny 1.66.8, MPL-2.0, inlined in the page (767 KB, 1 line). Only the trailing `export{...}` clause is rewritten to `globalThis.HC_MB` (IIFE, 145 exports); library code otherwise unmodified. No ffmpeg.wasm.
- CSP: P2 exact line from docs/01 s10 (`connect-src 'none'; worker-src blob:; media-src blob:`); no models, no `hc-models` meta, no fetch/XHR/storage.
- Function count: 68 function/class declarations (66 named + class EngineError + IIFE init), 84 JSDoc blocks, 45 `[SEC:]` anchors (list below).
- [SEC:] anchors: constants 394, formats 415, messages 431, error 454, math-helpers 468, trim-range 491, timeline 532, frame-map 558, dimensions 602, bitrate 638, pad-rect 654, time-format 672, bytes-format 708, file-name 723, engine-boot 736, encode-support 755, file-load 780, video-decode 839, audio-decode 852, export-encoder 866, export-mux 893, export-audio-helpers 935, export-video 990, export-audio 1069, export 1117, dom-refs 1197, state 1222, ui-messages 1236, render-preview 1288, transport 1333, trim-apply 1423, waveform 1459, render-queue 1546, export-summary 1597, clip-ops 1626, file-add 1711, export-run 1751, events-files 1858, events-transport 1867, events-export 1887, events-keys 1898, busy-ui 1919, controller 1935, theme 1959, web-only 1997.

## Risk tag table (line numbers in src/trim-video.html)
| Tag | Line | Note |
| --- | --- | --- |
| [LIMIT] | 397 | 2 GB / 30 min per file; 10 min and 1080p per export; 0.1 s minimum range |
| [LIMIT] | 528 | gap clamped 0..5 s |
| [PERF] | 564 | frame map bounded by 10 min x 60 fps (about 36,000 entries) |
| [LIMIT] | 608 | output long edge 1920 px; even sizes |
| [SECURITY] | 785 | file parsed only by the inlined demuxer; nothing sent |
| [LIMIT] | 898 | export buffer under the 10-minute 1080p cap |
| [PERF] | 1009 | yields every 4 frames during export |
| [LIMIT] | 1074 | audio length has the same 10-minute cap |
| [LIMIT] | 1123 | export capped at 1080p, 10 min, 60 fps |
| [DECISION] | 1124 | encoding on main thread (async WebCodecs + yield), like the live tool; no worker |
| [PERF] | 1463 | waveform samples every 1/64th sample (600 bins) |
| [SECURITY] | 1781 | local blob result URL; previous URL revoked |
| [TODO-REVIEW] | none | |
| [ASSUME] | none | |

## Features kept / added / dropped vs live
- Kept: multi-file add by drop zone or picker; clip list with select, move up/down, split at playhead, remove; preview canvas (video only); Play/Pause, scrub, time readout; In/Out text inputs, Set In, Set Out, Reset trim; keyboard Space, arrows (one frame), I/O; 600-bin waveform with trim shading and playhead; export panel (MP4/WebM, resolution original/1080p/720p/480p, quality, fps cap 30/60, gap 0..5 s); output summary with size estimate; 10-minute warning and "Use first 10 minutes"; export progress, cancel, result box and download; auto-switch format when the chosen encoder is unsupported; silent export when audio encode is missing; 4K downscale note; phone size note; beforeunload; visibility note; 2 GB / 30 min rejections; result filename `helpercove-video-YYYYMMDD-HHMM.ext`.
- Added: `window.__TV2__` read-only test hook (same idea as live `window.__VTJ__`); all user errors in one `MSG` object; queued `#run-btn` stays visible and clickable on the empty state (shows `MSG.NEED_CLIP`; required by the Big 5 empty-input gate check).
- Dropped: shared site header/gear settings, ad slots, JSON-LD/FAQ/glossary/adsbygoogle (out of scope for the v2 page); wake lock kept optional; live `files` shared assets are now inline.
- Changed: the page renders the editor (preview, clips, export panels) on load with the empty state visible; live hid the editor until a file loaded.

## Self-check (temp copies, headless Chromium 161 / Node 26; repo untouched by tests)
- `node --check` on vendor script, page script, minified dist scripts: OK.
- Pure logic: 40 assertions on trimRange, clipDuration, clipStartTimes, totalDuration, frameTimeMap (gap black frames), outputDimensions (4K, portrait, odd), resolutionBucket, bitrateFor, padRect, formatTime, parseTime, formatBytes, exportFilename, mb() no-engine error, MSG texts: PASS.
- Chromium file:// offline (src and a temp stamped copy): 0 requests beyond the page, 0 console/page errors, 0 CSP violations; `#run-btn` click on empty gives "Add a video first. Drop an MP4 or WebM file on the box above." (no NaN/undefined); theme toggle light<->dark; 320 px no sideways scroll (scrollWidth 320); a text file is rejected with the unsupported message and "No video was added.".
- Chromium real files (offline): sample.webm add (640x360, 24 fps, audio), trim 0.2-1.0, split at 0.6, move, export WebM -> download `helpercove-video-20261228-1939.webm` 111 KB; sample.mp4 add, same edits, export MP4 -> download `helpercove-video-20261228-1940.mp4` 219 KB; 0 errors.
- Not run: gate (`build_and_stamp.py` / Playwright specs), MP4 auto-switch path, cancel mid-export, real 4K/10-min boundary files, contrast measurement, full Big 5 matrix.

## Notes for review
- [DECISION] Encoding runs on the main thread (async WebCodecs, yield every 4 frames) like the live tool; no worker is used, so the engine is not copied into a blob worker. The P2 CSP still allows workers/WASM/blob media.
- [DECISION] Editor panels are visible on the empty state so the export button (`#run-btn`) is clickable and explains itself, as the Big 5 gate check expects.
- [ASSUME] Mediabunny 1.66.8 inline form (export clause -> `globalThis.HC_MB`) behaves the same as the ESM import; verified by Node load (145 exports) and by real Chromium MP4 + WebM exports of trimmed/split clips.
- [TODO-REVIEW] None open.
