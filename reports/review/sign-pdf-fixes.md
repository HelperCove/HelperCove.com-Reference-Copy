# sign-pdf — fixes (Step 3 FIXER / DEPENDENT_REVIEW) — Claude Sonnet — 2026-12-27
Edited only src/sign-pdf.html. No browser run; verified by re-reading the edited blocks (static).
- S2-2 Fixed: module-level `openGen` token (bumped in resetDocumentState); handleFile captures it after its reset and returns without committing when stale (after arrayBuffer, after getDocument with doc.destroy(), in the page loop and in both catch paths). Bytes are committed only with a current doc, so export always uses the bytes of the shown doc. Remove PDF also invalidates a pending open.
- S2-1 Fixed (partly): new LIMITS.pageMaxPt (14400) refuses non-finite, non-positive or over-200-in pages with the existing pagesFailed message; new LIMITS.renderMaxPixels (32 MP) lowers the render scale of any page canvas that would exceed it (queueRender). Not done, Accepted: page-count cap and releasing off-screen canvases, because the lazy, serialized render with the 250 MB input limit is the existing design and a cap would change behaviour; Step 5 may test a many-page file.
- L3-1 Accepted: build report tag table is about 7 lines stale (PDF open L1638-1641 vs L1631-1634, export L2509-2510 vs L2502-2503, upload L2744-2745 vs L2737-2738; all line numbers have since shifted again by this fix). Use [SEC:] anchors. Report not edited.
- L3-2 Accepted: pixel-limit refusal reuses the size message; safe, wording only.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1) — Claude Sonnet — 2026-12-27
Edited only src/sign-pdf.html. No browser run; static re-read only. Receipt reports/sign-pdf.json is OK per gate log (no change). No shared fix needed.
- Q5-1 Fixed: new `releaseCanvas(meta)` in [SEC:viewer] shrinks a page canvas to 1x1 and clears `rendered` when the IntersectionObserver reports the page left the render margin (`meta.near`); queueRender skips pages with `near === false` and releases a canvas that finished rendering after leaving the margin. Retained backing stores are now bounded by the pages near the viewport (each capped at 32 MP), not by page count. New LIMITS.pageMaxCount (1000) in [SEC:constants] refuses larger PDFs via the existing pagesFailed path in [SEC:file-load].
- S2-1 Fixed: same change as Q5-1 (one issue, two IDs); with per-page dimension refusal and 32 MP canvas cap already in place, page-count cap and offscreen release now close the aggregate-budget gap. Browser check of many-page/extreme-aspect PDFs still pending for Step 7.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2) — Claude Sonnet — 2026-12-27
Edited only src/sign-pdf.html ([SEC:viewer] queueRender). Static re-read only; no browser run. Receipt not changed (gate log: OK). No shared fix needed.
- Q5-1 Fixed: after `await getPage` queueRender now returns if `meta.near === false` (no allocation after the page left the margin); the catch block now calls `releaseCanvas(meta)` so rejected or cancelled renders reset the canvas to 1x1 and clear `rendered`.
- S2-1 Fixed: same change as Q5-1 (one issue, two IDs).

## Step 6 FIXER / DEPENDENT_REVIEW (round 3) — Claude Sonnet — 2026-12-28
Edited only src/sign-pdf.html (CSS L155). Static re-read only; no browser run, no build. No shared fix needed.
- Q6-1 Fixed: `.current-sig-box` background changed from `var(--bg)` to `#ffffff`, matching the light `.draw-pad`/`.type-preview` surfaces, so the dark ink RGB(17,24,39) shows on white in dark theme (about 17:1). The signature image data and exported ink in [SEC:sig-image] are unchanged. Browser recheck of dark/light preview still pending.
