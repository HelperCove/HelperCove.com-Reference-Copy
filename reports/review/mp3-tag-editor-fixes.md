# mp3-tag-editor — Step 3 fixes

- L3-1 / S2-1 (Med): `parseId3v2` now keeps `raw` (untouched frame body); `buildId3v2` copies `f.raw || f.payload` for unmanaged frames with the original flags. Node: v2.4 PRIV flags 0x02 body `FF 00 01 02` and PRIV flags 0x01 body `00 00 00 09 07 07` re-saved with title "New": both bodies byte-identical, flags [0,2] and [0,1] kept, title "New", audio tail `FF FB 01 02 03` identical. Fixed.
- S2-2 (Med): after the frame loop, if MAX_FRAMES was reached with frames still left, `parseId3v2` returns error "damaged" (Save stays off, nothing dropped). Node: 4096 frames exact -> ok (4096); 4096 + padding -> ok (4096); 4097 frames -> ok:false "damaged"; 100 frames -> ok (100). Fixed.
- S2-3 (Low): tag table lists risk-tag lines, not anchors; not a source defect. Lead grepped all 37 anchors and read the logic/controller blocks it needed. Accepted (no patch).
- L3-2 (Low): v2.3 TYER not mapped to year; spec names TDRC only. Accepted.
- L3-3 (Low): v2.3 flag bits copied as given, per spec. Accepted.
- L3-4 (Low): Design B / a11y / file:// not run here; Step 5 QA owns it. Accepted.
- Shared files: no change needed.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (2027-01-01)
- Residual S2-1: tag-level unsync (v2.3 flag 0x80) cannot close by page edit; owner decision needed. Node on actual parser/build: PRIV wire FF 00 E1 -> ok, 1 frame, payload [255,225]; saved tag FF E1 size 2 (v2.4, unsync off); reparse ok payload [255,225]. Logical payload is preserved; copying wire bytes FF 00 E1 into an unsync-off tag would corrupt it. Options: accept as-is, or reject tag-level-unsync tags as unsupported.
- Shared files: no change needed.

## Step 6 FIXER / DEPENDENT_REVIEW round 2 (2027-01-01)
- Residual S2-1: tag-level unsync (v2.3 flag 0x80) cannot close by a page edit without a spec decision; owner decision needed. No source edit, no new example (round 1 Node results stand: PRIV wire FF 00 E1 -> payload [255,225] -> saved FF E1 -> reparse [255,225]). Options: accept as-is (logical payload kept), or reject tag-level-unsync tags as unsupported.
- Shared files: no change needed.

## Owner decision (2027-01-01)
- S2-1 (Med): Accepted as-is by the owner (delegated to Buffy). Reason: the spec requires the saved tag to have unsynchronisation off (test case 9); a tag-level-unsynchronised input tag decodes to the logical payload FF E1; padded wire bytes FF 00 E1 under an unsync-off flag would corrupt the payload. Guards kept: unmanaged frames keep the `raw` body and original flags; no double transform. See audit/mp3-tag-editor/AUDIT.md Fix Log row 13.
