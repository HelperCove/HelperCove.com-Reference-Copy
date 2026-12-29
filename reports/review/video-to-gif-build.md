# video-to-gif - Step 1 BUILDER / SELF_SMOKE (Freebuff, 2026-12-28)

- File: `src/video-to-gif.html` - 101,078 B raw / 27,981 B gzip (gzip -9), 2,311 lines. Budget: <= 10 MB / <= 3 MB.
- Zones: Zone 1 receipt YES, Zone 2 CSS + Markup YES, Zone 3 pure logic YES, Zone 4 DOM controller YES (all 8 markers present).
- Named functions: 75 (JSDoc header on each); `[SEC:]` anchors: 37 (unique).
- CSP profile P2 exactly: `default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'; worker-src blob:; media-src blob:`. No external resources; only http(s) links are the GitHub "Inspect" and "View Audit Ledger" links.
- Body class `tool hue-text`; category band link `index.html#text`; Design B shell from `src/template-master.html` (keep block, prose, footer ledger link + 2 closed details); theme toggle and file:// web-only hiding kept from the template.
- No `innerHTML` / `outerHTML` / `document.write` / `eval` / `new Function`; no storage; no network API. All user-visible text is in `MSG` (line 318) or fixed markup.

## Tag table
| Tag | Line | Note |
|---|---|---|
| [SECURITY] | 1338 | file-load: local file -> blob URL only, browser decodes, no upload |
| [SECURITY] | 1746 | engine-draw: only the local video frame is drawn to a local canvas |
| [SECURITY] | 2044 | download: generated-GIF blob URL only, generated file name |
| [LIMIT] | 295 | LIMITS: clip 0.1-30 s, 360 frames, 150,000,000 px, width cap 960, seek 8 s |
| [LIMIT] | 588 | withinBudget: width x height x frames <= 150,000,000 |
| [DECISION] | 693 | encode on main thread with yields (no worker); caps keep one job short |
| [DECISION] | 720 | one shared 256-color median-cut palette; dithering optional per run |
| [DECISION] | 1110 | audio ignored and contain fit on black (GIF has no audio; aspect kept) |
| [PERF] | 764 | palette sampling capped at ~24,000 pixels |
| [PERF] | 864 | one frame mapped at a time under the 150 MP budget |
| [PERF] | 979 | LZW dictionary stops at 4096 codes and clears |
| [PERF] | 1774 | yields between frames keep the page responsive |
| [PERF] | 1922 | yieldTick: one timer tick per frame |
| [ASSUME] | - | none |
| [TODO-REVIEW] | - | none |

## [SEC:] anchors (lines)
constants 294; messages 318; number-helpers 379; trim-range 449; frame-timestamps 484; output-size 508; delay 538; loop-bytes 563; budget 587; width-choice 605; plan 620; file-check 662; sample-indices 692; palette 719; map-frame 863; lzw 942; gif-palette 1057; gif-write 1109; state 1178; busy-ui 1226; cleanup 1253; file-load 1337; playback 1432; markers 1489; trim-ui 1524; plan-ui 1559; render-controls 1625; engine-seek 1652; engine-draw 1745; engine-encode 1773; progress 1928; convert 1952; download 2043; reset 2082; events-wire 2115; theme 2245; web-only 2294.

## Port vs live copy (`v1-site\VideoToGif`)
- Kept: all pure logic (trimRange, frameTimestamps, outputDimensions, delayCentiseconds, loopExtensionBytes, withinBudget, planExport, gifFileName, isVideoFile, format helpers, median-cut buildPalette, 5-5-5 buildLut, mapFrame with Floyd-Steinberg, lzwEncode, encodeGif, sampleFrameIndices), and the engine flow (seek with retry, contain fit on black, sampled palette, frame loop, cancel, cleanup).
- Kept UI: drop zone + Choose video, video preview, resolution/duration/timecode readouts, scrubber with in/out markers, Play/Pause, Start/End seconds + "at playhead" buttons, fps 8/10/12/15, width 640/480/360/240/Original, loop Forever/Once, dithering, plan line + warning, Create GIF / Cancel / Reset, progress, GIF preview + Download, all limits and messages.
- Id changes to v2 hooks: `convertBtn` -> `run-btn` (stays clickable when idle so an empty click shows "Choose a video first."), `cancelBtn` -> `cancel-btn`, `resetBtn` -> `reset-btn`, `statusLine` -> `status-msg` (tone classes `ok` / `err`). Other live ids kept.
- Added: Escape resets when idle; aria-label on Play/Pause; status/plan live regions; prose limits table.
- Dropped: ads, tracking, settings panel, old site header/footer, related-tool links, JSON-LD, canonical/meta SEO tags.
- [IMPROVE] Moved static page text into `MSG`; theme functions copied from the template; no library needed (engine was own code).

## Self-check (tmp copy in system temp, outside the repo)
- Raw scan: CSP P2 exact line, 8 zone markers, 37 unique anchors, no forbidden APIs, only 2 GitHub links.
- `node --check` on the extracted script: OK.
- Node logic run on extracted Zone 3: 44 checks, 44 passed, 0 failed (plan/dims/delay/budget/trim, palette/LUT/mapFrame, dither, GIF header/trailer/NETSCAPE loop/play-once, LZW terminator, 16x16x3-frame GIF, error throws).
- Browser run not done here (no shell in gate scope); the router runs the deterministic gate next. Loading a video, Create GIF and Download need the gate / QA browser pass.
