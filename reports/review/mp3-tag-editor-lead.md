# mp3-tag-editor — Step 3 lead findings (blind, before the security report)

Scope read: spec, build report, [SEC:constants..parse-id3v1..save-build..file-load..save]. Not run: browser (layout, contrast, theme, keyboard, file:// copy) = UNVERIFIED. Tag table lists 17 lines; the page has 37 [SEC:] anchors (table is a line-tag list, not an anchor list; no wrong line found).

Spec check: limits/messages match (100 MB, 4 KB scan, 4096 frames, field caps 200/200/200/200/60/4/7/7/500, 192 genres, Track/Disc regex, Year 1000-2999). Save name, UTF-8 frames, COMM `eng`, unsync off, audio range copy, strip v1 all match.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-- |
| L3-1 | Med | [SEC:parse-id3v2] 656-662, [SEC:build-tag] 798 | v2.4 frames with per-frame unsync (0x02) or data length indicator (0x01) are parsed with a changed payload, but unmanaged frames are rewritten with the ORIGINAL flags and the CHANGED payload, so the copied frame is corrupt (flag says unsync/DLI, bytes are not). Breaks "copied verbatim". | keep the raw body as `raw` on each frame; copy `raw` with original flags | Fixed |
| L3-2 | Low | [SEC:parse-id3v2] 670 | v2.3 year lives in TYER, not TDRC; a v2.3 file's year is not shown and its TYER is copied beside a new TDRC (stale year). Spec names TDRC only. | none; spec is source of truth | Accepted |
| L3-3 | Low | [SEC:build-tag] 798 | v2.3 frame flag bits differ from v2.4; copying them as is can change meaning. Spec says copy original flags. | none | Accepted |
| L3-4 | Low | Design B / a11y | Rendering, contrast, 320/768/1280 px, theme toggle, keyboard, file:// copy not checked (no browser). | Step 5 QA | Accepted |
