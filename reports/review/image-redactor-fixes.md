# Fixes — image-redactor (batch-31, Step 3 FIXER, Claude Sonnet, 2026-12-31)

- L3-1 / S2-3 (Med/Low): `validateImageSize` now rejects `w * h >= MAX_PIXELS`, so 6000 x 6000 returns "too large" as spec test 1 requires; 3000 x 3000 stays ok at 9 MP and 6001 x 100 stays rejected. Checked by reading the edited line 309 (no run). Fixed.
- L3-2 (Low): the spec prose says "up to 36 megapixels" but test 1 rejects exactly 36 MP. The spec was followed on the test table; the message text is unchanged. Spec owner should reword to "under 36 megapixels" or drop the 6000 x 6000 case. Accepted.
- S2-1 (Med): `clampBox` now returns `invalid box` for non-finite x, y, w, h, W or H (NaN, Infinity). Checked by reading the edit (no run). Fixed.
- S2-2 (Med): selected-mark strength and brush-radius slider edits now call `sliderUndo()` once per drag (one `pushUndo`, which also clears Redo); the slider `change` event re-arms it (`onSliderDone`). New JSDoc, still inside `[SEC:events-style]`. Checked by reading the edit (no run). Fixed.

Not run: browser tests, gate. Build report tag table is correct (10 anchors match the Grep); lines after 1157 shift by about 20 after this edit.
