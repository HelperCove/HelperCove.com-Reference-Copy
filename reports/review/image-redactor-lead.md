# Lead review — image-redactor (batch-31, Step 3 REVIEWER, blind)

Read: brief, spec, build report, engine block lines 272-720, loadFile/download 1040-1126, grep for banned APIs.

- Anchors: Grep finds 10 `[SEC:]` anchors (272, 278, 285, 722, 1157, 1214, 1399, 1437, 1460, 1508). The build report tag table lists all 10 with matching lines. OK.
- Banned APIs: no innerHTML, outerHTML, document.write, eval, new Function, storage, fetch, XHR, cookie. OK.
- JSDoc present on every engine function read; `MSG` strings match spec text exactly (badType, badImage, emptyFile, tooLarge, warn, exported).
- Constants match spec: 6000, 36 MP, preview 1400, undo 60, box min 3, pixelate 4-48 (16), blur 4-64 (12, x0.75 -> 9), brush 2-60 (8), zoom 0.25-4, JPG 60-100 (90).
- makeFilename, clampBox, hitTest (topmost first, brush radius + 4), buildExportCanvas (fresh canvas, white fill for JPG, redactions at scale 1) follow the spec.
- Export: object URL revoked after 4 s; canvas freed after toBlob. loadFile revokes URL on load and error.

## Findings

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:umd] 309 | Spec test 1 says `validateImageSize(6000, 6000)` must return "too large", but the code uses `w * h > MAX_PIXELS`, so 6000 x 6000 (exactly 36 MP) is accepted. | Change the megapixel test to `>=`. | Open |
| L3-2 | Low | [SEC:umd] 291 | The spec's own text says "up to 36 megapixels" while test 1 rejects exactly 36 MP. The spec is internally inconsistent; the message text is spec-exact so it stays. | Accept; note in fixes report for the spec owner. | Accepted |

## Merge with security report (read after the findings above)
- S2-1 (Med) clampBox accepts NaN/Infinity: confirmed, Fixed.
- S2-2 (Med) slider edits skip undo/redo bookkeeping: confirmed, Fixed (`sliderUndo`).
- S2-3 (Low) same as L3-1/L3-2.
- L3-1 now Fixed.

Not checked (no run): contrast, 320/768/1280 layout, theme and saved-copy behaviour, SEO title/description and FAQ text, controller blocks outside 1025-1126.
