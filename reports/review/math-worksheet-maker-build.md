# math-worksheet-maker — build report (batch-40, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/math-worksheet-maker.html` — 1 file, 2,356 lines, 639,610 B raw / 242,159 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); SHA line in the page says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-23), Zone 2 CSS (L29-191) + markup (L194-387), Zone 3 logic (L391-1903), Zone 4 controller (L1906-2352).
- **Functions:** 86 named `function` declarations, each with a JSDoc header, plus inline arrow callbacks.
- **`[SEC:]` anchors:** 39, all unique, each block under 60 lines. Risk tags: 2 `[LIMIT]`, 7 `[DECISION]`, 4 `[SECURITY]`, 0 `[TODO-REVIEW]`.
- **CSP:** P0 exact (L31): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network.
- **Vendored block:** `pdf-lib` 1.17.1 (MIT) inlined before the app script, `sourceMappingURL` line removed; licence texts in `<script type="text/plain" id="license-notices">`. Own code GNU AGPL-3.0.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 631 (seeded PRNG only), 804 (code base64url helpers), 1521 (crypto seed only), 1700 (PDF bytes from validated problems only) |
| `[LIMIT]` | 405 (`LIMITS`: count 5-60, columns 1-4, title 60, code 4096), 442 (16 topics) |
| `[DECISION]` | 425 (all UI text in `MSG`), 468 (workspace heights), 1158 (improper fractions stay improper, seeded draw), 1339 (money item list), 1435 (topic-to-generator map), 1650 (WinAnsi text map), 1907 (memory-only state) |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

limits 404 · messages 424 · topics 441 · numbers 478 · rng 630 · table-config 697 · code 803 · generators-base 873 · gen-add-sub 928 · gen-mul-div 1012 · gen-fractions 1096 · gen-decimals 1166 · gen-percent 1231 · gen-order 1255 · gen-round-time 1295 · gen-money 1338 · gen-word 1392 · generators-map 1434 · choices 1446 · generate 1504 · new-seed 1520 · layout 1584 · pdf-text 1649 · pdf-build 1699 · pdf-worksheet 1783 · pdf-answer-pages 1868 · state 1906 · dom-helpers 1910 · messages-ui 1949 · download 1964 · conditional 1984 · form 1998 · preview 2053 · render 2114 · commit 2135 · events 2245 · theme 2275 · web-only 2324 · init 2337

## What was built vs the spec

- All 16 topics with exact integer math: facts, multi-digit, tables (parsed from text), long multiplication, division facts, long division with remainders modes, fractions (simplify/compare/add/subtract with Euclid GCD), decimals (integer coefficients + scale), percentages (whole answers), order of operations (6 templates), rounding, elapsed time, money in cents, word problems. Deterministic mulberry32(seed); new seed from `crypto.getRandomValues` only.
- `normalizeConfig`, `encodeConfig`, `decodeConfig` with the `hc1.` base64url format (default code matches spec test 2), `attachChoices` (domain distractors, deterministic shuffle), `validateProblems` before render/PDF/print, `paginateWorksheet` + `pageSize`, `fileStamp`/`pdfFilename`.
- Preview sheets (worksheet then answer key, two-column key), Print (print CSS hides UI, one sheet per page), PDF via inlined pdf-lib: wrapped prompts measured per row, continuation headings, workspace boxes, two-column answer key, disclaimer and `Page X of Y` on every page.
- Controller: topic select from `TOPICS`, conditional tables/remainders/fraction fields, live regenerate on change, Generate new worksheet, Copy code (clipboard with fallback message), Load code (inline error on bad code, keeps the current valid sheet), Download PDF (blocked with inline error on failed validation), Print (same block), standard footer and theme. No browser storage, no URL change, no ads.

## Self-check

- `node --check` on the extracted app script: PASS. Static scan of own app: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/network/`Math.random` calls; No `alert`/`confirm`/`prompt`.
- Node test of Zone 3 (temp script outside repo): 30 checks pass — spec cases 1-8 and 10-15 exact (defaults, code, clamps, addition 6+0 and 5+5, rounding 66/11, percentages 25% of 40/100, money $14.10, elapsed 13:00-13:35 and 17:55-18:15, decimals 9.8-5.3 and 7.2-4.3, long division 20÷7 and 42÷9 with no `R` in whole mode, order 2×4-5 and (2+4)×4÷4), subtraction negative off/on, multiple-choice validity, bad code, filename `helpercove-math-worksheet-20261231.pdf`; all 16 topics x 3 difficulties x 2 formats generate and validate (96 configs); layout totals 60/60 for 1-4 columns.
- Spec case 9 fractions seed 1 easy mixed: first two problems are `3/4 + 3/4 =` → `3/2` and `3/4 - 2/4 =` → `1/4`; the third item from the same stream is `Simplify 3/12` → `1/4` (matches the v1 generator algorithm). `formatFraction(4, 8)` returns `1/2`, which covers the spec's simplify example.
- Headless Chromium (`file://`): default sheet renders 20 problems in 2 sheets (1 worksheet + 1 key) and the PDF is 2 pages with `%PDF-1.7` header, filename `helpercove-math-worksheet-20270101.pdf`; 60 word problems, 4 columns, multiple choice, large workspace, US Letter and long title renders 7 preview sheets and a 7-page PDF (preview and PDF page counts match); theme toggles; bad code keeps the sheet and shows `That worksheet code is not valid.`; 0 console errors, 0 page errors, 0 external requests; no sideways scroll at 320 px. Checkbox inputs sit inside 44px labels, so the 24px phone-control rule holds.
- Not run: the repo gate (`build_and_stamp.py` / Playwright suites) is left to the router after this hand-off; real print dialog and visual check in Firefox/Safari not run.

## Notes and decisions

- `[DECISION]` The "Copy share link" idea from v1 is labelled **Copy code**: v2 has no URL update and no storage, so the code field is the share path (spec "the code field, Copy code and Load code are the share path").
- `[DECISION]` Removed the v1 dead line in subtraction facts (an unreachable `chance` draw); subtraction-with-negative still swaps about 30% of the time as specced. The fractions generator keeps its seeded optional draw so the spec's seed-1 sequence stays exact.
- `[DECISION]` `paginateWorksheet` estimates wrapped prompt and answer lines from column width and player length so the preview page plan matches the PDF page count; no floated math is used in answers.
- `[IMPROVE]` PDF text uses standard Helvetica only (WinAnsi); emoji/CJK in a custom title are dropped, as noted in the Limits section.
