# Fixes — layered-image-editor (batch-23 Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet)
- S2-1 / L3-1 (Med): `openProjectFile` now rejects files over 80 MB, unzips with an fflate `filter` (64 MB per entry, 256 MB total), requires project.json, caps layers at 100. Checked by code read only (no shell for `node --check`). Fixed.
- S2-2 (Med): integer width/height within 60 MP required; new `pngPixels` reads each PNG header and enforces a 400 MP total budget before any decode. Code read only. Fixed.
- L3-2 (Low): opacity coerced to a clamped number; unknown blendMode becomes `normal`. Fixed.
- L3-3 (Low): Accepted. MSG holds theme text only; live controller strings must stay verbatim (builder DECISION).
- S2-1 / L3-1 (Med, round 2): filter now charges max(size, originalSize), rejects stored entries with unequal sizes, caps entries at 256, re-checks actual output lengths after unzip, caps project.json at 8 MB before parse. Code read only. Fixed.
- S2-2 (Med, round 2): typeof-number width/height, non-empty layers array; all metadata and PNG headers validated first (60 MP per image, 400 MP total) before any decode; decode is sequential. Code read only. Fixed.
- L3-2 (Low, round 2): already Fixed in the Step 7 recheck; no change.
- Build tag table: lists only some anchors in its first table but the full 33 in the list below it; matches Grep. Line numbers after 3528 are now about 25 lines later.
