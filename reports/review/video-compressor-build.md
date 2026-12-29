# video-compressor — Step 1 build report (Freebuff, 2026-12-28)

- File: `src/video-compressor.html`. Raw 890,371 B / gzip 235,242 B. Minified estimate 844,085 B / gzip 223,921 B.
- Zones: Zone 1 Y, Zone 2 Y (CSS + markup), Zone 3 Y, Zone 4 Y. CSP: P2 exact (connect-src 'none'; wasm-unsafe-eval, worker-src blob:, media-src blob:). No `hc-models`.
- Function count: 63 named functions (74 JSDoc headers incl. inner helpers). 34 `[SEC:]` anchors. 65 MSG keys. Body class `tool hue-av`, category link `index.html#av` (Audio and video). Two closed `<details>` in the footer.
- Vendor: Mediabunny 1.66.8 (MPL-2.0, unmodified browser ESM bundle) in a separate `<script>` after Zone 2 END; the final export list is wrapped as `globalThis.MB`. Vendor runs on the main thread (no worker).
- Anchors (34): constants 405, messages 449, num-helpers 519, trim-range 571, timeline 617, frame-map 663, dimensions 710, bitrate 762, target-math 813, auto-resolution 880, format-time 957, format-bytes 999, ui-format 1033, engine-error 1064, engine-support 1079, engine-load 1116, engine-decode 1179, engine-encode 1212, audio-buffers 1298, export-video 1371, export-audio 1462, export 1521, controller 1601, dom-refs 1603, state 1620, plan-ui 1685, speed-test 1843, file-load 1963, download 2041, export-run 2073, events-wire 2181, test-hook 2303, theme 2335, web-only 2380.

## Risk tags (line numbers in src/video-compressor.html)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 406 | file 2 GB, input 30 min, export 10 min, 1080p cap, 0.1 s min range, target 1..1000 MB |
| [DECISION] | 419 | fixed bitrate table (v1 values) |
| [LIMIT] | 431 | compression math limits: 150 kbps floor, 0.94 overhead, 0.08 bpp, sample 0.3-1.5 s |
| [PERF] | 664 | frame map length bounded by the 10 min export cap |
| [SECURITY] | 1117 | local file: size, format, decode and duration checks before decode |
| [PERF] | 1213 | encoder output in memory (BufferTarget), 10 min cap |
| [PERF] | 1372 | one decoded sample at a time; yields every 4 frames |
| [ASSUME] | 1522 | Mediabunny/WebCodecs run on the main thread (no worker); long export can make the page slow |
| [DECISION] | 1621 | all state is memory only; no browser storage |
| [SECURITY] | 1964 | file name and error text written with textContent only |
| [SECURITY] | 2042 | local Blob URLs; temp link removed, URL revoked |
| [TODO-REVIEW] | none | |

## Features vs live copy (v1-site\VideoCompressor)
Kept: target-size mode (presets 10/25/50/100/200/500 MB, custom 1-1000 MB, slider), quality mode (smaller/balanced/better), resolution auto/1920/1280/854, fps 30/24, MP4 (H.264+AAC) / WebM (VP9+Opus), audio 128/96/64 auto-lowered, estimate panel, speed test with two-pass-like bitrate/resolution refinement, progress + ETA, Cancel, auto format switch when the encoder is missing, silent export when audio encode is missing, "target already larger" original download, wake lock, beforeunload ask, hidden-tab note, drop/pick, file name `helpercove-compressed-YYYYMMDD-HHMM.<ext>`, `window.__VC__` check hook.
Added: Remove file button (reset), Escape cancels a run or resets, empty-file message, plain status while opening, preset `aria-pressed`, error box cleared on a new file, body hue-av and Design B shell.
Dropped: live site ads/tracking, JSON-LD and shared header/footer shell (v2 design uses its own shell). No copy feature existed in v1.
[DECISION] Main-thread encoding (same as v1) instead of a blob worker; the 4-frame yield keeps progress painting.
[IMPROVE] A worker-side export would keep the page responsive on long videos; needs a worker build of the same engine.

## Self-check (temp copies in the system temp folder)
- `node --check` on both scripts and on the build_and_stamp-minified scripts: OK. Minified vendor still exposes 145 `MB` names.
- Pure-logic Node tests (v1 compress.test.js + engine.test.js cases, 80+ checks): ALL PASS (bitrate 100 MB/60 s = 12,413,013 bps; auto resolution 25 MB/30 min -> 720p infeasible; fitLongEdge, frameTimeMap 780 frames, formatBytes, filename, etc.).
- Chromium (Playwright) file:// offline, minified copy: title/CSP/2 closed details OK; zero requests, zero console/page errors, zero CSP violations; 320 px no sideways scroll; bad file and 0-byte file show plain error text and keep the page usable; Escape with no file leaves "Ready. Add a video to start.".
- Chromium file:// functional on src: `big.mp4` (6.5 MB, 10 s 1280x720) loads (meta line OK), plan 1 MB = 631,680 bps video / 128 kbps audio at 720p; compress -> valid MP4 (`ftyp`), 1,325,697 B, 80% smaller, download name `helpercove-compressed-20261228-1940.mp4`; Cancel -> "Compression canceled. No file was downloaded."; `sample.mp4` quality + WebM -> valid EBML `.webm` 433,964 B.
- Observed limit: with a 1 MB target the headless Chromium encoder produced 1.33 MB in that run while a separate speed-test run lowered the plan to 480p; target fit depends on the browser encoder holding the refined bitrate (same caveat as the v1 TODO). Not tuned further.
- No `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, storage, or network API in own code (grep). No `[TODO-REVIEW]` left open.
