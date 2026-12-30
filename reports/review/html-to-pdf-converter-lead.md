# html-to-pdf-converter — Step 3 lead review (BLIND_AUDIT, Claude Sonnet, 2026-12-30)

Read: brief, spec, build report, page lines 225-425 (constants, messages, entities, tokenizer, tree) and 1115-1315 (convert, preview, controller start). 19 `[SEC:]` anchors found by Grep match the build report anchor list. Layout, writer, wrapping and theme blocks were not re-read (build self-check covers them; Step 5 QA runs them).

## Checked and true
- CSP line 25 is P0 (`connect-src 'none'`); title and description match the spec SEO text exactly.
- No innerHTML, outerHTML, document.write, eval, new Function, storage, fetch or XHR (Grep).
- Limits (200,000 code points, 800,000 bytes, 400 pages, nesting 200) are named constants with `[LIMIT]`; messages live in one `MSG` object.
- Entities: the seven spec names plus decimal/hex; invalid numbers give U+FFFD. Tree builder ignores stray close tags and closes open tags at EOF.
- Preview uses createElement/textContent only. JSDoc present on all functions read.

## Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:tokenizer] 348 | `lower = src.toLowerCase()` can change string length (for example "İ" becomes two UTF-16 units). Indexes found in `lower` (script/style/title/head/svg skip) are then used on `src`, so text before a dropped element can shift the skip point and leak or lose content. | Lower-case ASCII letters only (`src.replace(/[A-Z]/g, ...)`), which keeps every index aligned. | Fixed |
| L3-2 | Low | [SEC:tree] 414 | A close tag that arrives while `ignored > 0` always cancels one ignored open, even when it closes a kept element. Only reachable with nesting over 200. | Accept: edge case beyond 200 levels, text is kept either way. | Accepted |

Merged after writing the above: security S2-1 to S2-4 (all Med) are confirmed and fixed; see html-to-pdf-converter-fixes.md.
