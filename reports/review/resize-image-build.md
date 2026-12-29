# resize-image - build report (2026-12-24)

- File: `src/resize-image.html` (CSP P0, connect-src 'none'); shared `src/_shared/image-io.js` is inlined by the build and is annotated here too.
- Size (dist): raw 81,791 B / gzip 23,224 B. No file-size cap applies.
- Zones: Zone 1 receipt Y; Zone 2 CSS Y; Zone 2 Markup Y; Zone 3 Pure Logic Y; Zone 4 DOM Controller Y (exact ZONE START/END markers at lines 2/24, 50/215, 219/428, 432/819, 821/1580).
- Functions: 36 declared functions in the tool + 40 in inlined HCImg; every one has a JSDoc header (what/@param/@returns/EDGE/WHY). Event handlers have headers naming element -> function -> failure.
- Anchors: 26 `[SEC:]` blocks in the tool + 10 `[SEC:hcimg-*]` blocks in HCImg. All blocks are under ~60 lines except `HCImg.load` and `update()` (state machines, each one anchored block).
- Constants named at top (`[SEC:constants]`): limits, zoom, preview cap, sample size, defaults, key pan step, tenth-MP divisor.
- Messages: all tool status and error text is in one `MSG` object (`[SEC:messages]`, filled by `msg()` in `[SEC:message-format]`), wording unchanged.
## Risk / review tag table (line numbers in src/resize-image.html unless noted)

> **Superseded by the `signs-1 refresh` section below (2026-12-25).** The old line numbers in this table are kept for history only. Use the refreshed lines.

| Tag | Line | Block / why |
|---|---|---|
| [SECURITY] | 786 | [SEC:file-validation] file name/type/size (user input) checked before decode |
| [SECURITY] + [PERF] | 988 | [SEC:file-load] file reaches decoder only through HCImg.load; 64 MP / 256 MB budget |
| [SECURITY] + [LIMIT] | 1222 | [SEC:export-image] canvas Blob + local download; 16.7 MP / 16,384 px canvas limits |
| [SECURITY] | 1290 | [SEC:events-load] input and drag-drop data go through handleFile checks |
| [PERF] | 913 | [SEC:preview-render] preview canvas capped at 640 px |
| [PERF] | 1045 | [SEC:sample-image] fixed 1600x1000 canvas, freed after encode |
| [DECISION] | 438 | HCImg keeps its own error strings; only this tool's messages live in MSG |
| HCImg [LIMIT] | io:88, 609 | [SEC:hcimg-memory] 256 MB shared ledger; header read 256 KB..4 MB |
| HCImg [SECURITY] | io:391, 478, 1116 | signature sniff, bounded header probe, sanitised download (other [SECURITY] lines are JSDoc WHY notes) |
| [TODO-REVIEW] / [ASSUME] | - | none left |
## Features dropped / changed vs the live tool

- None dropped: crop/resize/ratio/preset/format/quality/zoom/pan/keyboard/sample/download/cancel/reset/theme/EXIF-upright/memory-guard features all stay.
- No behaviour change: only comments, anchors, constants (same values) and MSG indirection for the tool's own strings. No robustness change was made, so no extra [DECISION] was needed.
## Self-check

- CSP meta present and exactly P0. Zero network calls (0 requests in a file:// Chromium smoke run). No innerHTML; user text uses textContent/value only.
- Big 5 tried on the dist file in Chromium: empty/no image (Download disabled, idle message), >50 MB file (refused), 81 MP header-only PNG (refused over 64 MP), 0 / -5 / 1.5 dimensions (refused with message), emoji + `<script>` file name (shown as text, no script ran), corrupt text file named .png (refused, previous image kept), 0-byte file (refused), odd MIME with .JPG name (accepted by header signature).
- Exact size and aspect: 1:1 lock turns width 600 into height 600; Free ratio 800x400 shows "Output size: 800 x 400 px" and downloads `helpercove-image-800x400.jpg` / `.png`; Reset returns to 1080x1080.
- `python -I scripts/build_and_stamp.py` OK; `--verify` OK; Playwright `verify_offline.spec.js -g resize-image` PASS (1/1).
## [IMPROVE] ideas NOT done (for owner choice)

- Move export encoding to a Worker so very large outputs never freeze the controls.
- Paste an image from the clipboard into the drop zone.
- Show estimated output file size before download.
- Batch crop/resize several images and ZIP them (HCImg already has runQueue/zipBlobs).
- Optional grid/snap guides on the crop preview.

## signs-1 refresh (2026-12-25, design B "Signs")
- Dist now raw 81,743 B / gzip 23,666 B; sha256 4b3af2193220391cfbf93a836110692841f312752181b0cbb7aec45e84b9b02d. Zone 1 receipt and CSP line unchanged.
- Zones now: Zone 1 2/24, Zone 2 CSS 50/168, Markup 172/382, Zone 3 386/774, Zone 4 776/1550. Anchors: 27 `[SEC:]` blocks (added `[SEC:web-only]` 1532; `[SEC:theme]` 1484).
- Refreshed tag lines: [SECURITY] 740, 942, 1176, 1244; [PERF] 867, 942, 999; [LIMIT] in HCImg only; [DECISION] 392; [TODO-REVIEW]/[ASSUME] none.
- `[DECISION]` the sr-only `#pageHeading` h2 was replaced by `aria-label` on the workspace section (`#toolCard` id kept).
