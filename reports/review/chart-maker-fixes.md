# chart-maker — Step 3 fixes (Claude Sonnet, 2027-01-01, batch-38)

Only `src/chart-maker.html` edited. Node runs on Zone 3 (temp script outside the repo, deleted after).

- L3-1 (Med, [SEC:render-svg]): scatter and horizontal-bar gridlines now drawn only when `cfg.grid` (horizontal also skips the zero line, like the vertical chart). Node with grid=false: scatter 11 -> 0 gridlines, horizontal bar 5 -> 0, bar 0 -> 0; scatter with grid=true still 11. Fixed.
- S2-1 (Low, [SEC:render-svg-insert] + [SEC:escape]): `esc()` drops XML-illegal control chars; `insertSvg` now rejects a non-`svg` root or any `parsererror` element. Node: `esc("a\u0001b\u000bc")` -> `abc`; `& < > " '` and tab/newline unchanged. Browser parse not run here. Fixed.
- L3-2 (Low): Accepted. Spec gives no Y-label spot for horizontal bars; the X label sits under the value axis and the category axis has no room (left margin 104).
- L3-3 (Low): Accepted. Escape outside fields resets to the sample; Reset is non-destructive to exports and is the page convention, not a spec item.
- Build report tag table: all 22 [SEC:] anchors present and the lines matched before the edit; no tag-table error. Line numbers after L903 shift by 0 (edits kept line counts).
- Shared files: none needed.
