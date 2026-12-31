# photo-metadata-remover — Step 3 lead review (BLIND_AUDIT), 2026-12-31

Scope: spec vs page; blocks read: constants, messages, gps, jpeg-strip, strip-image, file-load, export-resave, export-download. All 31 [SEC:] anchors in the page match the build report tag table (grep checked).

Spec match: MSG strings, LIMITS, GPS math (6 dp, S/W negative, DMS 2 dp), strip rules, re-parse before download, no storage/network all match the spec.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:export-resave] 1816 | Square JPEG with Orientation 5-8: decoded size equals raw SOF size even though the browser already rotated it, so the 5-8 transform is applied a second time and the clean copy is turned the wrong way. | Apply the manual 5-8 transform only when width !== height. | Open |
| L3-2 | Med | [SEC:jpeg-strip] 1009-1032 | stripJpeg copies bytes one at a time into a plain JS array, then builds a Uint8Array. A large JPEG (tens of MB) needs hundreds of MB of heap and can freeze or crash the tab. | Collect subarray slices and join them into one preallocated Uint8Array; bytes unchanged. | Open |
| L3-3 | Low | [SEC:strip-image] 1362 | Orientation 2-4 relies on the browser rotating on decode; older browsers would leave it unrotated. | Accept: all current browsers rotate on decode (documented in [DECISION]). | Open |

Notes: no High findings. Build report tag table is accurate. Shared-file changes: none.
