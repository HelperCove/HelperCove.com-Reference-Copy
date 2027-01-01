# screenshot-annotator — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Written before opening the security report. Read: brief, spec, build report, page blocks constants, messages, redaction/rendering, file-load, text-editor commit, undo-redo, export, shell markup lines 225-275, CSP/title/meta grep. Not run: browser, 320/768/1280 px layout, theme contrast (static only, UNVERIFIED).

Checks that held
- Tag table: all 25 `[SEC:]` anchors in the page (Grep) match the table lines. Zone 1-4 layout per report.
- CSP equals P0 (`connect-src 'none'`); title and meta description match the spec word for word; 3 FAQs present; `hue-img`, `.keep` and `[data-web-only]` wiring present.
- Limits and defaults match the spec: 40 MP, 40 MB (40*1024*1024), 40 undo, thickness 2-30 (4), opacity 30-50 (40), block 8-40 (14), radius 0-40 (0), font 10-120 (24), quality 70-100 (90).
- `mosaicRegion` matches test cases 1-3 (origin-aligned blocks, partial edge block, block clamp to >= 1 and to the region). `applyRedaction` reads and writes the composite; `renderComposite` applies redactions at z position.
- Export: natural size, JPG white fill, PNG without fill for copy, name from `formatExportName`, blob type check in `encodeCanvas`. Undo and redo both cap at 40.

Findings
| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:text-editor] 1637 | `ed.value.replace(/\s+$/, "")` backtracks quadratically on long whitespace runs inside the text (one long text with many space runs freezes the tab) | replace with a linear trailing-whitespace trim | Open |
| L3-2 | Med | [SEC:file-load] 1466-1469, 1481 | the `[SECURITY]` note and the JSDoc WHY say pixel count is checked before decoding; the code checks `naturalWidth * naturalHeight` only after `img.onload` (after decode). The notes are untrue | make the notes state the real order (type, bytes, then pixels after decode); no behaviour change | Open |
| L3-3 | Low | [SEC:export] 1927-1932, 1952-1955 | `canvas.getContext("2d")` returns null or throws for a very large image (up to 40 MP) on phones, outside the `try`, so the user gets no message | move canvas creation and render inside the `try`, so `exportFailed` or `copyFailed` shows | Open |

Not findings: tag table is correct; no shared-file change needed.
