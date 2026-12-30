# markdown-to-pdf-converter — fixes (Step 3 FIXER, Claude Sonnet, 2026-12-30)

No shell was available, so no code was run: each fix is checked by reading the changed code against the spec. Step 5 QA must run the Node and browser checks. Line numbers in the build tag table have moved by about +30 after line 300 (the build report is not edited).

- L3-1 / S2-1 (High, [SEC:widths], [SEC:measure]): added `WIDTH_EXTRA_HELVETICA` and `WIDTH_EXTRA_BOLD` (AFM widths for the 12 WinAnsi extras, bullet 350) and `glyphWidth` now uses them for codes above 126, so no width is undefined or NaN. Checked by reading: every code that `winAnsiCode` can return has a width. Fixed.
- L3-2 / S2-2 (High, [SEC:parse-inline]): link scan in `scanInline` replaced the per-`[` slice and regex with cached `indexOf("]")` and a cached stop search, so total work is linear; same accepted link syntax (`[text](url)` with a non-empty url, no spaces, not after `!`). Checked by reading. Fixed.
- S2-3 (Med, [SEC:parse-blocks], [SEC:render-preview]): ordered marker uses `Number` and `Number.isSafeInteger`; an unsafe number keeps its digits as written, `num` is null, and the preview skips `li.value`. Fixed.
- L3-3 / S2-4 (Med, [SEC:convert]): `convertMarkdown` checks the raw length against `MAX_CHARS` first, then normalizes, then checks empty. Fixed.
- S2-5 (Med, [SEC:parse-blocks] `detectUnsupported`): a deeper-indented list item after a list item, a `[id]: url` line and a `[text][id]` pattern now set the unsupported note. The text itself still shows (a nested item appears as its own list item), so the note is what tells the user it is not supported. Fixed. Side effect: `a[1][2]` in prose also shows the note (accepted).
- S2-6 (Med, [SEC:events-files], [SEC:constants], [SEC:messages]): `handleFile` accepts only `.md`, `.markdown`, `.txt` (new `MSG.badType`) and refuses a file over `MAX_FILE_BYTES` = 4 × `MAX_CHARS` with `MSG.tooLong` before reading (UTF-8 has at most 4 bytes per character, so a larger file always exceeds 200,000 characters; no new number invented). Files between 200,001 characters and 800,000 bytes are read, then rejected by the normal limit. Fixed.
- L3-4 (Low, `detectUnsupported` image/HTML regexes): quadratic only on one pathological line of `![` or `<a` with no closer, bounded by 200,000 characters. Accepted.
- L3-5 (Low, code lines overflow the right margin): spec has no wrapping rule for code. Accepted.
- L3-6 (Low, 320 px two-column `.fields`): not checked in a browser here; QA Step 5 checks 320/768/1280. Accepted (UNVERIFIED).

## Step 6 FIXER / DEPENDENT_REVIEW (round 1) — Claude Sonnet — 2026-12-30

- S2-5 (Med, [SEC:parse-blocks] `parseMarkdown` ul and ol loops): a list line indented deeper than the first item of its list now stays literal: its trimmed text with the marker (for example `- inner`) is added to the previous item after a line break, instead of becoming a sibling item. `detectUnsupported` is unchanged, so the note still shows. Checked by reading only (no shell; Step 7 round 2 must run Node). Fixed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2) — Claude Sonnet — 2026-12-30

- S2-5 (Med, [SEC:parse-blocks] `parseMarkdown` ul and ol loops): both loops now check, before the own-type marker match, whether the line is a list line of either type (`-`, `*`, `1.`) indented deeper than the first item; if so it is kept literally, with its indentation (only trailing spaces removed), on its own line inside the previous item. So `1. a` then `   - b` and `- a` then `  1. b` stay in one list with `- b` / `1. b` visible. `detectUnsupported` is unchanged, so the note still shows. Checked by reading only (no shell; Step 7 round 3 must run Node). Fixed.
