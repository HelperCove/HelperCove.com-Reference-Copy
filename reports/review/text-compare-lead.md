# text-compare — Step 3 lead review (Claude Sonnet, BLIND_AUDIT, 2026-12-31)

Read: brief, spec, build report, page blocks [SEC:engine-shared], messages, tokenizer (start), compute, report-html, report-build, copy, download. Not read before this file: security report.

## Checked against the spec
- Constants (MAX_CHARS 120000, MAX_TOKENS 40000, COARSE_DIFF_LIMIT 1000, RULES_AS_OF, DISCLAIMER): match.
- MSG validation texts: all six match the spec word for word. Copy status texts match.
- Validation order: empty A, empty B, long A, long B, tokens A, tokens B. Matches.
- Similarity formula `Math.round(2000*unchanged/total)/10`, 100 when no words: matches. Tone ok/warn: matches.
- CSP meta equals P0 (`connect-src 'none'`). Title and meta description match the spec SEO text.
- Report HTML: escapes all draft text, inline CSS, no script, no site name or URL. Download name via REPORT_FILE.
- All 21 `[SEC:]` anchors are in the page (Grep). No innerHTML/eval seen in the blocks read.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | build report tag table | Table lists only [LIMIT]/[PERF]/[DECISION]; the 21 [SEC:] anchor ranges are not listed (same as S2-1). | Builder report must not be edited. Anchor lines recorded in fixes file as the read scope. | Accepted |
| L3-2 | Low | [SEC:compute] 637 | `keysA.length ? ... : 0` is redundant, wordsA is 0 for empty tokens anyway. Harmless. | none | Accepted |
| L3-3 | Low | [SEC:download] 1249 | "Report downloaded." status text is an inline string, not in MSG (one-MSG-object rule). | Accepted: not a spec message; no behaviour change. | Accepted |

No High or Medium findings. Not run: browser checks, contrast, 320/768/1280 layout, FAQ text, side-by-side/events/theme blocks (Step 5 QA covers runtime).
