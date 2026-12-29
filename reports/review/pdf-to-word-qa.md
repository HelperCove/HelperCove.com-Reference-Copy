# pdf-to-word — Step 5 TESTER / RE_VERIFY — Codex — 2026-12-26
Scope: unchanged source and existing dist; Step 4 evidence: batch-02-gate.txt, 49 passed / GATE EXIT 0 (historical; suite not rerun).
Browser blocked: both Chromium launch attempts returned spawn EPERM; request log, light/dark keyboard and rendering at 320/768/1280, and actual file:// operation remain UNVERIFIED.
Rubric 1 CSP/0-Net: UNVERIFIED — exact P0 and no network/storage/HTML sinks in source; no browser request log obtained.
Rubric 2 Security: FAIL — Q5-1 and Q5-2 reopen incomplete fixes; all 58 SEC anchors enumerated and inline script compiles.
Rubric 3 Big 5: UNVERIFIED — Node handler/engine cases passed; picker, rendered output and downloads need browser verification.
Rubric 4 A11y/Theme: UNVERIFIED — declared light/dark text token pairs >=6.82:1; keyboard, computed contrast and overflow at all three widths blocked.
Rubric 5 Size: PASS — existing dist 134,599 B raw / 39,595 B gzip, within budget; normalized SHA-256 matches tools.json.
Rubric 6 Sync: PASS — read-only minifier comparison reproduces the existing stamped dist exactly; build() was not invoked.
Rubric 7 Redesign: FAIL — shell order, hue-pdf and two closed footer panels present; ledger link absent and tinted/non-token preview styles remain.
Big 5 (Node adapter, not a browser): empty PDF, wrong-format PNG and >100 MB PDF rejected before arrayBuffer; normal PDF and Unicode/emoji/HTML-like text preserved, DOCX XML escaped. P0 fallback: N/A.
Confirmed Fixed: R1 (four loss fixtures: no missing words in TXT/DOCX); S2-1/L3-1 (8 MB token + content regex, 84 ms); S2-3/L3-3 (500 rows/64 columns, remainder retained); S2-5/L3-5 (scan charges); S2-6/L3-6 (150k-item line, 10k q/Q, 12k operands).
Recheck detail: 1 MB comments cost 258 ticks; endstream present/missing scans cost 263/262 ticks; oversized CMap bfchar/bfrange destinations cap at 32 units. These partial mitigations do not close Q5-1/Q5-2.
No Accepted rows exist; none newly accepted. R2 warning/count is confirmed, but extraction remains incomplete and has no recorded acceptance; retained as Q5-3.
Anti-slop detector: UNVERIFIED (not installed locally; network/install forbidden). Design findings below are direct checks against the brief, not detector output.

| ID | Severity | Where | Evidence / required correction | Status |
| --- | --- | --- | --- | --- |
| Q5-1 | High | [SEC:show-text] L2366-2385 | S2-2/L3-2 reopened: complete 160,863 B PDF produces 4,194,432 chars in 8,533 ticks; each string silently cuts at 1,048,608 chars with partial=false. Charge expanded output against a shared byte/character budget before allocation and report limit stops. | Open |
| Q5-2 | Med | [SEC:content-ops] L2474-2486 | S2-4/L3-4 reopened: complete 1,049,552 B PDF invokes a cached 1 MB Form 65 times (68,157,440 copied bytes >64 MB/page); succeeds at 283,626 ticks, decodedTotal=1,049,356. Do ticks/comments are fixed, but copies bypass per-page/document reservations. Enforce shared copy limits before bytesToLatin1. | Open |
| Q5-3 | Med | [SEC:form-fields] L2255-2274; [SEC:extract-page] L2309 | R2 remains incomplete: filled text Jane Doe + checked Yes count as 2, but extracted output is only Name:. Warning/limitations prose are present. Extract widget values at their rectangles or record a justified scope acceptance. | Open |
| Q5-4 | Med | HTML footer L404-413 (no SEC anchor) | Required footer ledger link is absent in source and dist. Add a link to audit/pdf-to-word/AUDIT.md with appropriate saved-copy handling. | Open |
| Q5-5 | Med | Zone 2 CSS L129, L167-180, L189 | Preview retains #dbe3ee/#eef2f8/#eff6ff/#e0f2fe tints and literal colors despite tokens-only/no-tints rule. Keep the documented white-paper/black-ink exception; replace decorative tints and other literals with permitted tokens. | Open |

Verdict: FAIL 5

## Step 6 TESTER / RE_VERIFY — QA recheck round 1 — Codex — 2026-12-26
Scope: only Q5-1–Q5-5 blocks named in the Step 6 fixes; unchanged source tested with Node VM/generated PDFs, original-handler adapters and targeted CSS/footer assertions. No full suite, build, source edits or external requests.
- Q5-1 / S2-2 / L3-2 — Fixed: the original-pattern 160,873 B PDF now caps at 1,048,576 characters and returns partial=true. A page-cap fixture stops at 2,097,152 characters; the following page resets to 32 characters / partial=false. A 17-page fixture stops at 33,554,432 document characters; page 17 is partial. The original handler adapter emits MSG.PARTIAL_PAGE. Shared counters are checked before text append.
- Q5-2 / S2-4 / L3-4 — Fixed: 65 cached 1 MiB Form invocations stop with code=budget / MSG.PAGE_BUDGET; 5 pages x 60 invocations stop on page 5 with MSG.DOC_BUDGET (decodedTotal=267,390,480 B before the rejected reservation). Reservations occur before bytesToLatin1.
- Q5-3 / R2 — Accepted: confirmed two filled fields, omission of Jane Doe/Yes, explicit NOT included warning plus print-to-new-PDF workaround, and matching limitations prose. I agree with the recorded scope reason: positioned widget extraction is a separate feature; the text-layer converter makes this omission explicit instead of claiming it preserved those values.
- Q5-4 — Fixed in source: footer View Audit Ledger links to the repository audit/pdf-to-word/AUDIT.md. Its parent p has data-web-only. Executing the unchanged initWebOnly with a minimal adapter hides that parent for file: and keeps it for http:; [hidden] uses display:none!important. No external link was opened.
- Q5-5 — Fixed in source: page-specific screen CSS retains only white/#111111 paper token definitions; decorative tints and literal slate/blue/amber colors are absent. Canvas uses --bg; paper text/lines use paper tokens; hover/focus use outlines without tinted fills. Declared paper contrast is 18.88:1 in both themes.
Browser retry: Chromium still returns spawn EPERM. Actual file:// rendering, computed light/dark contrast, keyboard and 320/768/1280 overflow remain UNVERIFIED. This scoped CLEAN does not sign off the full page; post-fix build/gate and broader browser QA remain pending.
Ledger: Step 6 TESTER / RE_VERIFY, Pass #9 / Entry #9, F29–F33, QA recheck round 1. Earlier ledger round values are preserved; in-batch fix_rounds remains 2 to match the existing fix history. Current totals: 10 unique findings, 9 Fixed, 1 Accepted, 0 Open; final signoff PENDING.

CLEAN

## Step 6 TESTER / RE_VERIFY — QA recheck round 2 — Codex — 2026-12-26
Scope: Q5-1–Q5-5 fixed/accepted blocks only, plus the explicitly requested runtime closure and current artifact binding. Direct checks: current source inline script compilation, targeted Node cases, CSS/footer assertions, read-only source/dist comparison, normalized stamp, size and manifest match. Router browser tests were reviewed, not rerun by Codex.
Artifact SHA-256 (current manifests/tools.json sha256_dist): `ec7711a6124c98c9d8411da3de2914291be10d72fcfcce3701d792c2082f8b71`. The existing dist reproduces current source exactly through the read-only minifier and validates its normalized stamp; size 135,554 B raw / 39,722 B gzip. No build() call or full-suite rerun.
- Q5-1 / S2-2 / L3-2 — Fixed: page output stops at 2,097,152 chars with partial=true; next page resets to 32 chars / partial=false. A seeded document-boundary test retains 1 final character and stops at 33,554,432 total with partial=true. Shared counters still guard text append. Round 1 full-PDF/handler warning evidence remains unchanged.
- Q5-2 / S2-4 / L3-4 — Fixed: 65 cached 1 MiB Form invocations throw code=budget / MSG.PAGE_BUDGET; a seeded document-budget boundary throws MSG.DOC_BUDGET before string copying. Round 1 full multi-page evidence remains unchanged.
- Q5-3 / R2 — Accepted: two filled widgets still count as 2; the explicit NOT included warning, print-to-new-PDF workaround and limitations prose remain. Acceptance reason still agreed: positioned widget extraction is a separate feature; no claim that field values are extracted.
- Q5-4 — Fixed: correct repository ledger link and data-web-only parent confirmed. Router saved file:// copy: pageerrors=0, web-only shown=0/4, HTTP requests=0, and light-to-dark toggle works. This closes the prior saved-copy runtime gap.
- Q5-5 — Fixed: screen CSS uses permitted shared/paper tokens, white/#111111 paper and outline-only hover/focus; no prior decorative tints. Declared theme text minimum 6.82:1; paper contrast 18.88:1. Router confirms light-dark-back, first Tab on a.skip, and no horizontal overflow at 320/768/1280 in both themes. No pixel-level contrast measurement is claimed.
Router evidence: reports/review/batch-02-browser-qa.txt (16 PASS lines for pdf-to-word; batch SUMMARY total=80 fail=0), duplicated in batch-02-gate.txt. Current gate log names artifact ec7711a6124c, 49 passed (22.3s), GATE EXIT 0.
Runtime closure: requests outside=0 / own-extra=0; page/console errors before/after run=0; localStorage/sessionStorage/cookie writes=0; theme light-dark-back; first-Tab skip focus; no horizontal overflow at all three widths in both themes; saved-copy hidden web-only elements, zero HTTP, no page errors and working theme.
Big 5 PASS from reviewed router input/run evidence: empty file shows an error; wrong type shows an error and actionEnabled=false; hostile filename yields injectedImg=0/dialogs=0 while valid content converts; normal file is accepted; run downloads helpercove-pdf-to-word-20261226-0553.docx (6,102 B). Router does not log an empty-file actionEnabled value separately; no such additional measurement is claimed. Earlier oversized/Unicode Node checks remain historical.
Rubric current: 1 CSP/0-Net PASS; 2 Security PASS for rechecked blocks plus prior security CLEAN; 3 Big 5 PASS; 4 A11y/Theme PASS for declared contrast and recorded theme/skip/overflow cases; 5 Size PASS; 6 Sync PASS; 7 Redesign PASS for the specified shell/token/runtime checks. P0 fallback N/A.
Ledger: Pass #10 / Entry #10; F34–F38 record four Fixed and one Accepted. Unique page totals remain 10 findings: 9 Fixed, 1 Accepted, 0 Open; fix_rounds=2. Receipt Big 5=PASS, current artifact hash updated, final_signoff=PENDING. Next: Step 8 PR review, then owner-run Step 9 final signoff. No src, other-page, commit or push changes.

CLEAN
