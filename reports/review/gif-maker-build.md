# Build report — gif-maker (batch-11, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. File: `src/gif-maker.html`, 2,155 lines, 100,629 B raw / 28,140 B gzip.
Zones: 1 receipt Y, 2 CSS+Markup Y, 3 pure engine Y, 4 DOM controller Y. Functions: 72 named (all with JSDoc) + 55 anonymous = 127. `[SEC:]` anchors: 26 (unique).
Live source: `v1-site\GifMaker` (index.html, assets/gif-core.js, assets/app.js, assets/styles.css, TODO.md).

## Tag table (line numbers in src/gif-maker.html)
| Tag | Line | What |
|---|---|---|
| [SECURITY] | 1334 | file type check + local decode (no upload, no markup injection) |
| [SECURITY] | 1624 | frame list: file names rendered with textContent / setAttribute |
| [LIMIT] | 329 | caps block: frames 100, pixels 100,000,000, edge 1920 px, loop 0..100, delay 20..10,000 ms, warn 50 MB, histogram 32768 |
| [DECISION] | 1958 | fixed download name helpercove-gif-YYYYMMDD-HHMM.gif (UTC), same as live |
| [DECISION] | 2067 | Escape cancels only a running encode (live parity); Reset button resets |
| [ASSUME] | 1350 | browsers without createImageBitmap decode through Image + blob URL |
| [TODO-REVIEW] | — | none |
[PERF] lines: 787, 1014, 1327, 1460, 1785, 1851, 1947 (sampling stride, one index buffer per frame, one frame per tick, canvas cleanup, debounce).

## Features kept vs live
- Inputs: Choose Images + drag/drop, PNG/JPG/WebP/GIF (an animated GIF input uses its first frame), 1..100 frames, up/down, Duplicate, Remove; delay 20..10,000 ms in 10 ms steps (presets 50/100/200/500/1000), per-frame delay toggle; loop 0..100; width 320/480/640/960/Original (long edge <= 1920 px, never upscales); fit Contain/Cover; background hex; transparent background; Floyd–Steinberg dithering.
- Outputs: preview of the encoded GIF blob, 5-cell summary + one-line summary, Create GIF, Download GIF (fixed name), Cancel, Reset; status line with ok/warn/err styles.
- Engine (own code, no library): GIF89a header, 256-color global table, NETSCAPE2.0 loop extension, Graphic Control Extension per frame, LZW min code size 8 in 255-byte sub-blocks; median-cut palette over 5-bit bins, bin-cached nearest color, optional dithering, transparency at index 255.
- Validation: no frames -> "Add at least one image"; >100 -> "Maximum 100 frames"; loop not whole or outside 0..100 -> MSG error; frames x width x height > 100,000,000 -> "Reduce frames or width"; >50 MB warns; bad files skipped with a per-file message; delay 25 ms shows as 30 ms.
- A11y: label on every field, role=status aria-live, aria-label on frame buttons, 44 px targets, skip link, theme button. Contrast (tokens): light ink 18.88:1, muted 10.37:1, link 7.91:1; dark ink 18.73:1, muted 11.67:1, link 9.63:1.

## Added / changed / dropped vs live
- Added: v2 shell parts (theme toggle, Keep a copy block with "Download this tool" and Inspect Annotated Source); all text in one MSG object.
- Changed: single self-contained file; state in memory only (no storage); errors reported as text joined with " · ".
- Dropped: ads and ad slots, service worker/offline manifest, shared site header/footer/breadcrumb, JSON-LD/FAQ schema, related-tools links.

## Self-check (temp copy in v1-site\hc-scratch\sbx-gif-maker, outside the repo)
- Static: node --check OK; exact P0 CSP line; PENDING_STAMP once; 4 zones; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket/Worker; 26 unique [SEC:] anchors; JSDoc above all 72 named functions.
- Engine parity vs live assets/gif-core.js (node): 139/139 equal (geometry, delays, loop bytes, clampLoops, validateFrames, planGif, file name, formatBytes, hex, histogram, palette, mapFrame with dither+transparent, LZW, encodeGif bytes for loop 0/1/3, error messages).
- Headless Chromium from file:// (Playwright): 54/54 — title/h1/hue, data-web-only hidden on file://, empty input -> "Add at least one image", theme toggle, 3 PNG frames -> 400 x 300 px GIF that decodes, summary text, download helpercove-gif-YYYYMMDD-HHMM.gif, move up / Duplicate / Remove, width 320 + Cover + transparent + dither -> 320 x 240 px, loop 2 -> "Repeat 2 times", per-frame 25 ms -> stored 30 ms, loop 101 -> error and preview kept, non-image file skipped with message, Reset, no sideways scroll at 320/768/1280, 0 console errors, 0 outside requests.
- Not run here: repo gate (build_and_stamp + verify_offline/verify_content specs) and a real OS clipboard.

## Decisions / notes for review
- [DECISION] Escape aborts encoding only (live parity); Reset clears the form.
- [ASSUME] Image + blob URL decode fallback for browsers without createImageBitmap.
- Note: a bad-file error text is replaced by "GIF ready." when the queued re-encode finishes (0.26 s debounce), same as live app.js; good files are still added.
- Note: encoding runs on the main thread, one frame per tick; the pixel budget caps the worst case at 100 million pixels.
