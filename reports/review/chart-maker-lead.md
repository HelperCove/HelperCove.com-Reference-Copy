# chart-maker — Step 3 lead review (Claude Sonnet, 2027-01-01, batch-38)

Blind pass: written before opening chart-maker-security.md. Read: spec, build report, Zone 3 + Zone 4 (lines 338-1451), head meta, FAQ summaries. Node run on Zone 3 (temp script outside repo).

## Checked and matching the spec
- P0 CSP, no network/storage/eval/innerHTML; SEO title + description exact; 3 FAQs present; default sample, Reset defaults.
- Node: parseNumber (7 cases), formatValue (plain/thousands/currency/percent, -1,234.5, -$1,234.50, $0.25, $1,000,000.00), niceTicks (0-150, 0-1), scatter skip `Line 4: Y "n/a" is not a number`: all as spec.
- Tag table: all 22 [SEC:] anchors listed and lines match the code.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-- |
| L3-1 | Med | [SEC:render-svg] L903-905 (scatter), L930-932 (horizontal bar) | "Gridlines" checkbox is ignored on scatter and horizontal bar: gridlines always drawn. Node, grid=false: scatter 11 gridlines, horizontal bar 5, vertical bar 0. | Draw the light grid lines only when cfg.grid; axis labels stay. | Fixed |
| L3-2 | Low | [SEC:render-svg] L849-853 | Y axis label is not drawn on horizontal bar (only X label, at the value axis). The Y label text is lost for that type. | Accept: spec gives no placement for horizontal; X label sits under the value axis, category axis has no room (left margin 104). | Accepted |
| L3-3 | Low | [SEC:events] L1411-1417 | Escape outside a field triggers Reset (wipes pasted data, no confirm). Not named in the spec. | Accept: Reset restores the sample and the keyboard shortcut is the page convention; text fields are exempt. | Accepted |

Security finding S2-1 is handled in the merge step (fixes file).
