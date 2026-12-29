# Build report — movie-maker (batch-11, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/movie-maker.html`, 1,858 lines, 90,155 B raw / 25,072 B gzip.
Tool: Video Studio (Movie Maker), P0 page, no AI, no storage, no network, works from file://.
Zones: 4/4 present. `[SEC:]` anchors: 33 (all unique). Named functions: 75 (JSDoc on every one). CSP: exact P0.

## What it does
Photo-slideshow planner that keeps the live Video Studio rules: add PNG/JPG/WebP images as slides, per-slide
duration 0.5–60 s (default 5 s), Ken Burns toggle (zoom 100%→108%), transition none / fade to black / crossfade /
wipe from left / wipe from right (0.2–2 s; window centred on the cut, capped at 2 × the shorter neighbour),
export boxes 480p 854×480, 720p 1280×720, 1080p 1920×1080, fps 30/60, bitrate table 480p 1/2/3, 720p 2/4/6,
1080p 4/8/12 Mbps, 10-minute cap. Canvas preview (640×360) draws the frame at the playhead with letterbox or
pillarbox fit, Ken Burns zoom and transitions; Play runs a silent clock; Space/Home/End/Escape keys.
Plan text (Copy plan + Download `helpercove-movie-maker.txt`) lists slides, transition, box, fps, quality and
bitrate, total duration, frame count and estimated size.

## Tag table (line numbers)
| Tag | Lines | Note |
|---|---|---|
| [LIMIT] | 291, 1014, 1527 | caps and defaults; plan cap 600 s; 20 slides / 8 MB / 40 MP |
| [DECISION] | 292, 314, 648, 1140 | P0 planner only (no video/audio import or MP4/WebM encoding); 20-slide and 8 MB caps; size = video bitrate in decimal MB; silent preview clock |
| [ASSUME] | 315, 665, 1249 | bitrate/fps tables equal live export-presets.js; transition window rule from live transitions.js; preview 640×360 is 16:9 like the export boxes |
| [SECURITY] | 401, 417, 754, 1181, 1214, 1483, 1498, 1526 | parsing, file names, plan text, clipboard, Blob download, image type check, FileReader read, slide intake checks |
| [PERF] | 1139 | one rAF loop; at most 20 slides; one cached offscreen canvas |
| [TODO-REVIEW] | none | no unanswered questions |

## Features vs the live page
Kept: export boxes and letterbox/pillarbox rule, fps 30/60, quality bitrate table, 10-minute cap, Ken Burns
100%→108%, 5 transition types with the live window and 2× neighbour cap, 40 MP image limit message rule, 5 s default
slide, slide timeline with touching clips, silent preview transport keys, fixed text download name.
Dropped (declared): video and audio import, audio mix, overlay track, titles/text track, MP4/WebM export
(WebCodecs + muxer + media-src blob: or worker: not possible under P0), timeline trim/split/speed/drag,
undo/redo, `.hcmovie` project files, IndexedDB autosave, render lock, shortcuts help panel, ads, tracking,
shared header/footer, service worker, JSON-LD.
Added: drop zone, per-slide Ken Burns checkbox, 20-slide and 8 MB caps, Copy plan, Download plan (.txt),
Reset and Escape, theme toggle, plain FAQ.
Changed: page title and H1 use "Video Studio" (the live trademark rule in TODO.md); the slug stays `movie-maker`.

## Self-check (temp copy under hc-scratch/sbx-movie-maker, outside the repo)
- Static: P0 CSP line exact; `PENDING_STAMP` once; 4 zone marker pairs; 33 unique anchors; 75 functions all
  with JSDoc headers; no innerHTML, outerHTML, insertAdjacentHTML, document.write, eval, new Function, storage,
  network API, worker or wasm text in the file.
- `node --check` on the script: OK.
- Node VM engine test: 91/91 checks (number parsing, presets, transition window/style, Ken Burns, letterbox,
  timeline, frames, size estimate, frame plan at cuts, plan text, name cleaning).
- Headless Chromium from `file://` (Playwright): 77/77 checks: empty state, add 2 images, plan lines, canvas
  pixels at frame 0 / crossfade 50% / fade mid-black / wipe left with black bar / 4:3 pillarbox, 480p+60 fps+Smaller
  plan, duration 12 s edit, duration clamp and bad-text messages, Ken Burns toggle, transition length clamp and
  bad-text message, Play advances + Stop rewinds, Copy status, Download name and content, .txt rejected, Escape
  reset, 20-slide cap message, 10-minute cap message and disabled buttons, remove slide, Reset, theme toggle,
  no sideways scroll at 320/768/1280 px, 0 console/page errors, 1 request (the file itself).
- Not run: the repo gate (Playwright stamp + specs) — the router runs it after hand-off.
