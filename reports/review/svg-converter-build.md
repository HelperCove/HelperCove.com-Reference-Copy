# SVG Converter — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/svg-converter.html` — 4,531 lines, 180,103 bytes raw / 47,317 bytes gzip.
- Zones: all 4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). Zone 3 also inlines the vendored fflate 0.8.4 (MIT) block `[SEC:fflate-vendor]` (lines 272-3028), copied unmodified except the ESM export lines.
- Functions: 58 named functions + 2 init IIFEs (`initTheme`, `hideWebOnlyOnFile`); JSDoc header on every function.
- Anchors: 33 unique `[SEC:]` anchors (all listed in the tag table below); 4 risk tags in code.
- CSP: P0 line copied from `src/template-master.html` (`connect-src 'none'`). P0 only, no storage, no network, no AI, no worker/wasm. One inline `data:` SVG image in CSS for the checkerboard stage (allowed by `img-src data:`).
- Design B "Signs": `body class="tool hue-text"`, category band (link to `image-tools.html`, "Images and design"), workspace `.controls` + `.side` in `.stage.two`, `.keep` (Download + Inspect Annotated Source), prose with 3 FAQ `<details>`, footer with ledger link and 2 closed `<details>`. Light/dark themes from the template tokens only.
- Title / meta description: exact text from the spec.

## Tag table (line numbers)
| Tag | Line | Note |
| --- | --- | --- |
| `[SEC:fflate-vendor]` / `[DECISION]` / `[PERF]` | 272 / 273 / 275 | fflate 0.8.4 (MIT) inlined for `zipSync`; about 3,000 lines, only zipSync/unzipSync exposed |
| `[SEC:constants]` / `[LIMIT]` | 3030 / 3031 | named limits, units and defaults (`MAX_FILES` 25, `MAX_FILE_BYTES` 5 MB, `MAX_OUTPUT_PX` 8000, `DPI` 96, ...) |
| `[SEC:messages]` / `[SECURITY]` | 3057 / 3058 | one `MSG` object holds every user message; `fill` inserts names and numbers |
| `[SEC:helpers]` | 3089 | `fill` message template helper |
| `[SEC:validate-text]` / `[SECURITY]` | 3107 | `validateSvgText`: empty text and missing `<svg` root |
| `[SEC:parse-attrs]` / `[SECURITY]` | 3123 | `readAttrs` (case-preserving attribute scanner), `parseAttrs` (lower-case map) |
| `[SEC:parse-length]` / `[SECURITY]` / `[ASSUME]` | 3182 | `parseLength`: 96 dpi units, percentages ignored |
| `[SEC:parse-viewbox]` / `[SECURITY]` | 3210 | `parseViewBox`: 4 finite numbers, positive size |
| `[SEC:scan-tags]` / `[SECURITY]` | 3232 | `scanTagSpans` (quote-aware), `findSvgStartTag` |
| `[SEC:parse-svg-info]` / `[SECURITY]` | 3292 | `parseSvgInfo`: attributes, then viewBox, then 300 x 150 browser default |
| `[SEC:format]` | 3315 | `utf8Length`, `trimNum`, `formatDim`, `formatBytes`, `dateStamp`, `zipName` |
| `[SEC:settings]` | 3401 | `defaultSettings`, `normalizeSettings`, `effectiveBackground` (JPG always white) |
| `[SEC:compute-dims]` / `[SECURITY]` | 3485 | `computeDimensions`: aspect kept, round, 1-8,000 px limits, spec error text |
| `[SEC:names]` / `[SECURITY]` | 3523 | `sanitizeName`, `outputName` (`-400w`, `-300h`, `-2x`/`-1.5x`/`-1x`), `dedupeNames`, `mimeFor`, `previewDimensions` |
| `[SEC:external-refs]` / `[SECURITY]` | 3612 | `isExternalRef`, `externalRefs` (href/xlink:href, `@import`, `url(...)`) |
| `[SEC:sanitize]` / `[SECURITY]` | 3675 | `escapeAttr`, `rewriteTag`, `sanitizeSvg`: DOCTYPE, foreignObject, script, on*, javascript:, external href/url, `@import` |
| `[SEC:render-svg]` / `[SECURITY]` | 3773 | `buildRenderSvg`: sanitize, explicit width/height, xmlns (+ xmlns:xlink), viewBox when missing |
| `[SEC:controller]` | 3819 | `$` helper |
| `[SEC:state]` / `[LIMIT]` | 3829 / 3830 | `STATE` in memory only (entries, errors, results, result blob URLs, preview token) |
| `[SEC:status]` | 3840 | `setStatus` live region |
| `[SEC:options-read]` | 3855 | `readSettingsFromDom`, `syncOptionFields` |
| `[SEC:rasterise]` / `[SECURITY]` | 3888 | `loadSvgImage` (Blob URL, revoked), `rasteriseSvg` (toBlob + MIME type check), `clearCanvas` |
| `[SEC:preview]` / `[SECURITY]` | 3954 | `renderPreview`: 900 px cap, stale-token guard, checkerboard stage |
| `[SEC:file-load]` / `[SECURITY]` | 4009 | `readFileText`, `makeEntry`, `addFiles` (25 files, 5 MB, error rows) |
| `[SEC:paste-handler]` / `[SECURITY]` | 4096 | `usePastedSvg`: valid paste replaces the pasted entry; bad paste = error row |
| `[SEC:render-list]` | 4126 | `rowError`, `summarizeRefs`, `renderFileList`, `renderResults`, `clearResults`; textContent only |
| `[SEC:convert]` / `[SECURITY]` / `[PERF]` | 4240 | `yieldToPage`, `applyUniqueNames`, `convertAll`: one file at a time, yield, progress 0-100 |
| `[SEC:downloads]` / `[SECURITY]` | 4330 | `triggerDownload`, `downloadZip` (`fflate.zipSync`, `helpercove-svg-export-YYYYMMDD.zip`) |
| `[SEC:events-options]` | 4379 | `onOptionChange`: options apply to the batch; preview re-renders, results clear |
| `[SEC:events-reset]` | 4393 | `resetAll`: Reset button, Escape outside a field; focus to file input |
| `[SEC:events-files]` | 4425 | `initEvents`: picker, drop zone, paste, convert, reset, ZIP, option fields, Escape |
| `[SEC:theme]`, `[SEC:web-only]` | 4463, 4512 | template theme toggle and saved-copy hiding |
| `[TODO-REVIEW]` | — | none |

## Built vs the spec
- All spec inputs and defaults: files (multiple, drag-drop, `.svg`, 25 files, 5 MB each), paste-SVG field, Format PNG/WebP/JPG, Size by Width 800 / Height 800 / Scale 1-4 (default 1), Background Transparent/White/Custom (`#ffffff`), options apply to the batch.
- Outputs: preview of the first file on a checkerboard stage (longest side ≤ 900 px), per-file row with source size (px), byte size, external-reference warnings and errors, progress bar, per-file download buttons, ZIP of all outputs with `-2`/`-3` de-duplication.
- Pure module: every function named in the build notes is present (`validateSvgText`, `parseAttrs`, `parseLength`, `parseViewBox`, `parseSvgInfo`, `utf8Length`, `defaultSettings`, `normalizeSettings`, `effectiveBackground`, `computeDimensions`, `sanitizeName`, `outputName`, `zipName`, `formatBytes`, `formatDim`, `dateStamp`, `trimNum`, `isExternalRef`, `externalRefs`, `sanitizeSvg`, `buildRenderSvg`) plus small helpers.
- Self-check that ran (Node 26, temp script in `%TEMP%`, Zone 3 extracted from the page): spec cases 1-10 and the limits of 12 pass (mm -> 37.795 x 75.591; viewBox 100 x 50; default 300 x 150 `browser-default`; 400 -> 400 x 200 `-400w.png`; 300 -> 600 x 300 `-300h.png`; 2x -> 2000 x 1000 `-2x.png`; width 20000 -> "Output would be 20000 px wide; the maximum is 8,000 px."; scale 0.5/5 -> "Scale must be between 1× and 4×."; script/onclick/javascript:/external image/@import removed with counts; `data:` image and `#gradient` kept; effective background null for PNG/WebP transparent, `#ffffff` for JPG). fflate `zipSync`/`unzipSync` round trip passes in Node.
- Static checks that ran: P0 CSP meta present and exact; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, storage, fetch or network API; 4 zone markers; 33 `[SEC:]` anchors; JSDoc on every named function; `<details>` balanced.
- Not run (no browser in this session): canvas rasterise, PNG alpha vs JPG white pixels (case 11), WebP/JPG encoder mismatch path, and the 5 + 1 + 1 batch (case 12) end to end. These paths are coded but UNVERIFIED until Step 5 QA/browser.

## `[DECISION]` / `[IMPROVE]` notes
- `[DECISION]` Paste replaces the previous pasted entry; files already chosen stay in the list (spec wording read as the pasted entry slot). Height default is 800 px via `DEFAULT_HEIGHT` (spec names 800 only for Width).
- `[DECISION]` fflate 0.8.4 came from the repo's existing reviewed vendor block (`src/zip-unzip.html`, `[SEC:fflate-vendor]`); `assets/vendor/fflate.min.js` named in the spec notes does not exist in the repo.
- `[DECISION]` Checkerboard stage uses one inline `data:` SVG grey pattern (no CSS gradient) so transparency shows through the transparent preview canvas; it is not user data and needs no network.
- `[IMPROVE]` WebP/JPG encoder support is checked with the returned blob MIME type; a browser without the encoder shows a per-file error row as the spec asks.
