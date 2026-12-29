# powerpoint-to-pdf — fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-27)
- S2-1 (High): [SEC:parse-shapes] parseTableFrame and [SEC:render] drawTable. gridSpan is now a whole number clamped to 1..LIMITS.MAX_TABLE_COLS (100); gridCol and tc counts per row are capped at the same limit; drawTable caps colCount at 2x that. Checked by reading the loops (all bounded by <= 200). `node --check` could not be run in this session (no shell); no browser run. Fixed (syntax check still owed at Step 4).
- S2-2 (Med): [SEC:images] loadImages decodes one image at a time. imageDims reads PNG, GIF, JPEG and WebP headers and skips an image over LIMITS.MAX_IMAGE_PIXELS (40 MP) or a running total over MAX_IMAGE_TOTAL_PIXELS (120 MP) before decode; unknown headers are checked after decode and closed if over budget. Over-budget images draw the existing placeholder. Checked by reading; no image-bomb run. Fixed.
- L3-1 (Low): white canvas behind slide thumbnails stays literal (a slide is white paper in both themes). Accepted.
- L3-2 (Low): audit receipt placeholders are filled by later steps. Accepted.
- L3-3 (Low): no-op try/catch in loadFile has no effect; left alone. Accepted.
- Shared-file needs: none. Build report tag table: correct for the lines read (line numbers of later blocks shift by about +90 after these edits; Step 4 gate stamps the file).

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet, 2026-12-27)
- Q5-1 (Med): [SEC:images] loadImages at +2747-2748. Any image whose header imageDims does not recognise (BMP, SVG, TIFF, truncated or odd headers) is now refused before createImageBitmap and draws the placeholder; a non-finite pixel product is also refused. Doc comments updated. Checked by reading; no browser or decoder run (no shell). Fixed, pending Step 7 round 2.
- S2-2 (Med): same change as Q5-1 (duplicate); every accepted image is now size-checked from its header before decode, and the post-decode check remains as a second guard. Fixed, pending Step 7 round 2.
- Receipt: reports/powerpoint-to-pdf.json reported OK in the gate log; not edited.
- Shared-file needs: none.

## Step 6 FIXER / DEPENDENT_REVIEW round 2 (Claude Sonnet, 2026-12-28)
- Q5-2 (High): [SEC:parse-shapes] identityMap +1576-1579 now converts top-level x/y/w/h from EMU to points (/12700). groupMapper already scales child EMU space into the group box, which is now in points, so group children, pictures, tables and connectors reach [SEC:render] in points (e.g. x=914400 gives 72 pt). Page stays 960x540 pt. Checked by reading; no shell or browser run. Fixed, pending browser recheck.
- Shared-file needs: none.
