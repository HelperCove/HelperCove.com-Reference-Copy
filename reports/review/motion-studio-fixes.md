# motion-studio — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2027-01-02)

Security report: CLEAN, 0 findings (nothing to merge). Only `src/motion-studio.html` was edited. No shared-file change needed.

- L3-1 Fixed: `[SEC:apply-comp-settings]` now reads the four fields as text, treats blank as invalid, and checks finite before clamping. Node run on the extracted function: blank width -> `err:bad`, project unchanged; width 99999 -> 4096; 1920x1080, 12 s, 60 fps -> `[1920,1080,12,60]`; duration `abc` -> `err:bad`.
- L3-2 Fixed: `[SEC:handle-transform-input]` treats blank or whitespace as invalid. Node run: `''` -> `err:bad`; `'  '` -> `err:bad`; `'150'` -> set opacity=100; `'0'` -> set opacity=0.
- L3-3 Fixed: Zone 1 Lead line now `findings 5 / fixed 3 / accepted 2`.
- L3-4 Accepted: tag-table line numbers are stale, the build report says so, and it is the builder's file. Anchor names are current.
- L3-5 Accepted: anchors inside JSDoc blocks are harmless and greppable.

Note: the temp test script `ms-test.js` is in the system temp folder; this session could not delete it (path outside the allowed folders).
