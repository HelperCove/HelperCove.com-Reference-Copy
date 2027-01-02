# motion-studio — build report (Motion reset lane, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page (imported 2027-01-02):** `src/motion-studio.html` — 1 file, 3,753 lines, 203,313 B raw. Built dist: 158,289 B raw / 46,426 B gzip. SHA-256 `2091a64a00e22b4a06463c6637c99d6e3bc8fad68c684117723368c2c9e6f7c1`.
- **Zones:** Y — Zone 1 receipt (L1-23), Zone 2 CSS (L35-211) + markup (L215-617), Zone 3 logic (L620-1932), Zone 4 DOM controller (L1934-3699).
- **Functions:** 91 `function` declarations plus inline arrow callbacks; every named function has a JSDoc header.
- **`[SEC:]` anchors:** 137, all unique.
- **CSP (current):** exact P2 line (L31): `default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'; worker-src blob:; media-src blob:`. No `hc-models` meta, no external assets, no storage.
- **Shell:** Design B "Signs" from `template-master.html` (band, workspace, `.keep`, prose, footer ledger link + 2 closed `<details>`), `body class="tool hue-text"`, light + dark themes. No `.ad-slot`; zero ads.
- **Vendored blocks:** `fflate` UMD (MIT) only; license text is in `<script type="text/plain" id="license-notices">`. Own code is GNU AGPL-3.0 (site code licence). No lamejs/LGPL and no mediabunny/WebCodecs dependency. MP3 export was removed; mixed audio exports as WAV.

## Risk tags (line numbers)

| Tag | Lines | Where |
|---|---|---|
| `[SECURITY] [LIMIT]` | 1719 | `[SEC:project-zip]` ZIP entry names and sizes filtered before trust |
| `[SECURITY] [LIMIT]` | 1762 | `[SEC:parse-project-zip]` 128 MB input cap, entry filter, 100 MB media cap, 64 entry cap |
| `[DECISION]` | 1831 | `[SEC:resolve-recorder-format]` browser MediaRecorder keeps zero-network; MP4 falls back to WebM |
| `[DECISION]` | 1937 | `[SEC:state]` memory only, no autosave, cookies, or browser storage |
| `[LIMIT]` | 623 | `[SEC:limits]` all hard caps named once |
| `[SECURITY] [LIMIT]` | 2062, 2065, 2143 | `[SEC:media-import]`, `[SEC:decode-audio-blob]`, `[SEC:import-files]` file type/size/pixel/duration caps before Blob URLs |
| `[SECURITY]` | 2305 | `[SEC:save-project-file]` Blob URL revoked after download |
| `[SECURITY] [LIMIT]` | 2333 | `[SEC:open-project-file]` untrusted project ZIP parsed and media rebuilt only in maps |
| `[PERF]` | 2506 | `[SEC:schedule-preview]` async renders collapse into one follow-up frame |
| `[PERF] [LIMIT]` | 2534 | `[SEC:resize-preview-canvas]` preview long edge capped at 960 px |
| `[PERF] [SECURITY]` | 2984 | `[SEC:start-playback]` fresh AudioContext, Blob-backed media, stopped on pause/stop/unload |
| `[SECURITY] [PERF] [LIMIT]` | 3071, 3182 | `[SEC:export-video]`, `[SEC:export-video-2]` Blob URLs, MediaRecorder, WebAudio, 180 s and 1080p caps |
| `[SECURITY] [PERF] [LIMIT]` | 3328 | `[SEC:export-audio]` offline mix to WAV, 180 s cap, 44.1 kHz stereo |
| `[PERF] [LIMIT]` | 3354 | `[SEC:export-audio-mix]` fixed 44.1 kHz stereo buffer |
| `[TODO-REVIEW]` | none | none open |

## `[SEC:]` anchor index

limits 631 · preset-constants 659 · audio-constants 692 · messages 700 · numbers 729 · is-num 731 · clamp 743 · r6 759 · hex-color 771 · format-clock 785 · format-bytes 803 · pad2 818 · easing 829 · apply-easing 831 · keyframes 850 · normalize-track 852 · interp-keyframes 874 · static-transform 908 · transform-at 930 · keyframe-upsert 966 · keyframe-delete 992 · set-static-transform-prop 1012 · presets 1040 · apply-preset 1042 · project-model 1082 · safe-comp 1084 · build-base-layer 1102 · base-layer-sources 1137 · normalize-layer 1189 · normalize-layer-source 1233 · normalize-layer-keys 1279 · create-layer 1288 · create-project 1302 · normalize-project 1326 · render 1361 · shape-path 1363 · draw-text-source 1394 · sample-comp-at 1431 · render-frame 1456 · render-layer-loop 1480 · audio-math 1536 · db-to-linear 1538 · effective-fades 1551 · fade-gain-at 1574 · plan-audio-clips 1598 · schedule-audio-mix 1624 · float-to-pcm16 1676 · encode-wav 1690 · project-zip 1734 · safe-media-name 1737 · build-project-zip 1750 · parse-project-zip 1777 · export-helpers 1839 · resolve-export-size 1841 · resolve-recorder-format 1858 · build-export-filename 1885 · build-project-filename 1900 · media-helpers 1912 · classify-file 1914 · new-layer-id 1937 · new-media-id 1949 · state 1964 · show-status 1993 · selected-layer 2009 · replace-layer 2020 · theme 2032 · apply-theme 2034 · init-theme 2050 · web-only 2075 · hide-web-only-on-file 2077 · media-import 2089 · decode-audio-blob 2092 · probe-image 2115 · probe-video 2134 · import-files 2173 · import-file-branch 2198 · clear-media-state 2245 · project-actions 2263 · new-project 2265 · load-demo 2283 · save-project-file 2335 · open-project-file 2363 · layer-actions 2435 · add-layer 2437 · delete-layer 2458 · move-layer 2477 · rendering-ui 2495 · make-media-frame-provider 2497 · draw-project-frame 2531 · schedule-preview 2555 · resize-preview-canvas 2583 · ui-refresh 2611 · render-media-list 2613 · render-layer-list 2641 · layer-list-loop 2656 · render-properties 2713 · prop-source-fields 2759 · render-key-list 2793 · render-timeline 2846 · timeline-ruler 2859 · timeline-rows 2871 · refresh-time-ui 2930 · render-comp-inputs 2951 · refresh-all 2972 · playback 2985 · stop-preview-audio 2987 · pause-preview-videos 3006 · stop-playback 3017 · start-playback 3033 · playback-loop 3073 · refresh-time-only 3106 · export-video 3120 · draw-export-frame 3123 · finish-export-cleanup 3136 · set-progress 3160 · set-export-status 3176 · publish-result 3190 · cancel-export-if-needed 3217 · export-video-2 3231 · export-video-record 3289 · export-video-loop 3326 · export-video-finish 3352 · export-audio 3377 · export-audio-mix 3403 · export-audio-result 3424 · events 3438 · apply-comp-settings 3440 · handle-transform-input 3471 · handle-source-change 3502 · bind-events 3548 · bind-media-controls 3577 · bind-properties 3606 · bind-timing 3632 · bind-source-inputs 3677 · bind-export-controls 3712 · bind-keyboard 3722 · init-page 3729

## Features vs live reference (`v1-site\MotionStudio`, AE-1)

- **Kept:** layered composition (solid, rect/ellipse/line/path shapes, text, image, video, audio layers); transform keyframes on position/scale/rotation/opacity with linear/easeIn/easeOut/easeInOut; Fade in, Fade out, Slide in left, Pop in presets; timeline with layer rows, keyframe markers, scrubbing, play/stop/loop preview; project new/demo; `.hcmotion` ZIP save/open with media; export caps (1080p long edge, 180 s, 24 layers); references' guidance/limits sections replaced by honest v2 prose.
- **Changed / added:** one CSP P2 file with inline engines; export uses browser MediaRecorder + WebAudio mix (MP4 H.264/AAC when MediaRecorder supports it, else WebM VP9/Opus; verified on this machine's Chromium). Audio layers have gain (-24..12 dB), fades (0..10 s), mute; "Export mixed audio (WAV)" uses OfflineAudioContext + HelperCove audio-engine math and built-in WAV encoding. Memory-only project (no autosave). Preview canvas capped at 960 px. Layer rows have up/down/delete controls; timeline click selects and seeks.
- **Dropped:** IndexedDB autosave/restore; 50-step undo/redo; full drag/trim timeline interactions and inspector drag splitters; keyframe copy/paste and nearest-key delete UI; layer lock toggle; preview quality selector; presets spinIn and Ken Burns; text italic/letter-spacing/line-height controls; solid width/height editing; video layer audio-track mixing (use an audio layer); custom timeline zoom; MP3 audio export (removed with LGPL lamejs to keep the MIT-only rule).
- **Changed limits:** media cap is 200 MB total / 100 MB per file (reference 2 GB total); media count capped at 20; preview canvas capped at 960 px; text cap 500 characters; export remains 1920 px long edge / 180 s.

## Self-check

- `node --check` on the extracted script: PASS. Static scan of own app: 0 `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`document.write`/`eval`/`new Function`/`alert`/`confirm`/`prompt`/storage/network sinks. `lame`/`LGPL`/`MP3 export` refs: 0 (MP3 remains only as an accepted input file type).
- Gate: `python -I scripts/build_and_stamp.py --dist-repo ../WebMotion-Download` PASS; `--verify` PASS; Playwright `verify_offline.spec.js` + `verify_content.spec.js` PASS (198/198, log `reports/review/motion-studio-gate.txt`).
- Real `file://` Chromium run (temp script outside repo): 0 external requests, 0 page errors, 0 console errors, 0 CSP violations; 0 ad slots / 0 "Advertisement"; 0 px sideways scroll at 320/768/1280; theme toggles; `.keep` and site-only links hidden on `file://`; 2 closed footer details.
- Behavior: demo and new project; add text; edit text and transform; add keys at 0 and 1 s; timeline select/seek; play/pause; import audio WAV; save `.hcmotion` and reopen after New (2 layers, media restored).
- Real exports after the WAV-only swap: WebM = vp9 + opus 48 kHz stereo, 88,347 B, mean -24.1 dB / max -20.8 dB, 0 errors/requests; WAV = pcm_s16le 44.1 kHz stereo, 10.00 s, 1,764,044 B, mean -29.3 dB / max -21.1 dB, 0 errors/requests. MP4 = h264 1280×720 + aac 44.1 kHz stereo was verified before the swap; the video path is unchanged. Image + video import and MP4 export with the video layer also ran with 0 errors. Cancel export returns "Export canceled. No file was saved." and re-enables buttons.
- Big 5: empty layer list (New then preview), malformed `.hcmotion` (rejected with clear message), huge/negative composition values (clamped to 4096×16), Unicode text with markup characters (`héllo 😀 <script>alert(1)</script>`) stored as text only, blank text draws nothing; no exceptions.
- Not run: real 1080p manual export check (deferred by owner), mobile touch device, Firefox/Safari.


## Import notes (2027-01-02, Freebuff; owner pick, batch-39)

- This page was built in the Motion reset lane (`C:/StudioWorktrees/WebMotion`, 2026-12-27) and imported into the active v2 repo for batch-39 review.
- Changes made at import to meet current site gates: CSP set to the exact P2 line (L31; previous trimmed P0-with-`media-src blob:` was not an accepted profile line); title shortened to 50 chars without "v2"; category link changed to `audio-video-tools.html`; footer updated to the current site footer (site links, sign-off line); License header and the own-code line in `#license-notices` changed to GNU AGPL-3.0 (fflate stays MIT).
- Legacy reset-lane records: `reports/review/motion-studio-legacy-security.md`, `motion-studio-legacy-qa.md`, `motion-studio-legacy-gate.txt`, `audit/motion-studio/LEGACY-LANE-AUDIT.md`. They were self-review by Freebuff, not the independent pipeline steps; treat them as background only.
- Anchor index above is regenerated from the imported source (line numbers current as of import). Line numbers in the risk-tag table below are from the original build and may be slightly stale; use the `[SEC:]` anchor names.
