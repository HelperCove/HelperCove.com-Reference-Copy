# Lead review — Citation Generator (`citation-generator`), batch-32, Step 3 (REVIEWER / BLIND_AUDIT)

- Reviewer: Claude Sonnet, 2026-12-31. Written before opening the security report.
- Scope read: head/CSP/SEO (1-60), constants (316-365), normalize/dates/edition/links (366-545, 959-1060), validate/in-text start (1466-1525), format-apa/mla/harvard/chicago-nb/chicago-ad/dispatch (1172-1465), build/export (1624-1782), theme/web-only (1785-1846), clipboard/download (2150-2260); Grep of the whole file for forbidden APIs and tags.
- Not run: Bash and PowerShell were disabled in this session, so no Node run of the 12 test cases and no browser run. Test cases were traced by reading the code only. Runtime items are UNVERIFIED.

## Checks
- Tag table: 22 `[SEC:]` anchors in the file, all 22 in the build report table, line ranges match. `[SECURITY]` 1704, 2054, 2183, 2210; `[LIMIT]` 321; `[DECISION]` 334; `[ASSUME]` 1848 all at the stated lines.
- CSP equals P0 exactly (`connect-src 'none'`). No innerHTML, outerHTML, document.write, eval, new Function, storage, fetch, XHR or CDN in the file. Only external links: Inspect Annotated Source and View Audit Ledger (GitHub, `data-web-only` parent for Inspect).
- SEO title, meta description and the 3 FAQs are verbatim from the spec. Style/guide and AI-policy note present (line 217). Memory-only note present (line 276).
- Spec cases traced by code: 1, 2, 3, 4, 5 (APA), 6, 7 (MLA), 8 (Chicago NB), 9 (Harvard) match the expected strings. 10 and 11 depend on `apaAuthors`/`mlaAuthors` (not read). 12 gives the title, year and URL warnings (validate 1474-1488).
- Limits and messages: 500/4000/200/50 in constants; MSG object holds the wording. Filename pattern matches the spec.
- Theme: memory only, follows system until toggled. Saved copy: `[data-web-only]` hidden on `file:`.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | [SEC:constants] 326 | Spec "Inputs" lists four styles (no Chicago author-date) but the Purpose line lists five; builder shipped five. | None; five styles follow the Purpose line and the brief. | Open |
| L3-2 | Low | [SEC:export] 1755 | Exported bibliography HTML has no CSP meta. All user text is escaped and the file has no script. | None needed. | Open |
| L3-3 | Low | [SEC:format-apa] 1180-1230 | Case 4 repeats the organization as publisher (spec expects this); a title that ends in `?` may print `?.` if `tidySegments` does not fold it. Runtime UNVERIFIED. | Check at Step 5 QA with a `?` title. | Open |
| L3-4 | Low | build report | Report says 111 named functions; Grep finds 108 function declarations/expressions. Counting method differs; no code impact. | None. | Open |

No High or Medium findings. No page edit proposed.
