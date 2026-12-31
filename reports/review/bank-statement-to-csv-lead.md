# bank-statement-to-csv — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-31)

Scope: read the spec, the build report, [SEC:] anchors (grep: 58 anchors, match the tag table), blocks constants, messages, parse-lines/round, parse-dates head, parse-money/token/user-amount, export-matrix/csv/tsv, export-block/download/copy; CSS tokens and head. Not run: browser, tests (static read only).

Checked and matching the spec:
- CSP is the P0 line (`connect-src 'none'`); title and meta description equal the spec text.
- No innerHTML, outerHTML, document.write, eval, new Function, fetch, storage, Worker in own code (grep). Only matches are in the two inlined PDF.js lines.
- Constants and messages match the spec text (MAX_BYTES, Y_TOLERANCE 3.5, COLUMN_TOLERANCE 85, 1e12, TAB 0.85, SPACE 0.1, all error strings).
- formatMoney: -0.004 and 0.005 give 0.00; -12.345 gives -12.35 (toFixed on 12.345 rounds up). parseMoneyToken cases 1, parseUserAmount cases 5 follow the code paths. rowsToMatrix headers and Debit/Credit and Type output match cases 9, 10. CSV has BOM, CRLF, RFC quoting (case 8). TSV swaps tabs and breaks for spaces.
- Sample numbers: in 2,500.00 + 1,850.00 + 12.50 = 4,362.50; out 45.00 + 86.25 + 1,200.00 + 94.10 + 4.75 = 1,430.10; net 2,932.40 (matches the last balance).
- Design B: tokens only in CSS (one literal #000 in print CSS, acceptable); no gradients, shadows, web fonts, @import (grep). Dark theme tokens present.
- Export/Copy blocked on any amount/date error and when no rows are included (exportBlockReason).

Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:export-csv-escape] 1057 | Description starting with `=`, `+`, `-`, `@` is written as typed; a spreadsheet may read it as a formula when the CSV is opened. | None. The spec fixes the CSV rule (RFC 4180 only, "no formulas evaluated" on the page). Prefixing would change the exported text. | Accepted |
| L3-2 | Low | build report line 29 | Not verified in a browser this step: wrong-password path (builder did not test it), 320/768/1280 layout, file:// saved copy. | Left to Step 5 QA. | Accepted |

No High or Medium findings. No edits to the page needed.
