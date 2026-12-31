# pdf-page-numbers — Step 3 fixes (Claude Sonnet, 2026-12-31)

Lead review (L3-x): no findings. Security findings S2-1..S2-3 (Med) merged and fixed in `src/pdf-page-numbers.html` only. Verified by re-reading the edited blocks; no browser or Node run in this step.

- S2-1 Fixed: `[SEC:file-load]` now inspects all pages (size, rotation, finite positive width/height) in a try/catch before `state` changes; a failure shows `MSG.damaged` and keeps the old file. `ensureMeasureFont`/`updatePreview` are in a try/catch that shows `MSG.damaged`.
- S2-2 Fixed: `[SEC:render-preview]` scale is `min(PREVIEW_MAX_PX/width, PREVIEW_MAX_HEIGHT_PX/height)`; new constant `PREVIEW_MAX_HEIGHT_PX = 640` in `[SEC:state]`. Non-finite or non-positive page sizes are rejected at load; `computeLayout` also falls back to 1 for non-finite sizes.
- S2-3 Fixed: `[SEC:layout]` uses `gapX = min(margin, 0.4*displayWidth)`, `gapY = min(margin, 0.4*displayHeight)`, caps the font at half the page height and lowers the scaling floor from 0.1 to 0.01. Normal pages (width and height at least 300 pt at margin 120, or at least 2.5x the margin) are unchanged. Decision: on tiny pages the margin is smaller than typed so the stamp stays on the page.

Shared files: none needed.

## Step 6 round 1 (Claude Sonnet, 2026-12-31)

- S2-3 Fixed: `[SEC:layout]` no longer clamps page sizes to 1 pt (only non-finite or non-positive fall back to 1), `maxWidth = displayWidth - 2*gapX` with no floor, and the font scales to `maxWidth/textWidth*0.999` with no 0.01 floor or rounding, so the label fits the real usable width on any page and position. Re-read only; no run. Shared files: none needed.
