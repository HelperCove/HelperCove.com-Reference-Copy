# pdf-metadata-cleaner — fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
Verified by code read only (no run; Step 4/5 gate and QA run the tests).
- L3-1 / S2-1: Fixed. `inflateBytes` now reads chunks and cancels past new `LIMITS.inflateBytes` (256 MB), returning ok:false (shown as MSG.errInvalid; a distinct too-complex message is not added). Per-stream cap only; no cumulative cap (Accepted: each stream is decoded on demand and not kept).
- L3-2 / S2-2: Fixed. Hybrid `/XRefStm` call in `readXrefSection` skips self, repeated offsets, and stops after `LIMITS.xrefSections` hybrid sections (visited set on `doc.hybridSeen`).
- L3-3 / S2-3: Fixed. New `LIMITS.maxObjNum` (10,000,000); `collectReachable` skips larger numbers and `buildCleanedPdf` rejects a larger root number as invalid, so the output xref loop is bounded.
- L3-4: Accepted. Build report is not editable in this step; tag table is a map only. Shared-file changes: none.
