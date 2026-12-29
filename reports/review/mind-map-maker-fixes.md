# mind-map-maker — fixes (Step 3 FIXER)
- S2-1 (Med): `addChild` now counts the parent's depth and returns `{limit:true, depth:true}` past MAX_DEPTH; `doAddChild` drops the undo step and calls `announceLimit("depth")`; new `MSG.depthLimit`. Checked by reading callers only (no browser run). Fixed.
- L3-1 (Low): build tag table lists `[SEC:viewport-input]` at L275; real anchor is L2269. Build report not edited. Accepted.
- L3-2 (Low): `exportPng` does not revoke its blob URL when the image fails to load; local only. Accepted.
Shared files: no change needed.
