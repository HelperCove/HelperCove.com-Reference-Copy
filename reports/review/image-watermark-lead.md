# Image Watermark — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Read: brief, spec, build report, page lines 254-1290 (Zone 3 logic, draw/preview, file-load, export). Not read before this file: the security report.

Spec match: SEO title/description, CSP P0, messages, limits (120, 2-18, 5-100, 8 px, 0.68, 0.78/0.80, 2.4, q0.92), ZIP name and duplicate names, format rules and the 12 test cases all match the spec by code reading. Tag table matches the 27 [SEC:] anchors in the page (grep checked). No innerHTML, eval, storage or network in the blocks read.

| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:render-preview] `renderPreview` l.950 | Plan is computed at preview pixel size (200-720 px wide), not image size. The 8 px corner floor and the shrink-to-fit step then act on the wrong scale, so the preview label differs from the download. Example: 120 x 80 image, default options: preview (720 x 480) font 28.8 px = 4.8 px at image scale, download uses 8 px (10% of short side). | Compute the plan at the real image size (`noteDimensions`) and scale the context by pvW / w before `drawWatermark`. | Open |
| L3-2 | Med | [SEC:stamp-plan] `computeStampPlan` l.677-684 | Corner shrink loop removes only 1 px per step and stops after 64 steps, so a large image with a long label cannot shrink to fit. Example: 4000 x 3000, 18% font = 540 px, 120 characters: 64 steps leave 476 px, the label is about 27,000 px wide on a 4000 px image. Spec: "shrink the font until it fits". | Step by max(1 px, 5% of the font) so 64 steps reach the 8 px floor from any size. | Open |
| L3-3 | Low | [SEC:stamp-plan] l.692 `fill` chain | Template tokens are replaced in turn; not a defect today because only numbers and fixed corner names are inserted. | None. | Accepted (no change) |

Design B, contrast and 320/768/1280 layout were not re-run here (build report lists them as run; Step 5 QA owns the browser pass).
