# Image Watermark — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet)

Node check: Zone 3 of the edited page run in Node (temp script outside the repo). Inline script syntax check: ok.

- L3-2 / S2-2 (Med) Fixed. `computeStampPlan` shrink step is now max(1 px, 5% of the font) (`FONT_SHRINK_RATIO`). Node: 4000x3000, 120 chars, default 6%: font 47.4 px, est. width 3871 px (fits 4000; before: 116 px, 9466 px). 18% font: 48.5 px, width 3955 px. Regression: 640x480 DRAFT font 28.8 at (630, 470); 120x80 font 8 at (117, 77); 1x1 font 8.
- S2-1 (Med) Fixed. `addFiles` now calls `setBusy(true)` before the decode loop and `setBusy(false)` in `finally`. Reset, Remove (select), exports and the file input are locked while files decode (`selectImage`, `removeImage`, `resetAll`, `exportImage`, `exportZip` already return when busy). Checked by code reading; no browser run in this step.
- L3-1 (Med) Fixed. `renderPreview` computes the plan at the real image size and scales the context to the preview, so the 8 px floor and fit rules match the download. 120x80 default: plan font 8 px at image scale, drawn at 8 x 6 = 48 px on the 720 x 480 preview (before: 28.8 px). Checked by code reading and the Node plan numbers above.
- L3-3 (Low) Accepted: `fill` chain only inserts numbers and fixed names; no defect.
- Build report tag table: line numbers after line 277 shift by 2 to 12 lines after these edits (anchors unchanged, all 27 still present). Accepted: the builder's report is not edited; Step 5 QA should use the anchors, not the line numbers.
- Resource caps (security note): the spec gives no image or ZIP size limit; none added. Accepted, no number invented.
- Temp script `iwtest.js` is in the system temp folder; the tool could not delete it (path outside the session). Not in the repo.
