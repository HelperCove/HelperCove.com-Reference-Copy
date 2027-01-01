# Step 3 fixes — hash-generator

- S2-1 (Med): `chooseFile` in [SEC:controller] now does `state.seq++` before clearing state on an oversized file, so an earlier pending hash can no longer render or overwrite the "File is over 100 MB" message. Status: Fixed in source. NOT RUN: a Node replay (pending slow read, then a 104857601-byte file) was written to the system temp folder, but the `node` call was refused by the permission system, so there is no observed output. Expected log after the fix: `ready,clear,toobig`, with no RENDER or `hashed`. Step 5 QA should re-run this case.
- S2-2 (Low): tag table omits `[SEC:format]` (line 359); the page has 14 anchors, not 13. Not a source defect. Accepted; the build report is not edited.
- L3-1 (Low): file mode re-reads the file on each compare keystroke or toggle. Accepted: output is correct, and caching bytes is a polish change outside Step 3 scope.
- L3-2 (Low): same as S2-2. Accepted.
- Left behind: `hg_t.js` in the user's temp folder (`%TEMP%`). I could not delete it.
