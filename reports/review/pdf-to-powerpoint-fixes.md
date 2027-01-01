# PDF to PowerPoint — fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet 5.5, 2027-01-01)

Node test ran the page's own Zone 3 text (extracted, run through `new Function`); temp script kept outside the repo.

- S2-1 (Med) `[SEC:notes]` cleanNotes: replaced the backtracking `[ ]*\n[ ]*` regex with a linear per-line space strip. Node: 10000/20000/40000 interior spaces ran in 0/0/0 ms (was 87/337/1355 ms); `"  a \t b \n  c  \r\n\n\n\n d \u00a0 e  "` -> `"a   b\nc\n\nd   e"`; `"x  \n   \n  y"` -> `"x\n\ny"`. Fixed.
- S2-2 / L3-2 (Med) `[SEC:parse-range]` + `[SEC:limit]`: ranges are kept as intervals and merged; at most 101 pages are listed, `count` holds the true unique total; selectedPages passes `count`. Node: `1-5,8`/10 -> [1,2,3,4,5,8]; `8,1-3,3`/10 -> [1,2,3,8]; the six error texts (`5-3`, `0`, `11`, `1,,3`, empty, `abc`) unchanged; `1-1000000` on 1000000 -> 101 listed, count 1000000, 0 ms; `1-50,30-80,1-1000000,5` -> 101 listed, count 1000000; 45 pages -> warn; 101 pages -> "This tool is capped at 100 pages per deck. Select fewer pages.". Fixed.
- S2-3 / L3-1 (Med) `[SEC:file-load]`: handleFile now ends a running conversion (cancel flag, render task cancel, `converting` false, Cancel disabled) before loading a replacement file. Checked by reading: convert()'s finally is skipped on gen change, so handleFile is the only place that can clear the flag; Convert is re-enabled by updateLimit after the new file loads. Not run in a browser (no drop test in this step). Fixed.
- S2-4 / L3-3 (Low) tag table nine lines late: builder report is not edited; true lines are in the ledger entry (constants 436, messages 468, web-only 1682 before this step's edits; add about +14 after them). Accepted.

Shared-file needs: none.
