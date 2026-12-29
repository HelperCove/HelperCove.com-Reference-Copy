# pdf-image-extractor — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-28)

Read: brief, build report, page L1-1491 (vendor blobs L1492+ only grepped). Security report not opened before this file was written.

- Tag table check: Grep `[SEC:` finds 25 anchors, all listed in the build report at the same lines. Table is true. [LIMIT]/[SECURITY]/[DECISION] lines match.
- Rubric: CSP is exact P2 (L25). No innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR in page code (hits are vendor text only, L1516-1547). All file-derived text uses textContent. JSDoc present on every page function. One frozen MSG and LIMITS.
- Design B: shell order correct (skip, header, band, workspace, .keep with Download + Inspect, prose, footer with ledger link and 2 closed panels). Hue class `hue-text` on body, tokens only, no gradients/shadows/web fonts. Light/dark token pairs checked by value (all text pairs >= 4.5:1). `[data-web-only]` hidden on file:// (L1483). Not rendered by me; layout widths not measured.
- No High or Medium findings.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:decode-pixels] L377 | decodeKind2 JSDoc says "the caller checks the length first", but normalizeImageData does not check length for kind 2 (short data decodes as black) | Reword the EDGE line to match the code | Open |
| L3-2 | Low | [SEC:extract] L1344 | After the 500-image cap the page loop keeps opening every remaining page and its operator list for nothing | Break the page loop once `stopped` is true, after the final render | Open |
| L3-3 | Low | [SEC:file-load] L1150 | handleFile never rechecks `state.generation` after `await file.arrayBuffer()`; picking a second file or Reset during a slow read lets the older file continue into extract() | Capture the generation after resetAll and return if it changed | Open |

Handoff: fix L3-1..L3-3 (all trivial, in named blocks only).
