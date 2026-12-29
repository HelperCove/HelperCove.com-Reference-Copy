# Top 10 lead review - 2026-12-24

Reviewer: Claude Sonnet 5.6. Verdict: **pdf-to-word FAIL** (R1). The rest have no High finding from what was run.

## Findings (format: doc 04 s4)

| ID | Sev | Where | Problem | Fix | State |
|---|---|---|---|---|---|
| R1 | High | pdf-to-word.html 2805-2860 (two-column branch of page analysis) | On a page detected as two-column, any line with 3+ cells, and any 2-cell line that fails the wideLeft/wideRight test, is added to no list and disappears from preview, .docx and .txt. No warning. Reproduced: a resume-style page lost its whole Skill/Level/Years table; a two-column page lost a 4-row price table. | Every input line must land in exactly one bucket. Route the leftovers through analyzeLines in vertical order. Add a test: all source words appear in the output. | Open |
| R2 | Med | pdf-to-word extract-page | Filled form field values are not extracted (label "Name:" kept, value gone). No warning. | Read widget values, or warn that form fields are skipped. | Open |
| R3 | Med | word-to-pdf.html style-kind / parse-paragraph (698, 852) | Numbering set by a style ("List Number", "List Bullet") is ignored: no numbers or bullets in preview or PDF, and no notice. Numbering is only read from the paragraph's own numPr. | Inherit numPr from the style chain (basedOn). | Open |
| R4 | Med | merge-pdf (merge, split, stamp), pdf-editor export | Bookmarks are dropped and the AcroForm is not rebuilt (widgets still show, but `get_fields()` is empty). No warning. compress-pdf keeps both. | Carry over /AcroForm and /Outlines, at least for stamp and editor; otherwise say so before download. | Open |
| R5 | Low | pdf-editor export | The internal "go to page" link was dropped; merge-pdf keeps it. | Remap link destinations. | Open |
| R6 | Low | compress-image add-files (1368) | GIF mixed in with good files: final status reads "Converted 1 image", with no lasting mention of the skipped file. | Keep the skipped count in the final status. | Open |
| R7 | Low | word-to-pdf parse-table | Horizontally merged cell is not spanned (text sits in the first column). Disclosed by the "Simplified" notice. | Honour gridSpan. | Open |

## Test gap
`scripts/verify_offline.spec.js` covers load, CSP, requests and empty input only for these 9 tools. Nothing checks output content, so R1-R4 pass 28/28.

## What was checked
- `build_and_stamp.py --verify`: OK (16 pages). Playwright offline: 28 passed.
- All 9 tools run in Chromium with generated files; outputs opened with PyMuPDF, pypdf, Pillow.
- Held up: compress-pdf (pages visually matching, form, links, bookmarks kept), merge page rendering, editor text placement on rotated and cropped pages, images-to-pdf EXIF orientation and alpha, converter outputs open in all 6 formats, encrypted PDFs rejected with a clear message (pdf-to-word, compress-pdf, pdf-editor).

## Not checked
Line-by-line reading of all source (read: zip, PDF writer/copier, merge flow, pdf-to-word layout, parts of editor and word-to-pdf), security review, size/memory limits, cancel paths, Firefox/Safari, mobile, accessibility, annotation accuracy.
