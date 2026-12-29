# Top 10 (demand ranks 1-10) build summary - 2026-12-24

Base: old top-10 pilot from `v1-site\helpercove-v2-blueprint` (branch v2-top10), brought to the v2 standard in the Reference Copy. Every page is P0 (inlined plain JS, no WASM, no worker), design B "Signs", 4 zones, `[SEC:]` anchors, JSDoc, MSG object, Freebuff receipt with `PENDING_STAMP`. Owner choices: reuse pilot code; apply design B now; rank 6 no-AI now, AI twin later.

| Rank | Slug | Dist raw | Dist gzip | Report |
|---:|---|---:|---:|---|
| 1 | pdf-to-word | 129,617 | 37,819 | reports/review/pdf-to-word-build.md |
| 2 | word-to-pdf | 436,644 | 205,951 | reports/review/word-to-pdf-build.md |
| 3 | images-to-pdf | 121,399 | 33,929 | reports/review/images-to-pdf-build.md |
| 4 | compress-pdf | 185,111 | 50,823 | reports/review/compress-pdf-build.md |
| 5 | merge-pdf | 178,860 | 47,992 | reports/review/merge-pdf-build.md |
| 6 | remove-background | 97,104 | 28,133 | reports/review/remove-background-build.md |
| 7 | compress-image | 107,897 | 30,100 | reports/review/compress-image-build.md |
| 8 | resize-image | 81,791 | 23,310 | reports/review/resize-image-build.md (gopass-1; old look until signs-1) |
| 9 | pdf-editor | 246,490 | 66,834 | reports/review/pdf-editor-build.md |
| 10 | image-format-converter | 101,234 | 29,449 | reports/review/image-format-converter-build.md |

Shared files: `src/_shared/zip.js`, `pdf-core.js`, `pdf-make.js`, `pdf-render.js` copied from the pilot and annotated (comments only). `image-io.js` was already annotated in gopass-1.

## Checks run (parent)
- `python -I scripts/build_and_stamp.py`: OK for all 16 src pages.
- `python -I scripts/build_and_stamp.py --verify`: OK for all 16 dist pages.
- `DIST_REPO='../HelperCove.com-Download-Copy' npx playwright test scripts/verify_offline.spec.js`: 28 passed, 0 failed.
- Builders also ran their own temp Chromium smoke tests (main flow, theme, 320 px, zero outside requests); details in each build report.
- Browser check on the 9 restyled dist pages (Chromium, 320/768/1280 px, light and dark): no sideways page scroll, no off-screen elements, no contrast failures below WCAG AA, no console/page errors. Main flow of each tool run with real files from the pilot fixtures (PDF -> DOCX, DOCX -> PDF, images -> PDF, compress PDF, merge 2 PDFs, remove background, compress image + ZIP, edit + export PDF, convert images + ZIP): all 9 produce a valid download and make zero requests beyond the page.
  - Fixed after this check: at 320 px the guide tables on images-to-pdf, compress-pdf and compress-image were clipped (forced `min-width` 480/560 px). The min-width was removed. The compress-pdf per-image result table now stacks into labelled cards below 520 px, so it fits 320 px after a run too.
  - Not checked there: data tables in other tools' result states, landscape phone, zoom 200 %, screen readers. `resize-image` (old look, signs-1 pending) still has the old 480 px table rule.

## For the team to review
- Rank 6 remove-background: plain-JS cutout only (owner decision). The AI twin (P1, real local model) is a follow-up and needs a model pick.
- Live-site "related tools" links were removed or pointed at v2 pages in pdf-to-word, word-to-pdf, images-to-pdf and compress-pdf (`[DECISION]` in each file).
- Some nested anonymous closures inside functions have no own JSDoc (shared pdf files, word-to-pdf, compress-pdf, pdf-editor). Named functions all have headers.
- Not re-run here: split/reorder/stamp flows, Firefox/Safari, dark-mode contrast measurement, peak memory.
- Not done: `src/index.html` (signs-1), restyle of gopass-1 pages and templates (signs-1), batch TODO ticks for ranks 1-10, any AI twin.
- Nothing committed. `manifests/tools.json` in both repos was updated by the build script.
