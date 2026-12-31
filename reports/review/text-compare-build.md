# text-compare — Step 1 build report (Freebuff, 2026-12-31)

- File: `src/text-compare.html` — 73,831 bytes raw / 19,682 bytes gzip; 1,479 lines.
- Zones: Zone 1 receipt Y · Zone 2 CSS+Markup Y · Zone 3 pure engine Y · Zone 4 controller Y (4 zone markers present).
- Functions: 37 named functions (all with JSDoc headers; 40 JSDoc blocks incl. init/IIFE helpers and `flush`).
- `[SEC:]` anchors: 21 (engine-shared, messages, tokenizer, compute, describe, redline-text, report-html, report-build, print-data, controller, render-redline, render-side, render-changes, render-result, copy, download, print, events, theme, web-only, boot).
- CSP: exact P0 meta line (`connect-src 'none'`); no worker, wasm, storage or network.

## Tag table
| Tag | Line | Note |
|---|---:|---|
| [LIMIT] | 288 | MAX_CHARS 120000, MAX_TOKENS 40000; over the cap is rejected, never truncated |
| [PERF] | 291 | Myers diff on main thread; tokens and COARSE_DIFF_LIMIT 1000 bound the work |
| [DECISION] | 605 | over 1,000 edits: coarse fallback (whole text as one change) |

No `[TODO-REVIEW]` or `[ASSUME]` tags.

## Built vs spec
- Engine `window.ContractRedlineCalc` (UMD, Node-importable): RULES_AS_OF, MAX_CHARS, MAX_TOKENS, COARSE_DIFF_LIMIT, DISCLAIMER, SAMPLE_A/SAMPLE_B, tokenize, myersDiff + backtrack, buildBlocks, compute (validation order + coarse flag + stats/similarity), describeResult, plainRedline, summaryText, buildReportHtml, printData, assumptionLines (6 notes), changeLabel, escapeHtml, fmtInt, dateLabel, todayStr. All spec names exported.
- Page: two textareas with sample defaults, both checkboxes (ws ON, case OFF), inline/side-by-side view, Compare + Reset, 200 ms debounce, error box, 4 stat cards, inline redline (`del`/`ins`/`sup.change-num`), side-by-side table, change list table, Copy redline, Copy summary, Download `contract-redline-summary.html`, Print / Save as PDF, disclaimer, theme toggle, 0 storage.
- Default sample (spec case 9): 22 vs 25 words, 46 vs 53 tokens, 2 changes (modification "12" -> "24"; addition ", or by hand"), 4 added, 1 removed, 21 unchanged, similarity 89.4%.
- Plain text only; not legal advice wording present on page, summary, HTML report and print sheet.

## Self-check (run on a copy in the temp folder, not in the repo)
- Node engine test: 52 checks PASS, 0 FAIL (spec cases 1–11 + ignore-case, whitespace on/off, both-empty errors, printData null, assumptions count).
- Headless Chromium from `file://`: 26 checks PASS — default render, side-by-side switch, invalid input hides results and disables buttons, reset, case option, copy status, download name + report content, print hook and print area, theme toggle, no sideways scroll at 320/768/1280 px, 0 network requests, 0 console/page errors.
- Grep checks: no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR in code.

## Notes for review
- Myers backtrack is the standard trace-based O(ND) path; the coarse fallback returns one block and sets `coarse: true` (detail adds the note).
- `buildReportHtml` CSS uses system-ui/Segoe UI only; no external resource, script, site name, URL or watermark.
- Print uses a hidden DOM sheet built with createElement/textContent and `window.print()`; cleared on `afterprint`.
