# Lead review — pdf-to-jpg (batch-25, Step 3 REVIEWER / BLIND_AUDIT)

- Model: Claude Sonnet 5.5, 2026-12-28. Written before opening pdf-to-jpg-security.md.
- Read: Zone 1-2 (lines 1-245), Zone 3 (296-747), Zone 4 (749-1683). Vendor script blocks (247-295) not read (library, not page code).
- Tag table check: 28 `[SEC:` anchors in the page equal the 28 in the build report; all [SECURITY]/[LIMIT]/[PERF]/[ASSUME]/[DECISION] line numbers match the code. Table is correct.
- CSP is P2 exactly (connect-src 'none', worker-src blob:, media-src blob:). No fetch/XHR/storage/innerHTML/eval/document.write in page code (vendor strings noted by builder only).

## Rubric rows 1-7
- Zones, [SEC:] anchors, MSG object, LIMITS constants: PASS (read).
- JSDoc: one nested function lacks it (L3-1).
- Logic: file checks, signature check, token guards for stale reads/renders, password retry/cancel, Stop keeps finished pages, ZIP only when every page is ready, name sanitize: no defect found.
- Design B (read from CSS/markup, not run): shell order band, workspace, .keep, prose, footer with ledger link and 2 closed panels; hue class on body; tokens only; no gradient/shadow/web font; dark and light token pairs have high contrast; 320 px grid is minmax(0,1fr) with wrapped actions; theme button, [data-web-only] hide on file:// present. No High or Medium finding.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:cards-ui] canvasToBlob, inner `finish` (line 1009) | Named inner function has no JSDoc; notes say every function has one | Add a JSDoc block | Open |
| L3-2 | Low | CSS `.thumb` (line 118) | `background:#ffffff` is a literal, not a token | Accept: page previews are always white paper, same as the canvas fill; a token would turn dark in dark mode and mislead | Open |
| L3-3 | Low | Zone 1 receipt (lines 13-16) | Lead/Fix rounds still "pending" | Accept: receipt is stamped by the sign-off step; not a named Step 3 block | Open |
| L3-4 | Low | [SEC:events-file] (line 1481) | Picking the same PDF twice in a row does not fire `change` (input value kept after success) | Accept: Reset clears it; option changes already re-render | Open |
