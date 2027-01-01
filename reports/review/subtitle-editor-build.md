# Subtitle Editor (`subtitle-editor`) — Freebuff Step 1 build report (batch-35)

- File: `src/subtitle-editor.html` — 1,742 lines, 81,720 bytes raw, 22,486 bytes gzip.
- Zones: Zone 1 receipt Y, Zone 2 CSS + markup Y, Zone 3 pure logic Y, Zone 4 DOM controller Y (4 START / 4 END markers).
- Functions: 64 with JSDoc headers (plus small inline event callbacks). `[SEC:]` anchors: 49, all unique.
- CSP: exact P0 meta line (`connect-src 'none'`). No network, no storage, no worker/wasm, no library.
- Page: Design B "Signs", body `tool hue-text`, band category link `index.html#text` ("File and Text"), light/dark themes, skip link, theme button, 3 FAQ `<details>` in prose, 2 closed `<details>` in footer, keep block with Download + Inspect links.

## Risk tag table (line numbers in `src/subtitle-editor.html`)

| Line | Tag | Note |
| :--- | :--- | :--- |
| 288 | [LIMIT] | `MAX_MS` = 3599999999 (999:59:59,999) |
| 290 | [LIMIT] | `MIN_DISPLAY_MS` = 700 ms |
| 291 | [LIMIT] | `FILE_MAX_BYTES` = 5 * 1024 * 1024 |
| 292 | [LIMIT] | `HISTORY_LIMIT` = 60 undo steps |
| 294 | [LIMIT] | `NEW_CUE_MIN_MS` = 1000 ms |
| 393 | [ASSUME] | H:MM:SS minutes/seconds accept 1-2 digits, value <= 59 |
| 460 | [SECURITY] | parses untrusted subtitle text; no DOM, no network |
| 461 | [PERF] | one pass over text, capped at 5 MB |
| 462 | [ASSUME] | only the first block is treated as the WEBVTT header |
| 608 | [DECISION] | SRT export drops settings; VTT keeps them |
| 631 | [DECISION] | SRT round-trip ignores settings; VTT compares them |
| 670 | [DECISION] | inserted cue 2000 ms, shrinks to 1000 ms near MAX_MS |
| 746 | [DECISION] | empty cue text skipped when merging, no blank line |
| 873 | [DECISION] | case-insensitive replace keeps first-letter case |
| 1125 | [SECURITY] | cue text/times use `.value`/`textContent` only |
| 1242 | [PERF] | one card per cue; 5 MB import cap bounds the list |
| 1282 | [DECISION] | loading new text clears undo/redo history |
| 1306 | [SECURITY] | local file read as UTF-8 text only |
| 1335 | [DECISION] | paste cap counts UTF-8 bytes, same as file.size |
| 1440 | [SECURITY] | export saved through a local Blob URL |

No `[TODO-REVIEW]` left open. `[ASSUME]` items: timecode digit widths; VTT header only as first block. `[DECISION]` items: case-preserving case-insensitive replace (needed for spec test 10); "bad start or end time" message text (spec silent, `Line N: start or end time is not valid.`); 5 MB = 5 * 1024 * 1024; import clears history; format switch is not an undo step.

## Built vs spec

- Parser: BOM/CRLF normalization, format detect (`WEBVTT` after spaces), block split with line numbers, VTT NOTE/STYLE/REGION warnings, WEBVTT header skip, 0/1 identifier line before timing, settings kept for VTT and dropped for SRT, malformed blocks skipped with errors, cues `{id, startMs, endMs, text, settings}`.
- Timecodes: `parseTimecode` (H:MM:SS[,.]mmm, MM:SS[,.]mmm, plain seconds; 1-3 digit fraction padded right), `formatTimecode` (SRT comma / VTT dot, clamped to MAX_MS).
- Analysis: `cueStats` (chars without tags/line breaks, cps, flags empty/bad-time/short/fast/overlap), `analyzeCues` totals; `validateCues`; `formatSubtitles`; `cuesEqual`.
- Edit helpers: `addCue`, `splitCue` (word-aware nearest space), `mergeNext`, `deleteCue`, `shiftCues` (end-overflow moves start back), `fixOverlaps` (Trim drops <= 0 ms cues, Push moves later cue), `sortCues` (stable), `replaceText` (literal, optional Match case).
- DOM: import textarea + Load into editor, Load sample, Open file (5 MB cap, FileReader), drag-drop; totals line; toolbar (Undo/Redo 60 steps, Sort, Clear, overlap mode Trim/Push + Fix overlaps, shift seconds all/from selected, Find/Replace/Match case); cue cards with time inputs, textarea, badges, Select/Add before/Add after/Split/Merge next/Delete; export bar SRT/WebVTT toggle, file name, Export with validate + re-parse compare + download; status and import report.

## Self-check

- Node (temp script outside the repo) ran 53 checks on the extracted Zone 3 code: all 11 spec test cases plus round trips, clamp at MAX_MS, lower clamp, case-sensitive replace, literal `$&`, add with no base, merge join, sort, analyze, trim-drop. Result: 53 PASS / 0 FAIL.
- `node --check` on the extracted script: OK. Grep: no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket; CSP P0 line present.
- Not run: browser/DOM run (no Chromium/Playwright run for this page) and real file-picker download. DOM behavior, themes, a11y and 320 px layout are UNVERIFIED and left for security/QA.
