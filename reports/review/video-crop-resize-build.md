# Freebuff build report — video-crop-resize (batch-35)

- **File:** `src/video-crop-resize.html`
- **Size:** 873,935 bytes raw / 228,925 bytes gzip; 2,251 lines
- **Tool:** Video Crop and Resize, path `/file-and-text/video-crop-resize/`, category Audio and video (`hue-av`), P0 CSP
- **Zones:** Z1 Y · Z2 Y · Z3 Y · Z4 Y (markers at lines 29, 127, 131, 272, 275, 1302, 1304, 2237)
- **Functions:** 68 declared functions, 105 JSDoc blocks; 23 unique `[SEC:]` anchors
- **Inlined library:** Mediabunny 1.66.8 (MPL-2.0, 767,157 bytes, 145 exports), copied unmodified except the final `export{…}` becomes `return {…}` inside one local `MB` function scope. No imports, no network, no Worker, no WASM. Credit and source note are in the page Credits section.
- **Credits/licence:** `/*!` MPL-2.0 licence header kept at the top of the inlined block; Mediabunny README source noted in Credits.

## Tag table (line numbers in src/video-crop-resize.html)
| Tag | Line | Note |
| :--- | :--- | :--- |
| [DECISION] | 279 | Library wrapped in one function so its short names stay out of page scope |
| [LIMIT] | 340 | Input caps: 2 GB file, 30 min input, 10 min export; fps cap 60; preview 960x540 |
| [LIMIT] | 341, 343, 345, 347, 349 | Named constants MAX_FILE_BYTES, MAX_DURATION_SEC, MAX_EXPORT_SEC, MOBILE_WARN_BYTES, MAX_FPS |
| [SECURITY] | 815 | Local file read via Mediabunny BlobSource only; no network, no storage, no markup sinks |
| [SECURITY] | 1109 | Export Blob from the in-page muxer; abort stops the loop |
| [ASSUME] | 1110 | WebM format-unsupported message follows the MP4 example wording in the spec |
| [DECISION] | 1111 | Plan summary size is the spec estimate; real files vary |
| [SECURITY] | 1517 | Blob URLs created locally and revoked on replace, reset and page hide |
| [DECISION] | 1518 | outputFileName accepts a ratio key or a ratio slug (spec test 10 uses `9x16`) |
| [DECISION] | 1780 | P0 CSP blocks blob: media in video/audio elements, so the preview player draws decoded frames on a canvas |
| [SECURITY] | 1781 | Exported blob decoded locally; blob URL revoked with the result |
| [ASSUME] | 1782 | Preview audio uses AudioContext.decodeAudioData on the exported file; silent when it fails |
| [ASSUME] | 1783 | Frames draw at sample display size, so rotated sources keep display orientation |
| [TODO-REVIEW] | — | none left open |

## Built vs spec
- Pure helpers (Zone 3, no DOM): RATIOS, SIZE_PRESETS, floorEven, hasRatio, hasPreset, cropRect, outputSize, planCrop, outputFileName, formatSizeDecimal, estimateSize, videoPlan, resolutionBucket, bitrateFor, acceptsVideoFile, canExportDuration, formatDuration, formatNumber, frameTimeMap, constants MAX_DURATION_SEC 1800, MAX_EXPORT_SEC 600, MAX_FILE_BYTES 2 GB.
- Browser helpers: detectCapabilities, loadSource/loadVideo (file type, empty, 2 GB, 30 min, unreadable checks before decode), createVideoDecoder/Encoder, decodeAudioTrack, encodeAudioTrack, createMuxer, exportCroppedVideo (WebCodecs check, 10 min cap, even sizes, exact-size encode check, crop via offscreen canvas, video + audio mux, AbortSignal, silent note when audio cannot be encoded), MSG object for all text.
- UI (Zone 4): drop zone + picker, error line, source readout, canvas preview with crop overlay and scrub slider, ratio/size/format selects, focus X/Y sliders, live plan summary (output, crop, fps, bitrate, audio note, estimate, no-upscale note), Export/Cancel/Reset, progress + status, result canvas player (Play/Pause + position), file name/size, download link. Job token guards stale loads; blob URL revoked on replace/reset/page hide; controls locked during export; Escape aborts or resets.
- Design B "Signs": band with category link, workspace card, .keep block, prose + FAQs + Credits, footer with ledger link and 2 closed details, theme toggle, skip link, labels/aria/live regions, 320 px layout (fields collapse to one column below 520 px).
- Values chosen where the spec is silent: `[DECISION]` preview canvas is a canvas player (P0 blocks blob media); estimate text shows the spec formula; `[ASSUME]` audio preview best effort, rotation uses display size, WebM unsupported-message wording.

## Self-check
- Exact P0 CSP meta from `src/template-master.html`; no `wasm-unsafe-eval`, no innerHTML/outerHTML/document.write/eval/new Function, no fetch/XHR/localStorage/sessionStorage, no video/audio element.
- `node --check` on the full inlined script: OK. Pure helpers in Node: 22/22 checks passed (spec cases 1–10, case 12 limit, floorEven/NaN/edge cases, frameTimeMap 2 s @ 30 fps = 60 frames, 454x810 -> 480p 2 Mbps, estimate 532,000 B for 2 s).
- Minify check with `scripts/build_and_stamp.minify_html` on the page: OK (830,291 bytes), CSP meta survives, no wasm string.
- Not run: browser/WebCodecs export (case 11), Playwright, preview seek, result player audio. These need a browser with H.264/VP9 encoders.
