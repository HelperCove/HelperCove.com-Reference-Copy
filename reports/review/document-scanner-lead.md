# document-scanner — Step 3 lead findings (Claude Sonnet, 2026-12-31, blind)

Scope read: spec, build report, page lines 312-935 (constants, MSG, geometry, perspective, filters, pages, pdf-export), 1246-1313 (camera). Controller blocks other than camera were not read line by line.

## Spec match (engine)
- Constants, W/H formula with 2,400 cap, 8x8 Gauss-Jordan with pivoting, bilinear, BT.601 luma (76/150/29), B&W >= 160, Auto Color 0.5/99.5 + 1.1, Fit <= 842 pt, A4 / Letter + 24 pt margin centred: all match the spec.
- Messages ("Adjust the corners", needPage, libLoadError, badPageSize) match. Title and meta description match the spec. CSP line 26 is P0.
- No innerHTML/outerHTML/eval/new Function, no storage, no fetch in the page.
- Tag table lists all 22 `[SEC:]` anchors; line numbers match.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:camera] startCamera ~1266 | If `play()` throws after getUserMedia succeeds, the catch sets `stream = null` without stopping the tracks; camera stays on with no UI to stop it. | Stop all tracks in the catch before clearing `stream`. | Fixed |
| L3-2 | Low | [SEC:pages] autoDetectQuad | Returns an axis-aligned box only (spec: best-effort); heuristic is documented. | None. | Accepted |

## Not verified here
Runtime contrast, 320/768/1280 layout, file:// saved copy, FAQs text (not in lines read).
