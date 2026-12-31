# passport-photo-maker — fixes (Step 3 FIXER, Claude Sonnet, 2026-12-31)

- L3-1 / S2-2: Fixed. Added `state.maskBase`; `onPointerUp` draws the stroke that falls off the 60-step list into it, `replayMask` draws it first, `resetMask` and `resetAll` clear it. Checked by reading draw order; no browser run.
- L3-2 / S2-1: Fixed. `setupPhoto` keeps `state.img`; `renderPhotoCanvas` draws it through scale, translate, rotate and flip matching `buildOriented`, then applies the mask as before. Checked by reading the transform order; no browser run.
- L3-3: Accepted. Fixed short status strings; no behaviour effect.
- L3-4: Accepted. Nested button in role=button drop zone; keyboard opens the picker once.
- L3-5: Accepted. Dead hidden `#preview-empty` note, harmless.
- Build report tag table: line numbers for tags and anchors after line ~860 moved by 3 to 14 lines after these edits; anchors and tags themselves are unchanged. Shared files: no change needed.
