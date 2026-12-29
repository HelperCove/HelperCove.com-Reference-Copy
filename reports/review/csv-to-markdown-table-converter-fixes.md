# Fixes — csv-to-markdown-table-converter (Step 3 FIXER / DEPENDENT_REVIEW, Sonnet, 2026-12-27)

- S2-1 (Med): Fixed. Added MAX_CELLS = 250000 [LIMIT] and MSG.tooManyCells; convert() now measures rows x widest row after parse and returns ok:false before normalizeRows pads or either output is built. Known by reading the edited block; the 10,000-comma + 10,000-row case gives 20,001 x 10,001 cells, now rejected. Not run in a browser or Node (no test run this step); the 3,001 x 8 smoke case stays far under the cap.
- L3-1 (Low): Accepted. Markdown inline characters (`<`, `*`, `_`, backtick) are not escaped; same as the live tool, and the table-breaking characters are handled.
- L3-2 (Low): Accepted. Whitespace-only lines become a row; same as the live tool.
- Build report tag table: lines shifted by the edit (+2 to +14 after L285); anchors unchanged. Report not edited, per rules. [SEC:convert] gains a [LIMIT] on the cell cap; the tag table does not list it yet.
