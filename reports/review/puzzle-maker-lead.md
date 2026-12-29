# puzzle-maker — Step 3 lead review (BLIND_AUDIT)

Read: build report, [SEC:constants], messages, rng, parse-words, parse-grid, download (lines 336-515, 744-775, 1035-1058). Not read: render/events/CSS blocks, so Design B visuals are UNVERIFIED by me.

- Anchors: Grep found 24 [SEC:] anchors; build report says 24. Match. The tag table lists lines 479, 745, 1036 and they match the code.
- Inputs: parseInt with Number.isInteger and range check at 755-756 and 1535-1536. Word box capped at 20,000 chars before split, lines capped at 40 letters, regex is linear. No eval/new Function seen.
- Download: fixed name from puzzleFilename, Blob URL revoked after 500 ms, no user text in the name.
- Messages: all in one MSG object; limits are named constants.

Findings
| ID | Sev | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L3-1 | Low | [SEC:parse-grid] 762 | `.trim()` runs before the length check, so a row with leading spaces is shifted left. Spaces are documented as blocks, so a leading-space block is lost. | Accept: matches live behavior, rows are edited as plain text. | Open |
| L3-2 | Low | [SEC:parse-words] 505 | Error text shows only first 24 chars of the line; fine, bounded. No change. | None | Open |

No High or Medium findings from the blocks read.
