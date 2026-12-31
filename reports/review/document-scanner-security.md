# Document Scanner — Step 2 SECURITY / BLIND_AUDIT
Static audit: 22/22 anchors match; P0 CSP at line 26; no network/storage or executable DOM sinks found. Runtime/browser checks not run.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:camera]+1253-1285; [SEC:events]+1832-1848 | Camera remains clickable while permission/play is pending; concurrent starts overwrite streams. A play rejection drops the stream without stopping tracks; a request resolving after tab hide/reset can activate the camera. | Serialize starts, invalidate pending requests on stop/leave/reset, stop stale and failed streams, and clear srcObject on failure. | Open |
| S2-2 | Med | [SEC:page-model]+1216-1237; [SEC:events]+1758-1760 | Upload jobs overlap: each checks the 20-page cap before await, then inserts without rechecking. Concurrent uploads/capture can exceed the cap; pending uploads can repopulate a reset project. | Serialize imports or reserve slots; recheck cap and project generation after decode before insertion. | Open |
| S2-3 | Med | [SEC:helpers-dom]+1055-1077; [SEC:export]+1646-1690,1737 | RGBA pixels are encoded directly to JPEG with no white fill. Transparent PNG/WebP areas become dark instead of the spec-required white background, harming document readability. | Composite onto an opaque white canvas before both PDF and JPG JPEG encoding. | Open |
| S2-4 | Med | [SEC:render-editor]+1438-1485; [SEC:events]+1808-1813 | Crop handles are focusable buttons with pointer listeners only; keyboard users cannot adjust corners. The only custom key handler handles Escape. | Add bounded arrow-key corner movement with reprocessing, position feedback and retained focus. | Open |
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31
Static source/diff recheck only; no browser/runtime rerun. Source unchanged.
- S2-1 Fixed: [SEC:camera]+1267-1313, [SEC:events]+1879-1895: start guard, token invalidation, stale/failed track stop, pending leave cancellation.
- S2-2 Fixed: [SEC:page-model]+1227-1257, [SEC:page-actions]+1675-1678: generation and cap rechecked after decode; reset increments generation.
- S2-3 Fixed: [SEC:helpers-dom]+1075-1089: white fill precedes compositing and shared JPEG encoding.
- S2-4 Fixed: [SEC:render-editor]+1514-1529: arrow/Shift movement clamps coordinates, reprocesses and restores focus.
CLEAN
