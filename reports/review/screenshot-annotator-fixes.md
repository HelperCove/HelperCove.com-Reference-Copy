# screenshot-annotator — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet)

- S2-1 / L3-1 (Med, same defect): `[SEC:text-editor]` 1637 now uses `ed.value.trimEnd()` instead of `replace(/\s+$/, "")`. Node check: `"hello  \n "` gives length 5, `"a b\t"` gives 3, `"   "` gives 0, all equal to the old regex result; `"x" + 50000 spaces + "y"` (nothing to trim) took 2230 ms with the old regex and 0 ms with `trimEnd`, same result length 50002. Fixed.
- L3-2 (Med): JSDoc WHY and `[SECURITY]` note at `[SEC:file-load]` 1466-1468 now say type and bytes are checked before reading and the pixel count is checked after decode and before `acceptImage`. Comment only, no behaviour change, line count unchanged. Fixed.
- L3-3 (Low): `exportImage` and `copyImage` create and render the canvas inside the `try`, so a null context or allocation failure on a very large image shows `exportFailed` or `copyFailed`. Line count unchanged. `node --check` on the extracted script: OK. Fixed.
- Tag table in the build report stays correct (no line shifted). Shared change needed: none.
- Not verified: browser run, a real pre-decode pixel limit (would need header parsing; not added, spec only requires the 40 MP limit with the current image kept).
