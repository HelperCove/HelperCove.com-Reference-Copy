# Lead review — board-foot-calculator (batch-21, Step 3 REVIEWER / BLIND_AUDIT)

Scope read: constants, parse-*, compute, row-value, compute-totals, copy-text head, tag lines. Not read in full: CSS, markup, Zone 4 handlers (page is plain, not full-read). Design B visuals not rendered here (UNVERIFIED).

Checked OK: CSP is P0 (connect-src 'none'); no innerHTML/outerHTML/document.write/eval/new Function; no storage or network calls; parseNumber is regex-only with length cap before regex; finite checks in parseNumber and finishValidRow; formula t x w x l / 12; measured thickness never changes totals; fixed copy title; limits in named constants.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:parse-fields] line 564 | `[SECURITY]` comment says user text becomes numbers (evaluateRow) but sits above parsePositive; indent is off | Accept: wording is true for the parse block; only placement differs | Open |
| L3-2 | Low | [SEC:row-value] line 728 | `[SECURITY]` says "output is plain text only" (buildCopyText tag) but sits above finishValidRow | Accept: buildCopyText has its own anchor; tag text true in spirit | Open |
| L3-3 | Low | build report tag table | Table line 479 is a parse tag in the table text but code at 479 is above fill(); lines 1002, 1065, 1198, 1255 sit above the wrong functions (dom-refs el(), status line, row card, list render) | Accept: build report is not editable here; noted for Step 9 | Open |
| L3-4 | Low | [SEC:format] | Spec asks for Intl.NumberFormat check; WARN limits use toLocaleString("en-US") only. Not verified further | Accept | Open |

No High or Medium findings.
