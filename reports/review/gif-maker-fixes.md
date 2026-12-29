# gif-maker fixes (Step 3 FIXER, Claude Sonnet, 2026-12-26)
- S2-1 | Med | Added MAX_FILE_BYTES 25 MB, MAX_SOURCE_PIXELS 50M, MAX_TOTAL_SOURCE_PIXELS 200M and MSG.errTooBig/errTotalBig; addFiles rejects and closes oversize sources. Checked by code read. Fixed.
- S2-2 | Med | addFiles rechecks MAX_FRAMES after decode, before push (check and push are synchronous), closing the rejected source. Checked by code read. Fixed.
- L3-1, L3-2 | Low | No change needed. Accepted.
- L3-3 | Low | thumbUrl revoke on Remove/Reset not verified; Step 5 to check. Accepted.
- Step 6 (Claude Sonnet, 2026-12-26) S2-1 | Med | Added readHeaderSize (PNG/GIF/WebP/JPEG header, first 1 MB) and call it in addFiles before decodeImage; MAX_SOURCE_PIXELS enforced pre-decode, unreadable header rejected with errBadImage. Code read only, not run. Fixed.
- Scope note (S2 scope remark): the build tag table lists tags with line numbers, not the 26 `[SEC:]` anchor names. All anchors exist in the code (Grep). The build report is not edited, per brief. Accepted.
- Step 6 round 2 (Claude Sonnet, 2026-12-26) S2-1 | Med | readHeaderSize now walks the GIF block structure (extensions, image descriptors, color tables) and takes the largest of the logical screen and every frame descriptor; a truncated 1 MB read re-reads the whole file (already capped at 25 MB); malformed or truncated structure returns null and is rejected with errBadImage. Code read only, not run. Fixed.
