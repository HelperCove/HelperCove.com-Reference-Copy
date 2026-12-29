# Build report — movie-maker (Wave 1 rebuild, Step 1 BUILDER / SELF_SMOKE, 2026-12-29)

Builder: Freebuff (Wave 1 rebuild, 2026-12-29). This report supersedes the batch-11 report for the old P0 slideshow planner.
File: `src/movie-maker.html`, 2,388 lines, 899,834 B source. Dist: 859,364 B raw / 227,586 B gzip (excl. model, no models; budget <= 10 MB / <= 3 MB).
Tool: Movie Maker - Video Editor (`movie-maker`, P2, no AI, no storage, no network, works from `file://`). The old P0 memory plan and batch-11 sign-off evidence stay in their own files; this rebuild was self-checked only.

## Structure and rules
- Profile: P2 exact (`connect-src 'none'; worker-src blob:; media-src blob:`); no `hc-models` meta, no model files, no fallback link.
- Zones: 4/4 (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 engine, Zone 4 DOM controller). 41 unique `[SEC:]` anchors. 86 function/class declarations (72 `function` names + inner helpers + `EngineError`), all with a directly preceding JSDoc block; 108 JSDoc blocks; one `MSG` object; textContent only; no innerHTML/eval/document.write/storage/network API; no worker code (blob worker not used; encoding runs on the main thread like `trim-video`).
- Vendor: Mediabunny 1.66.8, MPL-2.0, inlined (767,023 B, one line); only the trailing export clause is rewritten to `globalThis.HC_MB`. No ffmpeg.wasm.
- Shell: skip link, `<main id="main" tabindex="-1">`, theme toggle (`themeBtn`/`themeLabel`), `data-web-only` keep box with "Download this tool", footer "View Audit Ledger" + closed "Verify privacy" / "Support HelperCove" details, `beforeunload` warning while clips exist, `window.__MM__` read-only test hook.

## Risk tag table (line numbers in src/movie-maker.html)
| Tag | Lines | Note |
| --- | --- | --- |
| [LIMIT] | 1006, 1293, 2020 | in-memory export buffer under the 10-minute 1080p cap; export capped at 1080p, 10 min, 60 fps, 20 clips; 2 GB and 30 min per file, 30 media files |
| [SECURITY] | 833, 893, 915, 2019, 2110 | files parsed only by the local demuxer/decoders; names written with textContent; one local blob URL, previous URL revoked |
| [DECISION] | 1294 | encoding on the main thread with async WebCodecs and yields, like trim-video; no worker copy of the engine |
| [PERF] | 1161, 1234 | yields every 4 frames; offline audio mix capped at 10 minutes |
| [TODO-REVIEW] | none | no unanswered questions |
| [ASSUME] | none | declared limits live in `MSG` and the on-page limits table |

## What the editor does
- Media add: drop zone or file picker, multiple files. Video: MP4, M4V, WebM and other files the browser can decode (2 GB / 30 min per file); pictures: PNG, JPG, WebP (up to 8,192 px per side and 40 MP; default 4 s, 0.1 s minimum); audio: MP3, WAV, M4A, OGG, FLAC, AAC, Opus (2 GB / 30 min; first audio file becomes the music track). Up to 30 media files. Unsupported or oversized files are rejected with a plain message.
- Clips: videos and pictures join one timeline back to back, up to 20 clips. Select, trim video in/out points, trim picture shown time, Ken Burns zoom toggle for pictures, split at the playhead, move earlier/later, duplicate, delete. Undo button and Ctrl+Z (bounded history).
- Titles: up to 12 plain-text titles (120 characters), with start, length (>= 0.3 s), position top/centre/bottom; add, update, delete.
- Music: one track, "Use as music" in the media list, volume 0-100 %, remove; mixed with clip sound at export.
- Preview: 960 x 540 canvas, silent, letterbox/pillarbox, Play/Pause, scrub slider, time readout, Space key.
- Export: MP4 (H.264 + AAC) or WebM (VP9/VP8 + Opus); 480p (854 x 480), 720p (1280 x 720), 1080p (1920 x 1080); 30 or 60 fps; quality Smaller file / Balanced / Better quality; output summary; 10-minute cap; progress bar, percentage/ETA status, Cancel; automatic format switch when the chosen video encoder is unavailable; silent-audio note when no audio encoder exists; result box with download link (`helpercove-movie-YYYYMMDD-HHMM.mp4` / `.webm`) and revoke of the old URL.
- Limits table on the page: one video track, no transitions/overlays/filters/speed change, plain-text titles, no project save (memory only), 4K not offered, MOV/MKV/HEVC/ProRes only if the browser decodes them, preview silent and reduced frame rate.

## Self-check (2026-12-29, real repo build)
- Build: `python -I scripts/build_and_stamp.py` OK for all pages; `movie-maker` recorded P2, raw 859,364 B / gzip 227,586 B, models 0, status BUILT-NOT-SIGNED until receipt sync. `node --check` on both scripts (vendor + app): OK. Static check: P2 CSP exact, 4 zone markers, 41 unique anchors, 86/86 functions have JSDoc, no innerHTML/eval/storage/fetch/Worker, no old planner copy left on the page.
- Repo gate (`scripts/verify_offline.spec.js`, `-g "movie-maker"`): stamp present, CSP profile ok, requests limited, empty input graceful, `file://` load makes no request/error/CSP violation — 2/2 passed.
- Custom Playwright harness (built dist page over local HTTP; fixtures generated with ffmpeg: 3 s 640x360 VP9/Opus WebM, 2 s 320x240 VP9/Opus WebM, 4 s MP3, 400x300 PNG; headless Chromium):
  - 33/33 checks in the main run: hook present; empty export shows "Add a video or image first" and no NaN/undefined; `.txt` rejected; add 2 WebM + PNG + MP3 -> 3 clips, 4 media items, picture 4 s, first audio became music; preview canvas draws pixels at 1.0 s; trim clip 0 to 0.5-2.5 (timeline 8.014 s); split at 1.0 s -> 4 clips with ranges 0.5-1.5 and 1.5-2.5; "Down" button moves clip later; Undo restores order; bad time text shows the times message; add title (text, start 0.5, length 1.5, bottom), empty title message; music remove and set via "Use as music"; volume 50 % label; export WebM 854x480 30 fps -> "Done: 1.2 MB.", download name `helpercove-movie-20261229-1437.webm` (1,242,252 B), blob link; 1 request total (the page itself), 0 console/page errors.
  - ffprobe on the exported WebM: video vp9 854x480, audio opus 48 kHz, duration 8.04 s, size 1,242,252 B.
  - 4/4 checks in a second run: MP4 request at 480p finished "Done: 631 KB." with `helpercove-movie-20261229-1438.mp4`; starting a 60 fps export then pressing Cancel showed "Export canceled. No file was downloaded."; 0 console/page errors.
- Not run: independent Steps 2-9 pipeline for this rebuild (no separate security, lead, QA, or final reviewer on the new page); 1080p / 60 fps / near-10-minute exports; real-device browser checks (Firefox, Safari, mobile); 320/768/1280 px layout and keyboard-focus checks on the new editor. The prior batch-11 PASS sign-off and ledger entries refer to the old planner.

**Updated figures (2026-12-29, after the wave review fixes):** src 901,588 B / 2,402 lines; dist 861,031 B raw / 225,603 B gzip.
