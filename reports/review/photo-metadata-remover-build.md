# Photo metadata remover — Step 1 build report (batch-31, doc-16 V2 list #3)

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-31. Source of truth: `_team/specs/build/photo-metadata-remover.md` (no live copy used).
- File: `src/photo-metadata-remover.html` — 2123 lines, 109,903 B raw, 29,876 B gzip. Zones: 4/4 Y (Zone 1 receipt, Zones 2-4 markers). Named functions: 67 (all with JSDoc headers). `[SEC:]` anchors: 31. Doc 01 check: Y.
- CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). Model(s): none. No library.
- Shell: Design B "Signs"; body class `tool hue-img`; band category link `image-tools.html` ("Images and design"); save row, type-trust note, dropzone, summary cards, found list, tag table, result box, keep box, fun fact, support note, prose with table, footer details.
- Title: `Photo Metadata Remover — Remove EXIF and GPS Data, Free - HelperCove` (68 chars); meta description from the spec.

## Features built vs the spec

- Own pure-JS engine: `detectFormat` (magic bytes only), `parseTiff` (IFD0 + Exif + GPS + Interop, byte orders II/MM, types 1-12, caps: 512 entries, depth 3, 4096 values, 65,536 value bytes, 4000 tags), `scanJpeg` / `stripJpeg` (APP0-APP15 and COM dropped, SOF dimensions, safe EOI scan over stuffed `FF 00`, restart markers and marker segments), `parsePng` / `parsePngChunks` / `stripPng` (tEXt, zTXt, iTXt, eXIf, tIME dropped; iCCP, gAMA, pHYs, sRGB and unknown chunks kept), `parseWebp` / `stripWebp` / `readWebpChunks` (EXIF and `XMP ` dropped, RIFF size fixed, VP8X EXIF/XMP flag bits cleared).
- `parseImage`, `stripImageBytes` (re-parses every clean copy and fails with `MSG.notClean` when metadata remains), `describeRemoved`, `gpsDecimal`, `formatGps`, `buildCleanName`.
- UI: dropzone + picker, preview (skipped over 60 MB with the skip note), GPS alert (hidden under 420 px by CSS; Location card keeps the hint), OpenStreetMap link (`target=_blank`, `rel="noopener noreferrer"`, built only from parsed numbers), cards (Location, Camera, Dates, Image, Author), found list, tag table with "Show all tags" (default shows key EXIF tags, GPS tags, XMP/IPTC/comment/PNG rows), Strip & Download, Clear, Escape reset, result box, status live region.
- Rotation: Orientation 2-8 JPEG re-saved through a canvas (quality 0.92); orientation 5-8 transform applied only when the decoded size still equals the raw SOF size (modern browsers already rotate on decode). GIF/BMP re-saved as PNG. Lossless path otherwise.
- Limits and messages from the spec are used word for word. No storage, no network, no AI.

## Risk tags and anchors

| Tag | Line | Note |
|---|---|---|
| `[LIMIT]` | 333 | LIMITS caps: 60 MB preview note, 512 IFD entries, depth 3, 4096 values, 65,536 value bytes, 4000 tags, 4096 JPEG segments, 10,000 PNG chunks, 4096 WebP chunks, 200 value chars, 500 comment chars |
| `[SECURITY]` | 386, 627, 907, 999, 1040, 1176, 1349, 1437, 1659, 1766, 1850 | bounds-checked readers, TIFF reader, JPEG walk/strip, PNG walk, RIFF walk, clean-copy re-parse, textContent-only controller, tag cells, canvas re-save, blob download |
| `[DECISION]` | 1481 | state is memory only |
| `[ASSUME]` | 1814 | 5-8 transform only when decoded size equals raw SOF size |

No `[TODO-REVIEW]` left open. Anchors (line): constants 332 · messages 352 · bytes 385 · maps 510 · gps 545 · tiff 626 · info 818 · jpeg-parse 906 · jpeg-strip 998 · png 1039 · webp 1175 · detect 1307 · parse-image 1325 · strip-image 1348 · describe 1391 · controller 1436 · dom-refs 1439 · state 1480 · render-preview 1541 · render-info 1590 · render-tags 1658 · render-result 1692 · file-load 1718 · export-resave 1765 · export-download 1849 · events-actions 1876 · reset 1921 · events-file 1955 · events 1995 · theme 2059 · web-only 2108.

## Self-check (temp copies outside the repo; Node 26 + repo Playwright Chromium, file://)

- Node syntax check of the extracted script: OK.
- Pure-engine test: 60/60 pass. Covers spec cases 1-11 (GPS decimals and DMS, JPEG EXIF/XMP/IPTC/comment parse and strip with SOS..EOI bytes identical, PNG chunk strip with IDAT identical, WebP chunk strip with RIFF size and flags, orientation 6 needs re-save, GIF re-save, unsupported/damaged inputs, clean PNG, describeRemoved order) plus tiff rational/short/long typing, APPn-free second strip, clean WebP unchanged, filename cases.
- Chromium file:// smoke: 52/52 pass. 0 network requests, 0 page errors, 0 dialogs. Metadata PNG: cards, found list, key/all tag rows, strip + download `Meta Photo_clean.png` with tEXt/eXIf gone, result and status text, 400 px hides the GPS alert and shows the hint; Clean PNG: no-meta message and download; text renamed .jpg -> unsupported; empty file -> empty; real canvas JPEG with Orientation 6 -> 300 x 400 output with no EXIF and the orientation note; Clear; theme toggle; no sideways scroll at 320/768/1280 with all tags shown; web-only links hidden on file://; exact CSP; no innerHTML/eval/storage.
- Not verified here: dist stamp and size manifest, the Playwright gate suites, contrast measurement, Firefox/WebKit, full Big 5 gate suite. Size and Redesign columns stay UNVERIFIED until the router runs the gate.

## `[DECISION]` / `[IMPROVE]` notes

- `[DECISION]` The build prompt said body class `tool hue-text`; the tool is in the Images and design group (doc-16) and existing image pages (image-upscaler, qr-code-generator) use `tool hue-img` with `image-tools.html`. Followed the existing pages; URL stays `/file-and-text/photo-metadata-remover/`.
- `[DECISION]` Key-tag default view plus "Show all tags" for the full table (spec says the toggle is optional).
- `[DECISION]` Clean file name keeps spaces and replaces only unsafe characters (spec: `{original_base}_clean.{ext}`).
- `[DECISION]` The browser applies EXIF orientation when decoding; for 5-8 the canvas re-save adds its own transform only when the decoded size equals the raw SOF size (Chromium ignores `imageOrientation:"none"`). For 2-4 the decoded bitmap is assumed already upright.
- `[IMPROVE]` None.
