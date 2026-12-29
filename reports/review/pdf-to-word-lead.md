# pdf-to-word lead review (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)
Written before opening pdf-to-word-security.md. Read: brief, build report, ledger, `[SEC:]` blocks limits, messages, work-budget, inflate, pdf-lexer, cmap/parse-cmap, extract-page, content-ops/show-text, lines (tail), tables, xref (stream scan). Tag table lines match the code; all 58 anchors found by Grep.
Not run: browser, Design B visual checks (contrast, 320/768/1280, theme, file://). Those rows stay UNVERIFIED.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | High | [SEC:pdf-lexer] L1339, [SEC:content-ops] L2407 | Number regex `^[+-]?(\d+\.?\d*\|\.\d+)$` backtracks quadratically on a long digit run ending in a non-digit; tokens may be 8 MB, so one token can freeze the tab and bypass MAX_OPS and Cancel | Unambiguous regex `\d+(?:\.\d*)?`; skip the regex when token length > 128 | Open |
| L3-2 | High | [SEC:cmap] L1449-1454, [SEC:parse-cmap] L1500-1534, [SEC:show-text] L2375 | CMap destination strings are uncapped (65,536 mappings x long dest), and `text += ch` in showText is uncharged: a small PDF expands to huge strings (OOM) | Cap dest to 32 UTF-16 units; charge output chars to the budget and cap text per string | Open |
| L3-3 | High | [SEC:tables] L2743-2747 | New columns re-place every earlier row on each row (cubic CPU, quadratic cells); no column or row cap | Cap columns (64) and rows/cells per table; stop the table past the cap | Open |
| L3-4 | Med | [SEC:content-ops] L2464, [SEC:pdf-lexer] L1166-1167 | Repeated `Do` of one big Form XObject re-decodes without a page-content cap; `%` comment loop charges nothing until the outer guard | Charge decoded size per Do against MAX_PAGE_CONTENT; tick per 4 KB inside the comment loop | Open |
| L3-5 | Med | [SEC:xref] L1772 | `indexOf("endstream")` over up to 100 MB per object without charging the budget; repeated in fallback scan = O(N x size) | Charge budget by scanned bytes / 4096 | Open |
| L3-6 | Low | [SEC:lines] L2595-2599, [SEC:content-ops] L2411, L2414 | `Math.min/max.apply` can throw RangeError on >100k items; `gstack` uncapped; ops trim only at operators | Loop for min/max; cap gstack at 256; trim ops on push | Open |

Notes are true: JSDoc present on audited functions, tags match. Open item R2 (form values warned, not read) goes to Step 5. No innerHTML/eval seen in the blocks read.
