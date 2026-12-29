# images-to-pdf: fixes (Step 3 FIXER, Claude Sonnet, 2026-12-26)
Checks: no shell was available in this session, so no script or browser was run. Each fix was checked by reading the edited code and tracing the cases by hand. Runtime checks stay UNVERIFIED for Step 4/5.

- S2-1 / L3-1 (Med) Fixed: `[SEC:strip-jpeg]` keeps a JFIF APP0 only when it is exactly 16 bytes with no thumbnail; any other valid JFIF APP0 is rebuilt as the 18-byte header (extra bytes and thumbnail dropped). `[SEC:verify-stripped]` now requires `len === 16`. Traced: len 16 passes unchanged; len 22 with zero thumbnail is rebuilt and verifies; a 2x1 thumbnail is rebuilt.
- S2-2 (Med) Fixed: `[SEC:canvas-target]` uses `Math.floor`, so `w * h <= scale^2 * W * H <= 16.7 MP` always (5000x5000 gave 4087x4087 = 16,703,569 before; now 4086x4086 = 16,695,396, under the cap). Unscaled images keep their exact size. JSDoc EDGE updated.
- S2-3 (Med) Fixed: `[SEC:embed-choice]` now refuses a re-read file that is over 50 MB, has a header that fails `preflightImage`, is over 100 MP, or whose detected format differs from the card's. Reuses MSG.tooLarge / notImage / tooManyPixels. JSDoc EDGE updated.
- S2-4 (Low) Fixed (trivial): `[SEC:preflight-image]` JPEG branch returns null on marker 0x00 and on SOF `len < 8`.
- L3-2 Accepted: wording only; behaviour is correct and the messages are plain words.
- L3-3 Accepted for the dimension reuse: the file is the user's own and the add-time dims are only labels; the size, header and pixel caps are now repeated at build time (S2-3).
- L3-4 Accepted: thumbnails are flattened on white, so a white backing is the correct colour in both themes.
- L3-5 Accepted: the brief gives no target or wording for a footer ledger link and other pages may not be read; raise at Step 9.
- L3-6 Accepted: the stripper's promise is removal of named metadata markers; structural segments are required by the decoder and are not an EXIF/GPS/XMP/IPTC/comment channel in practice.

## Step 6 FIXER / DEPENDENT_REVIEW, round 1 (Claude Sonnet, 2026-12-26)
Checks: no build, no browser, no full suite run. Each change was checked by reading the edited code and tracing the named cases by hand; runtime checks stay for Step 7. No shared (`src/_shared`) change is needed.
- S2-3 Fixed: `[SEC:embed-choice]` `embedForPdf` now throws MSG.tooLarge when `item.file.size > MAX_FILE_BYTES` before `await item.file.arrayBuffer()`. Post-read checks kept. Traced: a swapped 60 MB file is refused before any read.
- S2-4 / Q5-2 Fixed: `[SEC:preflight-image]` JPEG branch now returns null when `offset + len > n` (same line as `len < 2`), before any SOF read. Traced: FF D8 FF C0 FF FF 08 00 01 00 01 03 has offset 4, len 65535, n 12, so it returns null; a valid SOF with len 17 and enough bytes is unchanged.
- L3-3 / Q5-3 Fixed (reopened, now fixed): `[SEC:embed-choice]` passthrough JPEG record uses the re-read header size (`dims.width`, `dims.height`) instead of the add-time `item.width/height`. The PNG and redraw paths already take sizes from the re-read bytes. Not run; the card label, canvas budget and page plan in `[SEC:build-pdf]` still read add-time size, which is safe because S2-3 caps the re-read file. Page layout from a swapped file's size is left for Step 7 to confirm.
- L3-5 / Q5-1 Fixed (reopened, now fixed): Zone 2 footer gets a "View Audit Ledger" link to `https://github.com/HelperCove/HelperCove.com-Reference-Copy/blob/main/audit/images-to-pdf/AUDIT.md` with `rel="noopener noreferrer"`, same wording and target form as `src/resize-image.html` and `template-master.html`. It is an anchor, not a request, so CSP is unchanged.
- Receipt `reports/images-to-pdf.json`: gate log says `RECEIPT CHECK ... OK (exit 0)`; not edited.

## Step 6 FIXER / DEPENDENT_REVIEW, round 2 (Claude Sonnet, 2026-12-26)
Checks: no build, no browser, no full suite run. Hand-traced only; runtime checks stay for QA recheck round 2. No shared (`src/_shared`) change is needed. Receipt `reports/images-to-pdf.json` is valid per the gate log; not edited (QA updates it).
- L3-3 / Q5-3 Fixed: `[SEC:embed-choice]` `embedForPdf` now throws new `MSG.fileChanged` when the re-read header size differs from the card (a JPEG may match swapped, for EXIF rotation) or when the upright / WebP-alpha / direct-PNG flags differ. This runs before any decode or embed, so `[SEC:build-pdf]` page plan (`pagePlan(item.width, item.height)`), canvas estimate and reservations always match the embedded image; `[SEC:build-pdf]` itself is unchanged. Traced: a 1x1 card re-read as 200x100 throws; an unchanged file passes; a rotated JPEG (header size swapped vs bitmap) passes; the passthrough reservation flag cannot go stale. JSDoc EDGE updated.

## Step 6 FIXER / DEPENDENT_REVIEW, round 3 (Claude Sonnet, 2026-12-26)
Checks: no build, no browser, no full suite run. Hand-traced only; runtime checks stay for QA recheck round 3. No shared (`src/_shared`) change is needed. Receipt `reports/images-to-pdf.json` not edited (gate log shows no failure for it).
- L3-3 / Q5-3 Fixed: `[SEC:embed-choice]` `embedForPdf` now reads the EXIF orientation once and compares the re-read size to the card after the actual turn: only orientations 5-8 swap width and height; upright and orientations 2-4 (and PNG/WebP) need an exact match. The upright flag reuses the same value. Mismatch throws MSG.fileChanged before any decode or embed. Traced: upright 200x100 file vs 100x200 card throws; EXIF-6 header 200x100 vs card 100x200 passes; unchanged upright passes. JSDoc EDGE updated.
