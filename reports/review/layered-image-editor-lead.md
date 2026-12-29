# Lead review — layered-image-editor (batch-23 Step 3 REVIEWER / BLIND_AUDIT)

Scope read: tag table, all 33 anchors (Grep), CSP/H1/details/web-only greps, blocks file-load 2375-2447, export 3406-3463, project-files 3465-3558, wiring start, messages/theme/web-only 3710-3778. Not read: engine bodies (inlined live code), CSS blocks, contrast not measured.

Static facts: CSP line is P0 (`connect-src 'none'`); no innerHTML/outerHTML/insertAdjacent/document.write/eval/new Function/storage/fetch/XHR hits; one H1; 2 footer `<details>`; `[data-web-only]` on nav and `.keep`; tag table anchors match Grep (33/33).

| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:project-files] 3528-3544 | `.hcimage` open has no limits: no file-size cap, `validateProject` only checks width/height > 0, so a crafted project (or ZIP bomb PNG) bypasses the 80 MB file cap and 60 MP cap that `loadFile` enforces; can exhaust memory/tab. | Reject file > 80 MB, width*height > 60 MP, > 100 layers, and unzip with a `filter` capping each entry's originalSize (256 MB total path guarded by 60 MP). | Open |
| L3-2 | Low | [SEC:project-files] 3547 | Layer `opacity`, `blendMode`, `text` copied from project.json without type checks (opacity could be a string). | Coerce opacity to a clamped number; blendMode must be in LE.BLEND_MODES else normal. | Open |
| L3-3 | Low | [SEC:messages] 3715 | MSG holds only theme text; live controller strings stay inline (builder DECISION, declared). | Accept: later cleanup, live messages must stay verbatim. | Open |

No High findings. Design B: shell order, hue class, no storage, theme and file:// helpers present in code; visual/contrast/scroll checks not run here (builder smoke covered 320/768/1280 and dark bg).
