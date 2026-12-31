# fix-T05c: re-review and sign the BUILT-NOT-SIGNED tools

Date 2026-12-30. Branch fix/T05c-sign-off. Nothing committed or pushed. No status flipped by hand; statuses come from `build_and_stamp.py` and `generate_status_report.py`. No tool `src/*.html` edited.

## 1. List and reasons (before)
`manifests/tools.json`: 138 tools, 100 PASSING, 38 BUILT-NOT-SIGNED. `validate_receipt.py --release reports/<slug>.json` fails for all 38 with the same message: `sha256_dist does not match the current build (stale receipt)`; regex-tester also fails with `csp_profile 'P0' differs from build profile 'P2'`. No other release problem on any of them (no open High finding, no missing evidence file).

Reasons (a tool can have more than one):
- **T23 only (22 tools):** receipt hash matched the T05 build, source unchanged since; the T23 build change moved the hash. resize-image, images-to-pdf, pdf-to-word, remove-background, movie-maker, xml-formatter-validator, csv-to-markdown-table-converter, excel-to-pdf, resume-builder, mp4-to-mp3, powerpoint-to-pdf, sign-pdf, pdf-image-extractor, pdf-to-excel, pdf-to-jpg, protect-pdf, trim-video, video-compressor, video-converter, audio-converter, audio-cutter, markdown-to-pdf-converter.
- **Source changed T11-T14 and never re-signed (7):** yaml-json-toml-converter (T11), bmi-calculator (T12), regex-tester (T13, P2), compress-pdf (T14/T14b), image-to-text (T14/T15), merge-pdf, pdf-editor (shared `pdf-render.js`).
- **Source changed after T05 (9):** split-pdf (pdf-render.js, T14b); compress-image, image-format-converter, word-to-pdf (zip.js, T16); heic-to-jpg (T18); mortgage-calculator, 1099-quarterly-tax-calculator, audio-to-text, budget-planner (T19).
(Of these 38, 31 also moved because of T23: see section 2.)

## 2. T23 proof (build change is safe)
The Download Copy `git show HEAD:dist/<slug>.html` page is not usable as the baseline: it is the last published page from before T06-T19, so it differs from the new page by every later fix and cannot isolate T23. Instead the proof builds the **same current source** with the **pre-T23 build script** and with the current script and compares the two:
- `git worktree add --detach <tmp> 3d44578` (last commit before T23), current `src/` and `manifests/models.json` copied in, `python -I scripts/build_and_stamp.py --dist-repo <tmp-dist>` (old script, temp dist; the worktree was removed afterwards).
- Compared each of the 138 built pages with the current `../HelperCove.com-Download-Copy/dist/<slug>.html`, with the `SHA-256 (dist):` field masked.
- Result: **107 pages byte-identical** (no hash change); **31 differ**, matching the 31 listed in fix-T23.md. Of the 31: markup outside `<pre>/<textarea>/<script>/<style>` is **identical in all 31** (no tag, text or attribute difference, no markup whitespace difference). The difference is only inside protected blocks:
  - 28 tools: whitespace only inside `<script>` blocks (indent, blank lines, `/*! licence */` comment layout in vendored mediabunny/lamejs, and line breaks kept inside vendored lamejs debug strings and text/plain worker blobs). No token, identifier, string content or rendered text differs. T23 test evidence: `scripts/test_build_transforms.py` (8 cases) and fix-T23.md.
  - 3 tools: **visible text** inside `<pre>`/`<textarea>`. These are NOT signed (section 5).
- 7 of the 38 unsigned tools (1099, audio-to-text, bmi, budget-planner, heic-to-jpg, mortgage, yaml) are byte-identical old-script vs new-script: T23 did not touch them; they were unsigned only because of their own source changes.

Also checked: receipt hash == T05 build hash for 31 tools whose source did not change after T05 (so the receipt was valid until T23) and not equal for the 7 never-re-signed tools (bmi, compress-pdf, image-to-text, merge-pdf, pdf-editor, regex-tester, yaml).

## 3. Source-change coverage (T11-T19)
- T11 yaml (fix-T11.md): focused engine checks, gate, playwright 336 passed. T12 bmi (fix-T12.md): 7-test focused suite incl. BMI boundaries and child output. T13 regex (fix-T13.md): worker timeout, `^$` cases, built file opened offline, P2 derived by build.
- T14/T14b compress-pdf and T15 image-to-text: fix-T14.md, fix-T14b.md (10 focused tests), fix-T15.md (18/18 checks). **T14 and T14b are FOR OWNER REVIEW for behavior** (raster-PDF warning/refusal rule); that does not block the receipt because the evidence is complete.
- merge-pdf, pdf-editor, split-pdf: fix-T14.md only states they consume the shared renderer and that previews are unchanged; no test covered them. Added `scripts/verify_T05c_pdf_consumers.spec.js` (3 tests, built pages in Chromium, offline file://): split-pdf renders 3 page thumbnails, pdf-editor renders page 1 on its canvas, merge-pdf merges a 1-page and a 2-page PDF into a valid PDF that reopens with 3 rendered pages; no page errors. Passed.
- T16 zip.js users compress-image, image-format-converter, word-to-pdf: fix-T16.md (consumer search finds exactly these three; ZIP and DOCX regression run). T19 mortgage/1099/audio-to-text/budget-planner: fix-T19.md, `scripts/test_T15_T19.cjs` 18/18. T18 heic-to-jpg: fix-T18.md (**FOR OWNER REVIEW** for the new limits; receipt not blocked).

## 4. Proof table
Signed tools: previous and new hash, T23 class, why it was unsigned, evidence.

| tool | T23 difference (old vs new build, same source) | reason unsigned | evidence | prev hash | new hash |
|---|---|---|---|---|---|
| resize-image | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | e2c4ad54ee83 | da9f83099f54 |
| audio-to-text | none: old-script and new-script builds of the same source are byte-identical | T19 source change | fix-T19.md | d19974de0d7c | 19f0f5f5d31a |
| image-to-text | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T14 + T15 source change (never re-signed); pdf-render.js | fix-T14.md, fix-T15.md | b7ebf3cbb963 | d42434c882d7 |
| compress-image | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | shared zip.js change (T16) | fix-T16.md | 1ecf93a442ca | b0b1c7c16d3e |
| compress-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T14 + T14b source change (never re-signed); pdf-render.js | fix-T14.md, fix-T14b.md (FOR OWNER REVIEW) | 8e8ae6395021 | 25deb3b145b8 |
| image-format-converter | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | shared zip.js change (T16) | fix-T16.md | 1e9ebc9cd1d2 | a0a7c227d4a4 |
| images-to-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | c8de649d76c7 | 57d96ef50a37 |
| merge-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | shared pdf-render.js change (T14/T14b); never re-signed | fix-T14.md (consumer note) + scripts/verify_T05c_pdf_consumers.spec.js | 8733f07c0b46 | 64c2d00c7ce4 |
| pdf-editor | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | shared pdf-render.js change (T14/T14b); never re-signed | fix-T14.md (consumer note) + scripts/verify_T05c_pdf_consumers.spec.js | 32d13aa64732 | 3a28643b673d |
| pdf-to-word | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 1ccfbdc626cc | fed55fd1630c |
| remove-background | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 5c1c9165ac1a | 0728cc00649f |
| word-to-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | shared zip.js change (T16) | fix-T16.md | ae197c841840 | 1afbfac452d3 |
| mortgage-calculator | none: old-script and new-script builds of the same source are byte-identical | T19 source change | fix-T19.md | 5793394e717e | 954c68b408d6 |
| bmi-calculator | none: old-script and new-script builds of the same source are byte-identical | T12 source change (never re-signed) | fix-T12.md | 4a3e1ab6275b | 47ad0304fae4 |
| 1099-quarterly-tax-calculator | none: old-script and new-script builds of the same source are byte-identical | T15-T19 source change | fix-T19.md | e0c49a1b9ae0 | 69430c3ff494 |
| regex-tester | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T13 source change + CSP P0->P2 (never re-signed) | fix-T13.md (and fix-T12.md gate) | 95a89c2117a4 | e05cc02dad63 |
| movie-maker | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 4c5b22635d22 | d5f7f6db49a6 |
| budget-planner | none: old-script and new-script builds of the same source are byte-identical | T19 source change | fix-T19.md | ba1d5f0981f3 | 4bf92101d556 |
| excel-to-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | d09124332c7e | 25afdb6f5ecb |
| resume-builder | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 337471b96c53 | 6f5ba8a03d6e |
| heic-to-jpg | none: old-script and new-script builds of the same source are byte-identical | T18 source change | fix-T18.md (FOR OWNER REVIEW) | 73198298a06d | b03001efc195 |
| mp4-to-mp3 | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 9974c7556dbc | d107aceb5f68 |
| powerpoint-to-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 19f9485141c3 | 3bbbf8a3c27a |
| sign-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | e02872bdb6bf | 09700c187240 |
| split-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | shared pdf-render.js change (T14/T14b) | fix-T14.md (consumer note) + scripts/verify_T05c_pdf_consumers.spec.js | 58af5fa4cb00 | 3b4390820a4d |
| pdf-image-extractor | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | d587d0da51c5 | b70897dd5250 |
| pdf-to-excel | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 4d9299c634a7 | 2ad50696fc92 |
| pdf-to-jpg | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | fb1cbbb1943e | 1c0cae6057bb |
| protect-pdf | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | cf2d5ea47075 | 67fb6f1175e8 |
| trim-video | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 94e108a6b1b6 | 0817b10f296e |
| video-compressor | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | f4dd61e5ed05 | a2271dbd937c |
| video-converter | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | 195116b2c195 | fb2139cdaaf1 |
| audio-converter | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | b65a7567d2b7 | 262855ccbc54 |
| audio-cutter | whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change | T23 build change only (receipt hash matched the T05 build; source unchanged) | fix-T23.md, fix-T06.md | ec2ea56c3f36 | 366167c9783f |
| yaml-json-toml-converter | none: old-script and new-script builds of the same source are byte-identical | T11 source change (never re-signed) | fix-T11.md | 62b82b2b7300 | c52a6a005842 |

## 5. NOT signed
Real visible content difference from the T23 build change (text inside `<pre>`/`<textarea>` that the old build had flattened and the new build keeps as the source has it). Per the task rule these go to code review, not to a receipt:

- **xml-formatter-validator**: visible text in <pre class="code"> sample output changes (indentation now kept; old build flattened it). Receipt hash 18e70f569825, current build ab3e988c177c.
- **csv-to-markdown-table-converter**: visible text in <pre> sample output changes (indentation now kept; old build flattened it). Receipt hash 718a09ceb61c, current build 5927ca6cb8b8.
- **markdown-to-pdf-converter**: <textarea> default text gains a blank line (old build dropped it). Receipt hash 5eeeb2337e18, current build 1713aea724db.

The new output matches the source; the old one was the bug fixed by T23. The reviewer only needs to confirm that the sample text shown to users is the intended one, then sign these three the same way.

## 6. Actions
- 35 receipts: `sha256_dist` updated, one `resignoffs` row each (reports/review/fix-T05c.md as the report; also cites fix-T23.md, fix-T06.md and the task report); regex-tester also `csp_profile` P0 -> P2. One line appended to each of the 35 `audit/<slug>/AUDIT.md` (append only).
- New: `scripts/verify_T05c_pdf_consumers.spec.js` (3 tests), `reports/review/fix-T05c-gate.txt`, this report.
- Rebuilt with the scripts only; `manifests/tools.json` and `src/status.html` were written by `build_and_stamp.py` / `generate_status_report.py`. Download Copy dist and manifest written by the build; Reference and Download manifests are byte-identical.
- T14b (compress-pdf) and T18 (heic-to-jpg) remain FOR OWNER REVIEW for behavior; the receipts are signed because their evidence is complete.

## 7. Final counts and gate
- Before: 100 PASSING, 38 BUILT-NOT-SIGNED. After: **135 PASSING, 3 BUILT-NOT-SIGNED** (138 tools).
- Remaining unsigned (visible `<pre>`/`<textarea>` text differs from the old build; needs code review): xml-formatter-validator, csv-to-markdown-table-converter, markdown-to-pdf-converter.
- Gate (output in reports/review/fix-T05c-gate.txt), all exit 0: test_build_deploy_gate, test_receipt_gate, generate_status_report, build_and_stamp, `--verify` (154 pages OK), check_manifest_sync (138 tools agree), playwright verify_offline + verify_content (337 passed), test_verify_strict, test_build_transforms, test_page_injection, test_clean_builds, plus verify_T05c_pdf_consumers (3 passed).

## 8. Owner review of the 3 unsigned tools (2026-12-30)
The owner looked at the built pages `xml-formatter-validator`, `csv-to-markdown-table-converter` and `markdown-to-pdf-converter` and accepted the visible sample text (the T23 build keeps the source indentation and the blank line; the old build flattened them). Signed the same way as the 35 tools above:
- Receipts: `sha256_dist` updated to the current build hash (xml `ab3e988c177c`, csv `5927ca6cb8b8`, markdown `1713aea724db`); one `resignoffs` row each, citing this report; one line appended to each `audit/<slug>/AUDIT.md`.
- After the rebuild: 138 PASSING, 0 BUILT-NOT-SIGNED.
