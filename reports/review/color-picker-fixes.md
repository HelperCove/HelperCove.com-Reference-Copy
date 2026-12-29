# Fixes — color-picker (batch-11, Step 3 FIXER / DEPENDENT_REVIEW)
- L3-1 (Low): no change; pixel guard bounds canvas work, and the new 50 MB cap (S2-1) now bounds decode input. Accepted.
- S2-1 (Med): added `MAX_FILE_BYTES` (50 MB) in [SEC:constants], `MSG.fileBig`, and a size check in `isSupportedFile` ([SEC:file-check]) before the object URL is created. Checked by reading the edited lines; no browser run. Fixed.
- S2-2 (Med): [SEC:pick] gained `pickPixelAt` and `handleCanvasKey` (arrows, Shift = 10 px, first key picks center); [SEC:events-pick] binds keydown; canvas has `tabindex="0"` and an updated aria-label. Click path now shares `pickPixelAt`. Checked by reading the edits; no browser run. Fixed.
- Note: the build report's tag table line numbers shift by about +40 after the fixes. Shared files: none needed.
