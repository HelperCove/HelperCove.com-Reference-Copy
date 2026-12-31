# pdf-annotator — Step 3 fixes (Claude Sonnet, 2026-12-31)

All edits in src/pdf-annotator.html. No shared file needs a change. No browser test was run; checks are code traces.

- L3-1 / S2-4: addAnnotation shows `MSG_SCANNED_DRAW + tool + " was drawn."` for highlight/underline/strikeout when the page has no text layer. Fixed.
- L3-2: `MSG.textNoneShort` now says "highlights become drawn rectangles." Fixed.
- L3-3: "N of M pages have selectable text" not built (needs a text scan of every page; slow on big PDFs; per-page status stays). Accepted.
- S2-1: `pushUndo(page, snap)` takes an optional snapshot; onPointerUp pushes the pre-drag page state and skips the push when nothing changed. Fixed.
- S2-2: renderTextLayer sets sans-serif on each span and adds scaleX = item.width x viewport.scale / measured width (clamped 0.2..5). Fixed.
- S2-3: drawBoxText uses minFont 7 and maxFont max(7, boxH x 0.62), scaled by pixels per point. Fixed.

## Step 6 FIXER / DEPENDENT_REVIEW — round 1 — Claude Sonnet — 2026-12-31

- S2-2: renderTextLayer no longer clamps scaleX to 0.2..5; it uses advance / natural width for any finite ratio above 0 (src/pdf-annotator.html, around line 1795). Natural 100 with advance 10 now gives 10; advance 1000 gives 1000. Code trace only; no browser test run (Bash is disabled in this session, so no runtime checks). Fixed.
