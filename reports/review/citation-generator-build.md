# Build report — Citation Generator (`citation-generator`), batch-32, Step 1

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-31.
- File: `src/citation-generator.html` — 2,535 lines; 118,626 B raw / 29,252 B gzip.
- Zones: Zone 1 receipt Y · Zone 2 CSS+Markup Y · Zone 3 pure logic Y · Zone 4 controller Y.
- Functions: 111 named functions; 22 `[SEC:]` anchors; CSP exact P0 (`connect-src 'none'`); `hue-text`; Design B "Signs"; no third-party library.
- Spec: `C:\WEBSITES\_team\specs\build\citation-generator.md`.

## Tag table (line numbers)

| Tag | Lines |
| --- | --- |
| `[SECURITY]` | 1704 (exported HTML escapes user text), 2054 (DOM render uses textContent/createTextNode), 2183 (clipboard HTML uses escaped segments), 2210 (Blob download, local only) |
| `[LIMIT]` | 321 (500 chars per field, 4,000 edit override, 200 saved, 50 contributor rows) |
| `[DECISION]` | 334 (all user-facing messages in one `MSG` object) |
| `[ASSUME]` | 1848 (no browser storage: saved list and edits are in memory for the page view only) |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor ranges (for review read scope)

constants 320-364 · normalize 365-450 · dates 451-573 · names 574-830 · titles 831-975 · edition-and-links 976-1098 · contributor-extras 1099-1171 · format-apa 1172-1231 · format-mla 1232-1284 · format-harvard 1285-1339 · format-chicago-nb 1340-1391 · format-chicago-ad 1392-1442 · format-dispatch 1443-1465 · validate 1466-1518 · in-text 1519-1554 · chicago-notes 1555-1623 · build 1624-1702 · export 1703-1784 · theme 1785-1833 · web-only 1834-1846 · app-controller 1847-2491 · events-boot 2492-2535.

## Built vs the spec

- Styles: exact five (APA 7, MLA 9, Harvard (Cite Them Right), Chicago notes-bibliography, Chicago author-date). Types: exact six (Website, Book, Journal article, Newspaper / magazine article, YouTube / video, Report).
- Pure module: `normalizeFields`, `formatReference` (italic-aware segments), `inTextCitation`, `chicagoNotes`, `validateFields`, `buildCitation`, `sortCitations`, `exportTxt`, `exportHtml`, `exportFilename`.
- Form: style, type, `Keep title capitalization as typed`; contributors (Author/Editor/Translator; Person first/middle/last/suffix or Organization name; add/remove rows); title, container, edition, volume, issue, pages, publisher, place, year, month, day, URL, DOI, `No date`, accessed year/month/day. `maxlength=500` per field; edit override `maxlength=4000`.
- Outputs: live preview with italic `<i>` nodes and hanging indent; the 8 spec warnings (title, missing year, 4-digit year, month 1-12, day 1-31, URL for website/video, container for journal/newspaper, publisher for book/report); in-text box (`[note]` for notes-bibliography); Chicago notes box (full first note, shortened later note) shown only for notes-bibliography; Copy reference (rich HTML when supported, plain fallback), Copy in-text, Copy footnote / short note, Copy all (saved list); Edit final with `Use edited version` / `Reset from fields` (override kept with the saved item); saved list add / re-edit / delete / clear, sort As entered or Alphabetical (diacritics folded), max 200; Export TXT and Export bibliography HTML with names `helpercove-citations-<YYYYMMDD>-<HHMM>.txt|.html`; state notes about checking the style guide and school AI-citation policy.
- SEO title, meta description and the 3 FAQs: verbatim from the spec.
- No lookup, no fetch, no AI, no storage (no browser storage of any kind), textContent only, italics as DOM nodes.

## Self-check

- Node test of the extracted Zone 3 on the 12 spec test cases: 12/12 PASS (APA 1-5, 10, 11; MLA 6, 7, 10; Chicago NB 8; Harvard 9; warnings 12), plus in-text for all 5 styles, notes, alpha sort, TXT/HTML export with escaping, filename.
- Headless Chromium from `file://` (viewport 320x640): 0 network requests, 0 console/page errors, no sideways scroll at 320 px; case 1 APA/MLA/Chicago-NB previews correct; italic node on MLA title; theme toggle works; add/edit/sort/copy/export flow ran clean.
- `node --check` on the full inline script: OK. `test_T42_accessibility.py`: 0 failing. `test_T53_escape_guard.py`: 0 failing.
- Not run: full gate, Big 5 contrast/browser matrix, dist stamp verification (UNVERIFIED at Step 1).

## Decisions (also marked in the file where relevant)

- `[DECISION]` Editor/translator rows are added to the author slot with role labels (APA `(Ed.)`/`(Eds.)`/`(Trans.)`; MLA `ed.`/`eds.`/`trans.`; Harvard and Chicago `ed. First Last` in normal order). The spec lists the roles but gives no worked example.
- `[DECISION]` Chicago bibliography: 1-10 authors listed with `, and` before the last; 11 or more keep the first 7 and add `et al.` (CMOS 17).
- `[DECISION]` Chicago notes list up to 3 authors in normal order; 4 or more become first author `et al.` (CMOS 14.23). Shortened note = author family name(s) + first up to 4 title words + `...` (CMOS 14.24).
- `[DECISION]` MLA in-text adds the first page number when Pages is filled (MLA 9). Chicago notes-bibliography in-text shows `[note]` as the spec says.
- `[DECISION]` Numeric edition input (`2`) becomes an ordinal (`2nd ed.` / `2nd edn.`); input already ending in ed/edn/edition is not doubled.
- `[DECISION]` APA shows `Retrieved <date>, from <URL>` only when an accessed date and a URL are both given (test case 5); MLA shows `Accessed <date>` for website/video when given; Harvard and Chicago show accessed dates when valid.
- `[DECISION]` URLs are printed as typed (no `https://` added); DOIs always print as `https://doi.org/<doi>` even if the user typed a doi.org prefix. A DOI wins over a URL when both are given.
- `[DECISION]` Month, day and year are text inputs with numeric hints so invalid values (for example year `20`) reach the spec warnings instead of being blocked by the browser.
- `[IMPROVE]` None needed for the spec; the editor/translator role rules could get worked examples in a later spec revision.
