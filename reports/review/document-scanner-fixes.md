# document-scanner — fixes (Step 3 FIXER, 2026-12-31)
Static edits only to src/document-scanner.html; not run in a browser (no runtime test in this step).
- L3-1 Fixed: startCamera catch stops the tracks of a failed stream (merged into the S2-1 change).
- L3-2 Accepted: auto-detect returns an axis-aligned box; the spec says best-effort.
- S2-1 Fixed: `cameraToken` + `cameraStarting` serialize starts; stopCamera bumps the token; a late or failed stream is stopped; pagehide/hidden tab also cancel a pending start. [SEC:camera], [SEC:state], [SEC:events].
- S2-2 Fixed: `projectGen` (bumped on reset) and a page-cap recheck after decode in addFiles. [SEC:page-model], [SEC:state], [SEC:page-actions].
- S2-3 Fixed: canvasToJpegBlob draws onto an opaque white canvas before toBlob (PDF and page JPG). [SEC:helpers-dom].
- S2-4 Fixed: crop handles take arrow keys (1 px, Shift 10 px), clamp to the image, reprocess and keep focus. [SEC:render-editor].
- Build report tag-table line numbers are now shifted by up to about 60 lines after line 960; no shared-file change needed.
