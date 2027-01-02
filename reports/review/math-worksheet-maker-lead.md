# math-worksheet-maker — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2027-01-01)

Scope: spec `math-worksheet-maker.md`, build report tag table, page Zone 1-4 checks. Written before opening the security report.

## Checked
- [SEC:] anchors: grep finds 39, build report index lists 39; tag table matches.
- CSP is P0 exact (L27). No innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/Math.random in app code (only vendored pdf-lib and link hrefs match external-looking text).
- Shell: `body class="tool hue-text"` (L157), `[data-web-only]` nav/save/keep/support/sites hidden by Zone 4 on file://, FAQs (3) and SEO title/description equal the spec text.
- Spec tests run in Node on Zone 3 (temp script outside repo): 1 defaults OK; 2 default code equals `hc1.WzEsMCwyMCwyLDEsMCwwLDAsMCwwLCIyLTEwIiwwLCJNYXRoIFByYWN0aWNlIiwxLDFd`; 3 count 60 / columns 1; 4 `6 + 0`=6, `5 + 5`=10; 5 66→70, 11→10; 6 25% of 40=10, 25% of 100=25; 7 `$14.10`; 8 `35 min`, `20 min`; 9 `3/4 + 3/4`=3/2, `3/4 - 2/4`=1/4; 10 4.5, 2.9; 11 `2 R 6`, `4 R 6`, whole mode no R; 12 3, 6; 13 negatives only when on; 14 multiple choice validates; 15 bad code error, filename 20261231.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:gen-add-sub] and other generators | Prompts use ASCII `-` where the spec text shows U+2212 (`a − b`). Answers and worked text are unaffected. | None. ASCII keeps preview, print and PDF (WinAnsi) identical and avoids a missing glyph; spec cases match by value. | Accepted |

No High or Medium findings. Verdict: no source edit needed.
