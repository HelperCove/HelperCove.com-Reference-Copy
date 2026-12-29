# word-to-pdf lead review (Step 3 REVIEWER, BLIND_AUDIT) - Claude Sonnet, 2026-12-26
Read: build report, src/word-to-pdf.html blocks L375-1600, L2020-2310, L2530-2680, [SEC:] grep (101 anchors, table covers all [SECURITY]/[LIMIT]/[PERF] tags). Written before the security report was opened. Static review only; nothing run.

## Rubric rows 1-7
- CSP / network / storage: no innerHTML, outerHTML, document.write, eval, new Function found by Grep. No @font-face, gradient or shadow in the page. PASS (static).
- Container check (L577): OLE magic -> "encrypted", non-PK -> "notdocx", <8 bytes -> "notdocx". PASS. Unzip (HCZip, L2590) has entry/stream/total caps; ZIP names are only Map keys and the one path use (rels) goes through normalizeZipPath. PASS.
- `basedOn`: the parser never reads it, so no loop is possible. N/A.
- Image sniff (L2034): magic bytes + header size before decode, 100 MP cap, memory budget, bitmap closed. PASS.
- Design B, contrast in dark theme, 320/768/1280 px: UNVERIFIED (not run here).

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:parse-table] L986-1023, [SEC:push-block] L847 | Table rows and cells are not counted against MAX_DOCX_BLOCKS (only paragraphs and tables are). A 16 MB part of empty `<w:tc/>` gives millions of cells; layout then makes one rect op per cell per row with no cap. | Count each row and cell in the same block counter. | Open |
| L3-2 | Med | [SEC:parse-docx-files-gen] L642-735 (rels, numbering, styles, counters, simplified) | Plain `{}` maps keyed by file strings. A numbering.xml with numId `__proto__` makes `counters["__proto__"]` return Object.prototype, so listMarker writes keys 0-8 into Object.prototype for the whole page. | Use `Object.create(null)` for these maps. | Open |
| L3-3 | Low | [SEC:walk] L1031 | JSDoc says depth is capped at 64; code caps at 8. | Fix the note. | Open |
| L3-4 | Low | [SEC:new-page] L1228 | JSDoc says the caller caps pages; newPage itself throws toomanypages. | Fix the note. | Open |
| L3-5 | Low | [SEC:layout-table] L1490 | A row taller than one page is drawn past the bottom margin (ensure runs once). Rare in real files. | Accept; no safe small change. | Open |

| L3-6 | Med | ledger F1/F2 vs source | Ledger says `basedOn` numbering and `gridSpan` spanning were fixed; source has neither (found while merging, not blind). | Not re-added; Accepted, flagged for QA. | Open |

Merged from security report: S2-1 = L3-2, S2-2 includes L3-1, S2-3 (sdt depth) and S2-4 added. See word-to-pdf-fixes.md for final status.

Not verified: Cancel mid-run, a file over 25 MB, Firefox/Safari, real phone.
