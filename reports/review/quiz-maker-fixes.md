# Fixes — quiz-maker (batch-38, Step 3 FIXER)

Node check (vm, vendored pdf-lib + Zone 3, 30 questions added to the General Knowledge sample, A4):
- L3-1 Fixed: print CSS `@page{margin:12mm}` + Courier 10pt. Node printed text: longest line 65 chars, max 46 lines/page. 86 chars x 6 pt = 516 pt fits Letter (612-68 = 544 pt); 82 x 6 = 492 pt fits A4.
- L3-2 Fixed: 1 version → 6 student pages, no `Version` line on continuation pages (heading `General Knowledge Quiz (continued)`); 2 versions → every continuation page has `Version A/B`.
- L3-3 Fixed: student PDF 5 pages → 4 `(continued)` headings; key PDF 2 pages → 0. File names helpercove-quiz-20270101.pdf / -answer-key.pdf.
- L3-4 Accepted: 59-char SEO title is the builder's recorded decision (70-char quality limit).
- L3-5 Accepted: controller checks `file.size` in bytes first.
- Security report: CLEAN, no IDs. It cites the CSP at line 24; it is line 25 (no effect).
- Left behind: temp script C:/Users/kinde/AppData/Local/Temp/qm-test.js (outside the repo; deleting it needed approval).
