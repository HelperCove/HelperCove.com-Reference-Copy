# Lead review — heic-to-jpg (batch-24, Step 3 REVIEWER / BLIND_AUDIT)

Reviewer: Claude Sonnet · 2026-12-27 · File: `src/heic-to-jpg.html` · Written before opening the security report.
Read: build report, constants/messages/helpers/decode/encode/zip (314-681), processItem/schedule/reprocess (972-1091), addFiles/download/remove/clear/ZIP (1131-1278), CSS token lines, Grep sweeps. Not run: browser, contrast tool.

## Checks
- Rubric 1-7 on the read blocks: JSDoc present on each function read; one MSG object; named constants; caps (60 / 40 MB / 25 MP) enforced before ImageData; first frame only; textContent only (Grep: 0 innerHTML/outerHTML); no gradient, shadow, web font, remote asset; only https links are the two footer anchors.
- Design B tokens: light and dark token lines present, no purple, `--ink` on `--bg` is 18:1 in both themes by value.
- Stale-run, remove and Clear All paths release blobs and revoke URLs; ZIP names unique case-insensitively; ZIP blob URL revoked after 60 s.
- No High or Medium finding.

## Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:events-quality] 1293 | Page has 30 `[SEC:]` anchors; the build report lists 29 and omits `events-quality` (a block-comment anchor inside events-controls). Tag table scope is otherwise correct. | Note only; builder report is not edited. Reported in fixes file. | Open |
L3-2 withdrawn: `createItem` sets `preError` for files over 40 MB (line 1110), so the JSDoc "pre-marked error" is true. No second finding.
