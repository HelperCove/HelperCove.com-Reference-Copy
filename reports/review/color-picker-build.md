# Build report — color-picker (batch-11, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/color-picker.html`, 1,767 lines, 90,764 B raw / 24,831 B gzip.
Live copy ported from: `v1-site\ImageColorPalettePicker` (index.html, assets/palette-core.js, assets/app.js, assets/styles.css, TODO.md).

## Shape
- Zones: 4/4 present. Zone 2 CSS line 30 to 142; Zone 2 markup 146 to 272; Zone 3 logic 275 to 969; Zone 4 DOM 970 to 1764. Zone 1 receipt header lines 1-19.
- Functions: 53 named functions (Zone 3: 24; Zone 4: 26; theme 2; every function has a JSDoc header).
- `[SEC:]` anchors: 34, all unique. Messages: one `MSG` object (line 295) + `fill()`; all text set with `textContent`.
- CSP: exact P0 line (connect-src 'none'); one inline script, one inline style; external hrefs are only the two GitHub links in .keep and the footer.
- `PENDING_STAMP`: 1 (Zone 1 SHA-256 line).

## Tag table (line numbers)
| Tag | Line | Text |
|---|---|---|
| [SECURITY] | 562 | [SEC:file-check] file count, size, type/extension checks before decode |
| [SECURITY] | 904 | [SEC:compute] quantizePixels takes only Uint8 sample bytes |
| [SECURITY] | 930 | [SEC:summary] summary text; file name flattened and cut to 120 chars |
| [SECURITY] | 1060 | [SEC:copy] clipboard + textarea fallback |
| [SECURITY] | 1341 | [SEC:pick] canvas pixel read for the picker |
| [SECURITY] | 1365 | [SEC:file-load] file input, dropzone, object URL, Image decode |
| [LIMIT] | 277 | 25 MP and 10,000 px per image, 8 swatches, 160 px sample, alpha floor 16, name 120 chars |
| [LIMIT] | 563 | one image per load; PNG, JPG, WebP, GIF, BMP, AVIF only; SVG and HEIC/HEIF rejected |
| [DECISION] | 1311 | no checkerboard behind transparent pixels (Design B forbids gradients); alpha note states it |
| [DECISION] | 1480 | nearest-neighbor sampling keeps flat colors exact (live bug fix kept) |
| [ASSUME] | 1342 | canvas getImageData gives decoded straight RGBA bytes |
| [PERF] | 705 | histogram loop over the sample canvas (at most 160 px a side) |
| [TODO-REVIEW] | — | none |

## Anchor map (line: anchor)
276 constants · 295 messages · 358 format-bytes · 396 format-hsl · 432 format-hex · 449 format-rgb · 470 format-hsl-out · 489 dims · 525 pointer-map · 548 format-share · 562 file-check · 585 quant-box · 664 quant-cluster · 705 quant-hist · 757 quant-cut · 838 quant-merge · 867 quant-palette · 904 compute · 930 summary · 971 state · 1019 status-line · 1060 copy · 1174 render-palette · 1341 pick · 1365 file-load · 1538 export · 1566 events-form · 1593 events-palette · 1610 events-pick · 1626 events-drag · 1669 events-keys · 1684 init · 1703 theme · 1752 web-only

## Features vs live
- Kept: dropzone + Choose image, New image, Remove; type checks (empty, SVG, HEIC/HEIF, MIME list + extension + generic MIME fallback); 25 MP / 10,000 px guard; 160 px nearest-neighbor sample; 5-bit histogram, weighted median cut, 10-pass k-means, distance-12 merge, 8 swatches max, shares; swatch HEX/RGB/HSL copy with Copied! badge and clipboard fallback; click/tap canvas eyedropper with marker, coordinates, alpha-aware HEX8/RGBA/HSLA and alpha note; drag/drop; PNG/JPG/WebP/GIF/BMP/AVIF names.
- Added: Download summary (.txt, `helpercove-color-picker.txt`); Escape clears a loaded image; theme toggle + `[data-web-only]` hiding on file://; aria-labels on code buttons.
- Changed: the color chip is a non-text swatch (div) and HEX is its own copy button, so text contrast never depends on the swatch color; old ad slots, site header/footer, breadcrumb, JSON-LD, service worker and `window.ImageColorPaletteReady` are not ported.
- Dropped: checkerboard preview behind transparency (Design B has no gradients); unused core helpers `getPixel` and `relativeLuminance` (not called by the live app); PDF/print export (live had none).

## Self-check (temp copy in `v1-site\hc-scratch\sbx-color-picker`, outside the repo)
- Static: P0 CSP exact, 4 zone markers, 34 unique anchors, 53 functions all with JSDoc headers, `PENDING_STAMP` once, no innerHTML/outerHTML/document.write/eval/new Function/localStorage/fetch/XHR/WebSocket, one script + one style tag.
- `node --check` on the inline script: OK.
- Engine parity vs live `assets/palette-core.js`: 2,189 checks, 0 differences (formatHex/Rgb/Hsl + rgbToHsl on fixed and 500 random colors, dimension checks, downsample, pointer map, quantizePixels on 22 fixtures incl. solid, quadrants, stripes, gradient, transparent, all-transparent, low alpha, near-identical and random, file checks).
- Headless Chromium from `file://`: 79/79 checks — initial state, file:// hides `.keep` and removes brand href, theme toggle, quadrant palette (4 swatches, 25% shares, summary text), pick pixel + coords + marker, second pick, copy feedback, download `helpercove-color-picker.txt` content and status, alpha fixture (rgba/hsla 0.502, alpha note 128/255), transparent pixel, solid (1 swatch, 100%), all-transparent (no swatches, No visible colors), empty/SVG/HEIC/TXT/multi/corrupt messages, generic MIME loads, Remove + focus, Escape, no sideways scroll at 320/768/1280 light+dark (empty and loaded with a long file name), tap targets ≥44 px, measured contrast ≥4.5:1 light and dark, 0 console/page errors, 0 external requests.
- Not run: the repo gate (the router runs it), a real non-headless OS clipboard read.

## Notes for review
- [DECISION] No file byte cap: the pixel guard (25 MP / 10,000 px) bounds canvas work; a huge compressed file still decodes via Image (live parity). Say so if a size cap is wanted.
- [ASSUME] Canvas decoding may lose profile differences; the page text says swatches are representative and the picker reads the decoded pixel (same as live).
- [IMPROVE] A keyboard pixel picker is not added; picking is pointer-only (canvas has an aria-label; all codes are also copy buttons).
