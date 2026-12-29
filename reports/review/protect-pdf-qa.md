# protect-pdf — Step 5 TESTER / RE_VERIFY — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota)
Scope: focused Chromium file:// checks; prior gate 270 passed, exit 0; no full-suite rerun.
| Rubric | Result | Evidence |
| --- | --- | --- |
| 1 CSP/0-Net | PASS | No external requests, page errors or CSP violations; two permitted local blob worker URLs. |
| 2 Security | FAIL | S2-1 stale pick discarded; S2-2/L3-1 error/retry works, messageerror still hangs. |
| 3 Big 5 | PASS | Empty/space-only, non-PDF/damaged, 151 MB refusal before read, 257-char password refusal, Unicode/HTML-like password successful. |
| 4 A11y/Theme | PASS | 320/768/1280, both themes: no overflow; body contrast >=4.5; arrow-key tabs and toggle work. Real screen reader unverified. |
| 5 Size | PASS | Manifest/gate: 3,099,319 B raw / 1,031,440 B gzip within budget. |
| 6 Sync | UNVERIFIED | No rebuild; receipt uses manifest dist hash; source/dist equivalence not asserted. |
| 7 Redesign | FAIL | Shell/keep/prose/footer and two closed panels present; PDF hue wrong. |
Q5-1 | Med | body+142 | hue-text used for PDF category; change to hue-pdf | Open
Q5-2 | Med | [SEC:engine-client]+1230-1241 | No messageerror handler; injected active-job messageerror leaves reset disabled | Reopen S2-2/L3-1; share failure cleanup | Open
Q5-3 | Med | [SEC:engine-client]+1145 / [SEC:file-load]+1450 | Worker unavailable: valid 2-page PDF reported damaged | Show unsupported-engine guidance | Open
Fallback: FAIL — missing Worker fails closed but gives misleading damaged-file guidance.
Worked numbers: 2-page input -> protected AES-256 2 pages -> supplied-password unlock 2 pages; PyMuPDF confirms password requirement, then no password and both original texts.
S2-1 Fixed confirmed by delayed old/new selection; worker error cleanup/retry confirmed, but S2-2/L3-1 reopened by Q5-2.
L3-2 Accepted: original builder report immutable; shifted lines documented. L3-3 Accepted: omitted worker anchors explicitly covered by reviewers.
Anti-slop detector unavailable locally; installation prohibited by local-only network scope. No detector verdict asserted; manual Design B checks above.
Only allowed output files changed; source untouched. Next: Step 6 fix Q5-1..3, Step 7 focused recheck.
Verdict: FAIL 3


## Step 6 TESTER / RE_VERIFY — round 1 (2026-12-28)
Reviewer: Codex (QA fallback; Antigravity quota)

Scope: Q5-1, Q5-2/S2-2/L3-1 and Q5-3 only, against src/protect-pdf.html. Chromium launched successfully (HeadlessChrome/161.0.8219.4); file://; valid generated 2-page PDF held in memory. No rebuild; dist/source sync remains UNVERIFIED.

| Finding | Status | Recheck evidence |
| --- | --- | --- |
| Q5-1 | Fixed | Body uses tool hue-pdf; computed --hue #a8201a light and #ff9a92 dark, theme button switches successfully. |
| Q5-2 / S2-2 / L3-1 | Reopened | Suppressed active encrypt response, dispatched MessageEvent('messageerror') on actual Worker; after 30 seconds reset remains disabled and worker is not terminated. Handler property exists as assigned but native Worker has no onmessageerror support. Independent native Worker control: supported=false, assigned handler calls=0, addEventListener calls=1 for the same dispatch. Calling assigned handler directly rejects job, enables reset, terminates/revokes worker and fresh-worker retry produces downloadable output. Register with addEventListener instead; direct calls alone do not verify event wiring. |
| Q5-3 | Fixed | Missing Worker and constructor-throw cases both show explicit Web Workers unavailable/current browser guidance for valid 2-page PDF; reset remains enabled. Normal engine recognizes the same PDF as 2 pages. |

Security FAIL; hue-only theme/redesign checks PASS. Other rubric columns not rerun; prior results are not newly asserted. No browser/tool environment failure occurred. No src edits. Remaining blocker: real messageerror event registration and browser recheck.
FAIL 1


## Step 6 TESTER / RE_VERIFY — round 2 (2026-12-28)
Reviewer: Codex (QA fallback; Antigravity quota)

Scope: Q5-1 and Q5-3 only; supplied round 2 diff reviewed. Chromium 161.0.8219.4 launched successfully; file:// checks against src/protect-pdf.html. Valid two-page PDF generated in memory; temporary script in system temp deleted.

| Finding | Status | Recheck evidence |
| --- | --- | --- |
| Q5-1 | Fixed | Body tool hue-pdf; computed --hue #a8201a light and #ff9a92 dark after theme button click. |
| Q5-3 | Fixed | Normal engine recognizes same valid PDF as 2 pages, not encrypted. Missing Worker and throwing constructor each show Web Workers unavailable/current browser guidance; reset remains enabled. |

No browser/tool environment failure. No source edits. Hue-only A11y/Theme and Redesign PASS; other rubric columns UNVERIFIED in this scoped run. Q5-2 was not requested and remains pending browser recheck; this verdict does not clear its earlier reopening or grant final signoff.
CLEAN


## Step 6 TESTER / RE_VERIFY — round 3 (2026-12-28)
Reviewer: Codex (QA fallback; Antigravity quota)

Scope: Q5-2 / S2-2 / L3-1 only; supplied round 2 diff and named engine-client block reviewed. Source registers addEventListener("messageerror", ...).

Playwright Chromium launch retried once and failed with spawn EPERM before navigation. The requested active-job real MessageEvent dispatch, pending-job rejection/error, reset recovery, worker termination/URL revocation and fresh-worker downloadable retry could not execute. Q5-2 remains Reopened; this is an environment failure, not evidence of a source regression. All rubric columns UNVERIFIED for this run. No source changes, no test script files created; harness supplied through stdin.

Freebuff fix needed: Playwright Chromium launch fails with spawn EPERM; restore launch capability and rerun Q5-2 browser checks.
FAIL 1


## Step 6 TESTER / RE_VERIFY — Round 4 — Q5-2 only (2026-12-28)

Reviewer: Codex (QA fallback; Antigravity quota).

Scope: Q5-2 / S2-2 / L3-1, supplied r2 addEventListener diff and named engine-client/protect blocks only. No old QA reports consulted; no source edits.

Chromium 161.0.8219.4 launched successfully through Playwright, loading src/protect-pdf.html via file://. Used a valid one-page PDF generated in memory. Instrumentation wraps native Worker postMessage/terminate and URL.revokeObjectURL without replacing the page handler or WASM engine. Immediately after the actual encrypt job is posted, dispatchEvent(new MessageEvent('messageerror')) runs on that active Worker.

- Before dispatch: inspection info completed, encrypt was posted, reset was disabled.
- After dispatch: pending encrypt rejects into the page error path; visible error is "PDF processing failed. The file may be damaged or use an unsupported feature. Try another PDF." Reset becomes enabled and result remains hidden.
- Cleanup: affected native Worker terminated; its exact blob URL was revoked.
- Retry: clicking Protect PDF again creates a second Worker with a distinct blob URL; real encrypt and result-info verification complete. Clicking Download PDF yields helpercove-protected-qa.pdf, 1199 bytes, with %PDF- header and /Encrypt dictionary.

Q5-2 / S2-2 / L3-1: Fixed. Security PASS for this finding; other rubric columns UNVERIFIED. Chromium spawn EPERM blocker resolved. No full-suite or source/dist sync recheck. Test ran via stdin; no temporary test files or repository artifacts created. Final signoff remains PENDING.
CLEAN
