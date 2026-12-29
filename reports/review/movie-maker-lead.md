# Lead review — movie-maker (batch-11, Step 3 REVIEWER / BLIND_AUDIT)
Read: build report; blocks numbers, settings-pure, export-copy, export-download, file-add (lines 371-485, 1174-1233, 1475-1564); [SEC:] grep (33 anchors, all unique, all in the tag area).
Not read (low effort, static only): rendering, CSS, theme, transport, keyboard blocks. Design B, contrast and 320/768/1280 checks rest on the builder's 77/77 run (not re-run here).

Checks
- Numbers: toFiniteNumber uses a plain decimal regex then Number(), finite check; exponent/hex/negative rejected. PASS.
- Clamps: clampNumber/round6 guard non-finite. normalizers fall back to named defaults. PASS.
- File intake: type/ext check, 8 MB check, 40 MP check on load, 20-slide cap re-checked after the async read. PASS.
- Copy: Clipboard API then hidden textarea, removed after. Download: Blob URL, fixed name PLAN_FILE_NAME, revoked after 1 s. PASS.
- No innerHTML/eval/storage/network seen in the read blocks. PASS.
- Tag table lists tags, not every [SEC:] anchor; all 33 anchors exist in the file. No mismatch found.

Findings
none High/Med.
S2-1 (merged, Med) | build tag table lists tags only, not the 33 [SEC:] anchors. Anchor lines are now in this review's grep; build report not edited (not mine). Accepted: DOM, Intl, ARIA and keyboard blocks stay UNVERIFIED for Step 5 QA.
L3-1 | Low | [SEC:export-copy] 1196-1198 | fallback textarea sets position via ta.style (CSSOM, allowed under P0 CSP; no inline style attribute in markup) | none | Accepted
