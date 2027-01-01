# Lead review — label-maker (batch-38, Step 3 REVIEWER / BLIND_AUDIT)

- Reviewer: Claude Sonnet 5.5, 2027-01-01. Written before opening the security report.
- Read: brief, spec, build report, page lines 150-270 (markup), 311-1214 (engine, SVG, PDF). Zone 4 controller (1218-2046) checked by grep only (no forbidden tokens); not read line by line.
- Tag table: lists all 29 `[SEC:]` anchors found by Grep (311 ... 2028). True.
- Forbidden tokens (innerHTML, outerHTML, document.write, eval, new Function, localStorage, sessionStorage, fetch, XMLHttpRequest): none.
- CSP meta is P0 (`connect-src 'none'`). Title and meta description match the spec exactly. FAQs: 3 present, text matches the spec.
- Node run of the extracted engine (temp script in %TEMP%, deleted): tests 1-11 all match the spec.
  - Test 1 grid 3 x 2, neededW 178.4, neededH 226.2, fit true. Test 2 message matches word for word.
  - Test 3 A4 round: 3 x 5, pad 8.128. Test 4 startAt 4: 2 pages, label indexes at cells 5-6 then 3-4. Test 5: 3 pages.
  - Tests 6-8 CSV: delimiter, `Smith, John`, `Line 3: found 1 column, expected 2.`, `Unclosed quote starting on line 2.`.
  - Test 9: 3 x 60 chars at 96 pt gives 3 warnings, 3 lines kept. Test 10 `Café €5`/0 and `??`/2. Test 11 both messages correct.
  - Extra: CRLF and blank CSV rows skipped; multiline quoted cell keeps line numbers; bad numbers in normalizeSettings fall back or clamp (font 1000 gives 96, startAt 99 gives 5).
- Limits and named constants match the spec (rows/cols 1-30, margins 0-80, gaps 0-50, offset ±10, font 6-96, 200 labels, 120 chars, 1.5 MB logo, 0.55 floor, 1.08 bold).

## Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | markup 153 | Category band links "Writing and text" (writing-tools.html) while the spec hub is file-and-text. I cannot check which hub page exists (other pages are out of scope). | none in this step; lead to confirm the hub at Step 9 | Open (Accepted) |
| L3-2 | Low | [SEC:pdf-export] 1163 | Round labels: PDF text is not clipped to the circle; preview and print are. Already a `[DECISION]`; text sits inside the 16% inset box. | none | Open (Accepted) |

No High or Medium findings. No source edit needed from my own review.
