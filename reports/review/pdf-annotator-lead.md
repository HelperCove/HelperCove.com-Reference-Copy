# pdf-annotator — Step 3 lead review (BLIND_AUDIT, Claude Sonnet, 2026-12-31)

Read: brief, spec, build report, page lines 395-1194 (Zone 3), grep of CSP/SEO/FAQ/forbidden APIs, 1888-1913, 2020-2026. Security report not opened before this file was written.

## Checks that pass
- Tag table lists all 20 `[SEC:]` anchors found by Grep (build text says 19 unique; table has 20 rows, so the count in the prose is off by one, harmless).
- Spec test cases 1-10 traced by hand against the code: all match (rotation, displayedSize, displayToPdfPoint 0/90, selection rects, moveAnnotation clamp, resizeBox min 0.02, layoutTextBox, typeLabel/describe, largePdfWarning text).
- Constants match spec (250/100 MB, 300 pages, zoom list, palettes, stroke 1-8 default 2). File names and list header lines match spec.
- CSP is the P0 line with connect-src 'none'. Title and meta description match the spec. 3 FAQs present with spec headings.
- No innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/Worker in page code (only matches are in the vendored minified engines, lines 348 and 372).
- Not checked here (not run): contrast, Design B visuals, 320/768/1280 px (build report measured no sideways scroll).

## Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:model] 1910 / [SEC:constants] 469 | Spec message "No text layer on this page (scanned page), so a rectangular <tool> was drawn." is never shown: `MSG_SCANNED_DRAW` is defined but unused; a rectangle drawn on a scanned page only says "Added Highlight (Yellow)." | In addAnnotation, for highlight/underline/strikeout on a page with no text layer, use `MSG_SCANNED_DRAW + tool name lower-case + " was drawn."` | Open |
| L3-2 | Low | [SEC:constants] 461 | `MSG.textNoneShort` reads "...highlights become rectangles." and is unused; spec says "...highlights become drawn rectangles." | Change text to the spec wording (unused constant, no behaviour change) | Open |
| L3-3 | Low | [SEC:render] ~1794 | Spec page status "N of M pages have selectable text; scanned pages use rectangles." is not implemented (only per-page ready / none messages). Needs scanning every page's text up front, which is slow on large PDFs. | Accept: per-page status already tells the user; no number invented | Open |
