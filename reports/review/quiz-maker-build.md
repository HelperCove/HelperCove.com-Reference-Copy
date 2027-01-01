# Build report — quiz-maker (batch-38, Step 1)

- Step 1 builder: Freebuff subagent (SELF_SMOKE).

- File: `src/quiz-maker.html` — 645,824 bytes raw, 239,543 bytes gzip, 2,431 lines. Inline vendored `pdf-lib` 1.17.1 (525 KB, MIT with its licence text plus the Apache-2.0 TypeScript helper notice) in its own `<script>` tag before the engine script.
- Zones: Zone 1 receipt Y · Zone 2 CSS + markup Y · Zone 3 engine Y · Zone 4 controller Y. Zone 2 END at line 358, Zone 3 START 404, Zone 3 END 1614, Zone 4 START 1616, Zone 4 END 2428.
- Functions: 70 (every function has a JSDoc header; every block has a `[SEC:]` anchor, 21 anchors).
- CSP: exact P0 line (`connect-src 'none'`); no network, no storage, no worker/wasm. Plain JS plus the inlined pdf-lib only.
- Title (59 chars): `Quiz Maker — Printable Test Maker with Answer Keys, Offline`. Meta description: exact spec text.

## Tag table
| Tag | Lines |
|---|---|
| [SECURITY] | 533 parsePoints regex · 736 secure rng only · 1235 import text checks · 1334 PDF strings sanitized |
| [LIMIT] | 406 hard caps (200 questions, 6 choices, 8 pairs, 3 versions, 2 MB import, 300 chars, 1000 points) |
| [DECISION] | 856 version reuse key ignores title/instructions/paper/name/date/points · 1619 memory-only state (no storage) |
| [ASSUME] | none |
| [TODO-REVIEW] | none |

## Anchors (line: name)
405 constants · 418 messages · 511 text · 532 points · 590 settings · 613 sanitize · 645 validate-question · 703 validate-quiz · 735 random · 793 versions · 847 plan · 896 view · 966 key-lines · 984 pagination · 1162 print-text · 1196 json-export · 1234 json-import · 1275 filenames · 1314 pdf-text · 1333 pdf-build · 1573 samples

## Built vs the spec
- All four types (MC 2–6 with one correct radio, TF, short answer, matching 2–8 pairs), Add/Save+Cancel edit form, cards with Up/Down/Duplicate/Edit/Delete (two-click confirm), 200-question cap.
- Settings: title ≤120, instructions ≤500, paper A4/Letter, versions 1–3, shuffle questions/choices, name/date lines, Reshuffle versions, sample picker (General Knowledge 8 Q / 12 pts, Science Quick Check 6 Q / 10 pts). First visit loads the General Knowledge sample.
- Engine functions per spec: parsePoints, totalPointsOf, cleanText, sanitizeQuestion, questionProblems/validateQuestion, validateQuiz, normalizeSettings, cryptoRng (getRandomValues + rejection sampling), shuffleWith, buildVersions (up to 12 retries for a different signature), buildPlan (reuse + force), versionView, versionKeyLines, paginatePreview, printPageTexts/printTextFromPages, buildQuizJson, parseQuizJson, fileStamp/pdfFilename/jsonFilename, winAnsiSafe, buildQuizPdf, sampleQuiz.
- Outputs: status line, validation box (`Question N: ...` errors block print/PDF; same-order warning does not), preview sheets (student sheets then keys, continuation heading, approximate breaks), print-only `#printArea` after the footer, PDF downloads (A4 595.28×841.89 / Letter 612×792, Helvetica/HelveticaBold, per-version pages, footer disclaimer + `Page X of Y` + version/key label, no site name), Export JSON and Import JSON (2 MB, app tag and quiz checks).
- v2 storage drop: no localStorage/sessionStorage, no saved-quiz list; JSON export/import is the save path. No online grading or score collection stated on the page.

## Decisions and notes
- [DECISION] SEO title shortened from the spec string (81 chars) to 59 chars to meet the 70-char site quality limit; meaning kept.
- [DECISION] Delete confirmation is a two-click armed button ("Confirm delete") instead of `window.confirm`, so the page stays script-dialog free.
- [DECISION] Print text adds the shared disclaimer and `Page X of Y`; the same footer text is drawn on every PDF page.
- [DECISION] Matching preview rows pair wrapped left/right columns with padding; the PDF uses two real columns at half the text width.
- Note for reviewers: the unmodified vendored pdf-lib contains an unused helper `addRandomSuffix` that calls `Math.random`; this page never calls it. Our own code uses `cryptoRng()` only. The vendor tag is separate from the engine/controller script.

## Self-check (ran)
- Node test of the extracted Zone 3 engine with the vendored pdf-lib: spec test cases 1–14 pass (parsePoints 6 values; samples 12/10 pts and type counts; empty quiz; MC/TF/short/match rules; warning; permutations + differing signatures + answer letters; matching letters per version; A4/Letter PDF builds, page labels, no site name; JSON round trip/rejects; print text answer leak check; file names on 2026-12-31). ALL PASS.
- Playwright (Chromium, file://) on the page: loads with the General Knowledge sample (8 Q, 12 pts, valid); 0 external requests; 0 console/page errors; title error blocks PDF; add/bad-points/delete-confirm flows work; 2 versions give 4 student + 2 key preview sheets; both-shuffles-off warning shows; theme toggles; print student has blanks and no key heading, print key has `Answer key — Version A`; export JSON downloads (2,918 bytes), import round trip works, wrong-tag file rejected; student PDF (4,222 bytes) and key PDF (2,493 bytes) download; no sideways scroll at 320/768/1280 px.
- Static: `node --check` passes for both scripts; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/Math.random in our script; one title (59 chars), one description (205 chars), 21 `[SEC:]` anchors, all 70 functions documented.
