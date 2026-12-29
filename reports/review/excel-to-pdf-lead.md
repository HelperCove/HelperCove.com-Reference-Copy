# excel-to-pdf — Step 3 REVIEWER (BLIND_AUDIT) — Claude Sonnet, 2026-12-27
Scope: markup + CSS (lines 20-356), constants/MSG/winansi/file-check/delimiter/parse-csv/rows-normalize (409-785), file-load (1425-1572), export (2034-2166), events-file/keys/theme/web-only/init (2168-2425). Read before the security report. Static review only; nothing was run.
Tag table check: build report lists all 31 `[SEC:]` anchors (Grep matches the 31 lines, same numbers). Tag table is correct.

| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:parse-csv] 684, [SEC:delimiter] 659, [SEC:file-load] 1478 | The 25 MB cap is checked on bytes, but parsing is not capped. `parseDelimited` keeps every row and field (25M newlines or commas build millions of arrays), `sniffDelimiter` splits the whole text into lines, and `normalizeRows` slices all rows before the 5,000 x 30 cap. A hostile CSV can freeze or crash the tab. | Cap rows and fields inside the parser (keep 5,000 rows and 31 fields per row, count the extra rows for the warning); find the first line in `sniffDelimiter` without a full split. | Open |
| L3-2 | Med | [SEC:file-load] 1459 | `XLSX.read` runs on any file under 25 MB. A small zip can declare gigabytes of unpacked XML; the row/column caps apply only after the whole workbook is parsed. | Read the zip central directory first and refuse when the declared unpacked total or entry count is over a named cap. | Open |
| L3-3 | Med | [SEC:events-keys] 2331 | Escape calls `resetAll()` from anywhere, including while typing in the title, subtitle or row-range boxes or using a select. One stray key press drops the loaded file and all options, with no undo. | Ignore Escape when the focus is in an input, select or textarea. | Open |
| L3-4 | Low | [SEC:winansi] 551 | Many `UNICODE_MAP` keys are already WinAnsi (e.g. 0xa3, 0xa9, 0x2026, 0x2022, 0x2013) and are drawn directly, so those map entries never run. Harmless. | none | Open (accept) |
| L3-5 | Low | [SEC:file-load] 1476 | `file.text()` decodes UTF-8 only; a Windows-1252 CSV shows U+FFFD, which the PDF step turns into "?" and counts in the character warning. The user is told. | none | Open (accept) |
| L3-6 | Low | [SEC:events-file] 2209 | A file dropped outside `#dropZone` makes the browser open it and leave the page. | none (same as live tool) | Open (accept) |
| L3-7 | Low | [SEC:events-file] 2222 | The sheet picker stays enabled during an export; changing it resets data under the running export. The export keeps its own copy, so the PDF stays right. | none | Open (accept) |

Design B: shell order, hue-text body, tokens only, 1 H1, 2 closed footer details expected, no gradient/shadow/web font in CSS lines 28-152; computed contrast in the build report is >= 4.5:1 both themes (not re-run); web-only hide on file:// present. No Design B finding.
Notes: JSDoc present on every function I read; `[LIMIT]` comment at 411 says "5,000 data rows (plus header row)" but `normalizeRows` caps total rows at 5,000 including the header (Low wording, accept).
