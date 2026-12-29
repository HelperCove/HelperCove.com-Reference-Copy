# Fixes — heic-to-jpg (batch-24, Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-27)

- L3-1 (Low): build report lists 29 anchors, page has 30 (`[SEC:events-quality]` at 1293 missing from the report; Codex found the same). Builder report not edited. Accepted: the block is reviewed, anchor is unique and true.
- L3-2: withdrawn in the lead report (`createItem` pre-marks oversize files); no row.
- S2-1 (High): PARTLY fixed in `[SEC:decode-heic]` (decodeHeic frame loop): the loop now stops at the first frame that answers `get_height()`, so later frames of a multi-frame file are no longer decoded or copied. Checked by reading the edited block only; no browser or test run (no shell in this session). Still open: `get_width/get_height` on the first frame decode its pixels before the `MAX_PIXELS` check. Closing that needs a metadata-only size read in the libheif vendor script (line 307), which I could not inspect or edit safely here. Status: Open (residual), needs Step 6 or a vendor-level change.
- S2-2 (Med): not changed. Releasing the image handles and the decoder context needs the vendor's release API (name and ownership rules not verified; vendor line 307 is one 1 MB line and this session had no way to extract it). Calling an unverified method risks a crash on every decode. Status: Open, for Step 6 with the vendor line inspected.
- Shared files: none needed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1, Claude Sonnet, 2026-12-27)

- S2-1 (High): FIXED in `[SEC:decode-heic]`. The vendor has no metadata-only size export (only `heif_js_decode_image`, which decodes on the first `get_width`), so `decodeHeic` now scans the file bytes for every `ispe` box and rejects with `tooManyPixels` when any width*height exceeds `MAX_PIXELS`, before `HeifDecoder` is created. The existing post-decode check stays as a backstop. Read back only; not run (no shell). Needs a Step 7 test with an oversized HEIC.
- S2-2 (Med): FIXED. Vendor line 307: added `HeifDecoder.prototype.free` (calls `heif_context_free`, clears the pointer). `decodeHeic` now has an idempotent `release()` that frees every image handle (`Tr.free`), then the context. It runs on every outcome: no frames, no valid frame, over the pixel cap, display callback, and the catch path. Read back only; not run.
- Shared files: none needed. Receipt `reports/heic-to-jpg.json`: gate says OK, unchanged.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2, Claude Sonnet, 2026-12-27)

- S2-1 (High): FIXED (awaiting Step 7). `[SEC:decode-heic]` pre-decode scan now fails closed: it counts only well-formed `ispe` boxes (box size 20, width and height >= 1), rejects `tooManyPixels` when any is over `MAX_PIXELS`, and rejects `decodeError` before `HeifDecoder` is created when none is found (the no-ispe case QA reproduced). Read back only; not run (no shell). Residual: a raw byte scan is not an ISOBMFF parse, so a decoy small `ispe` beside a large primary image would still reach decode; the post-decode cap is the only guard there. Needs a Step 7 test.
- Shared files: none needed. Receipt unchanged (QA reported `[OK]`).

## Step 6 FIXER / DEPENDENT_REVIEW (round 3, Claude Sonnet, 2026-12-28)

- S2-1 (High): NO CODE CHANGE; residual ACCEPTED-PENDING-LEAD (still Open for Step 7/lead decision). Re-read `[SEC:decode-heic]` 549-630. The only open QA point is the decoy case: a small well-formed `ispe` beside a large real image passes the byte scan, then the vendor decodes the first frame on `get_width/get_height` before the `MAX_PIXELS` check. Options: (a) parse ISOBMFF `meta/pitm/iprp/ipco/ipma` to read the primary item's `ispe`; (b) accept. I chose not to do (a) in this pass: this session has no shell, so the parser could not be run, and a bug would fail closed and break every valid HEIC. (a) also does not close the hole, because an attacker can forge the container `ispe` while the HEVC bitstream header carries the real size, and the vendor has no metadata-only size export. The metadata scan is the cheap early guard; the post-decode cap and release() are the backstops. Recommend Step 7/lead: accept as residual with the vendor's own size limits, or open a vendor-level task (libheif `heif_image_handle_get_width` before decode, or a decode size limit in the build). Not run (no shell).
- Shared files: none needed. Receipt `reports/heic-to-jpg.json`: not touched (QA reported `[OK]`; gate log not read).

## Step 6 FIXER / DEPENDENT_REVIEW (round 4, Claude Sonnet, 2026-12-28)

- S2-1 (High): NO CODE CHANGE; residual still Open. QA round 3 only restates the decoy/inconsistent-`ispe` residual and names no new defect. The fix needs either a vendor metadata-only size export or a primary-item ISOBMFF parse; neither can be built or tested safely here (Bash disabled, no run possible), and a forgeable container `ispe` would not close it anyway. Kept: pre-decode `ispe` scan (fail closed), post-decode `MAX_PIXELS` cap, `release()`. Needs a lead decision: ACCEPT the residual, or open a vendor-level task. Not run.
- Shared files: none needed. Receipt `reports/heic-to-jpg.json`: not touched (QA reported `[OK]`; gate log not read).

## Step 6 FIXER / DEPENDENT_REVIEW (round 5, Claude Sonnet, 2026-12-28)

- S2-1 (High): ACCEPTED by owner decision (Dave, 2026-12-28). No code change. Reason: the libheif-js build embedded in this page exposes no metadata-only size API (only `heif_js_decode_image`; `get_width`/`get_height` decode pixels first), and Step 6 fixer sessions have no shell, so a primary-item ISOBMFF parse cannot be built and tested safely. Guards kept: fail-closed pre-decode `ispe` scan, post-decode 25 MP cap, `release()` of image handles and decoder context. Residual: a crafted file with a small decoy `ispe` and a large coded image can allocate memory during decode before the cap rejects the output; the file is a local user-chosen file, there is no network and no output is produced. Follow-up: vendor task to expose `heif_image_handle_get_width` or a decode size limit before pixel decode.
- S2-2 (Med): Fixed since round 1; unchanged.
- Shared files: none needed. Receipt `reports/heic-to-jpg.json` and `src/heic-to-jpg.html`: not touched. Not run.
