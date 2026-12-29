# regex-tester fixes (Step 3 FIXER, Claude Sonnet, 2026-12-26)
- S2-2 | Fixed | Replace preview now built by `buildReplacePreview()`/`expandReplacement()` in [SEC:compute] with a running budget `MAX_OUTPUT_CHARS` 200,000; over budget throws `OUTPUT_LIMIT` and shows `MSG.overOutput`; `renderReplace()` shows the error and disables Copy preview. Checked by reading only; no shell was available, so not run.
- S2-1 | Accepted | P0 forbids workers and nothing on the main thread can interrupt one RegExp exec. Caps and the [ASSUME]/[DECISION] notes stay; same behaviour as the live tool.
- L3-1, L3-2, L3-3 | Accepted | Low, by design (see regex-tester-lead.md).
- Build report tag table: lines after 440 shifted by about 80 lines because of the new functions; the table was not edited (builder's report).
