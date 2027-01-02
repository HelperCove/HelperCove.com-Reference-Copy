# certificate-maker — build report (batch-40, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **File:** `src/certificate-maker.html` — 1,672 lines; raw 656,814 B / gzip 248,980 B. Built from `_team/specs/build/certificate-maker.md` (no live copy).
- **Vendored inline:** `pdf-lib` 1.17.1 (MIT, 525,099 B min build, sourceMappingURL line removed) for PDF pages; `fflate` (MIT, 32,665 B) for the PNG ZIP. Licence text in `<script type="text/plain" id="license-notices">`; own code GNU AGPL-3.0.
- **Zones:** Y — Zone 1 L3, Zone 2 CSS L31, Zone 2 markup L152, Zone 3 L391-L1038, Zone 4 L1040-L1669.
- **Functions:** 55 named functions with JSDoc headers (plus small arrow callbacks); pure Zone 3 functions take a `measure` stub so the test table runs in Node.
- **`[SEC:]` anchors:** 29 unique.
- **CSP:** P0 exact meta (L30): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'`. No external resources, no network calls, no storage, no worker/wasm, no AI.
- **Shell:** Design B "Signs" from `src/template-master.html` (band with `writing-tools.html` category link, workspace panel, `.keep`, prose + FAQs, footer with ledger link, site links and 2 closed `<details>`), `body class="tool hue-text"`, light/dark themes, 320/768/1280 px. No ads.

## Risk tags (line numbers)

| Tag | Line | Note |
|---|---|---|
| `LIMIT` | 394 | // [LIMIT] Page sizes in millimetres (ISO 216 A4 and US Letter) and every hard cap used by the page. |
| `DECISION` | 412 | // [DECISION] Six original templates; each row carries its own palette so the SVG art stays flat (no gradients, no image |
| `LIMIT` | 488 | // [SEC:text-fitting] [LIMIT] |
| `SECURITY` | 691 | // [SEC:names] [SECURITY] |
| `SECURITY` | 995 | // [SEC:svg-build] [SECURITY] |
| `SECURITY` | 1180 | // [SEC:render] [SECURITY] |
| `SECURITY` | 1236 | // [SEC:image-input] [SECURITY] [LIMIT] |
| `SECURITY` | 1281 | // [SEC:signature-pad] [SECURITY] |
| `SECURITY` | 1343 | // [SEC:export-helpers] [SECURITY] |
| `LIMIT` | 1498 | // [SEC:export-batch] [PERF] [LIMIT] |

## What was built (vs spec)

- Six original templates (`classic-border`, `modern-ribbon`, `elegant-script`, `school-award`, `training-completion`, `appreciation`) with flat-colour SVG art; five own seals (none, starburst, rosette ribbon, laurel wreath, shield badge) drawn in `sealMarkup`.
- A4 / US Letter, landscape / portrait; exact page geometry: `pagePixels` (150/300 DPI: A4 portrait 1240x1754 / 2480x3508; landscape 1754x1240; Letter 1275x1650 / 1650x1275) and `pdfPoints` (A4 595.28x841.89, Letter 612x792 pt).
- Example certificate defaults; `formatDate` (`31 December 2026`); `normalizeState` clamps enums, lengths and image data URLs; `validateState` uses the five exact missing-field labels and blocks exports with `aria-invalid`.
- Text fitting with canvas metrics: `fitLine`, `fitName` (shrink, then wrap to 2 lines with warning), `wrapText` (description capped at 4 lines with ellipsis + warning), `fitTitle`; modern-ribbon ribbon width follows the fitted title.
- Signature: upload PNG/JPG/WebP <= 2 MB or draw on pointer pad (`touch-action: none` only while drawing); Remove signature clears both. Logo upload <= 2 MB, top-left. Unsafe or non-image data URLs rejected/dropped.
- Exports: single PDF (JPEG page image at 150 DPI inside a pdf-lib page at exact pt size), single PNG (150/300 DPI exact pixels), print current (print CSS shows only the certificate), batch PDF (one page per name, up to 200) and batch PNG ZIP via fflate (`001-Ada-20261231.png` style entries). File names `helpercove-certificate-<recipient|batch>-<YYYYMMDD>.<ext>`.
- Memory only: no storage, no autosave; Reset restores the example; busy flag blocks double clicks; status line shows batch progress.

## Self-check

- Node: extracted Zone 3 and ran the spec test table cases 1-14 plus leap date, batch cap 205->200, ZIP label safety, escaping, image data URL rejection, text wrapping, and layout finiteness for 2 page sizes x 2 orientations x 6 templates: **36 PASS, 0 FAIL**; default SVG parses as valid XML (23 nodes).
- Real `file://` Chromium (Playwright, temp folder outside the repo): 0 page errors, 0 console errors, 0 external requests; default preview shows title/name/description/org/signer/date/DATE; PNG 1x 1754x1240 and 2x 3508x2480; PDF single page 841.89x595.28; batch of 3 -> 3-page PDF 841.89x595.28 and ZIP entries `001-Ada-20261231.png`, `002-Grace-20261231.png`, `003-Linus-20261231.png`; text file upload rejected with a clear message; PNG signature+logo give 2 `<image>` nodes; 400-char description warns; empty title gives the alert and `aria-invalid`; Reset restores; theme toggles; no sideways scroll at 320 px; footer details closed.
- Not run: real print dialog, full 200-name batch timing, touch drawing on a real device, Firefox/Safari.

## Notes ([DECISION] / [IMPROVE])

- [DECISION] PDF pages embed JPEG (quality 0.92) page images at 150 DPI to keep a 200-page batch PDF smaller; PNG export stays lossless PNG at the chosen DPI. Both are page images, as the spec says.
- [DECISION] SEO title shortened to 60 characters ("Certificate Maker - Free Printable Certificates, PDF and PNG") to stay under the site's 70-character title rule; the spec title was 83 characters.
- [DECISION] PNG quality select (1x/2x) also sets the batch PNG ZIP scale; PDF stays 150 DPI per spec.
- [IMPROVE] A batch of 200 A4 pages at 150 DPI can take a while and use memory; progress text reports "i of n" and the page yields between items.
