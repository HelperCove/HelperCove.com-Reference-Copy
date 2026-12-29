# merge-pdf — Step 5 TESTER / RE_VERIFY — Codex — 2026-12-26
Scope: current source/shared core and stamped dist; no source edits. Anti-slop detector unavailable locally; no network install attempted.
Gate evidence: batch-02-gate.txt records 49 tests passed / GATE EXIT 0; full suite not rerun. Browser launch failed with spawn EPERM.
| Rubric row | Result | Evidence from this pass |
|---|---|---|
| 1 CSP / 0-Net | UNVERIFIED | Exact P0 and no network/storage sinks statically; fresh browser request log blocked. |
| 2 Security | PASS | Targeted S2-1..4 / L3-1..4 regressions pass; scope is reported fixes. |
| 3 Big 5 | UNVERIFIED | Empty, normal, invalid, boundary and malicious/Unicode logic cases pass; browser input/download paths blocked. |
| 4 A11y / Theme | UNVERIFIED | Keyboard, theme, rendered contrast and overflow at 320/768/1280 blocked; token contrast minimum 6.82:1. |
| 5 Size | PASS | Dist 180,221 B raw / manifest 48,338 B gzip, within budgets. |
| 6 Sync | PASS | In-memory include/minify equals dist; normalized stamp equals manifest SHA-256 abfaf92eecb73d357a3f458a87ee559491ddd0b71439f39d32c8d18c436b4a54. |
| 7 Redesign / Design B | FAIL | Correct hue/order, keep controls and two closed footer panels; missing ledger link and raw page-card colors. |
Nine isolated Node/VM regression groups passed; browser merge/split/reorder/stamp downloads and saved file:// execution remain UNVERIFIED.
S2-1/L3-1 Fixed: missing CMap end tags/240 KB hex finish under 1 ms; duplicate, invalid-code and reversed-range matches each charged (4 ticks).
S2-2/L3-2 Fixed: copied page/resource AF/EF/EmbeddedFiles, Filespec/EmbeddedFile payloads and external stream F/FFilter/FDecodeParms absent.
S2-3/L3-3 Fixed: bare name/ref and attachment annotations dropped; safe Text retained; listed active/media keys absent. Accept residual denylist: generic clone/action filtering applies; no tested bypass.
S2-4/L3-4 Fixed: 100k-token/whitespace and 501-token inputs refused under 1 ms; spaced Unicode dash normalizes correctly. Zero/wrong-type/>150 MiB files refused before reading.
R4/L3-5 Accepted: catalog omits Outlines/AcroForm; safe omission justifies acceptance, but historical F1 carry-over claim is false. L3-6 reopened as Q5-2.
WinAnsi accents/euro accepted, emoji refused; stamp literal escaped; copied page order/rotation, split counts and ZIP signature checked in logic only.
| ID | Severity | Where | Finding / required next action |
|---|---|---|---|
| Q5-1 | Med | footer L438-447; [SEC:web-only] L1961 | No ledger link in source or dist footer; add audit/merge-pdf/AUDIT.md link. Open. |
| Q5-2 | Med | L3-6; [SEC:events] L1835, [SEC:theme] L1921, [SEC:web-only] L1961 | Deferred runtime checks remain unclosed: browser spawn EPERM prevents fresh request log, Big 5 UI, theme/keyboard/overflow at all three widths and file:// verification. Run in browser-capable environment. Reopened. |
| Q5-3 | Low | Zone 2 .page-sheet / ::after L190-191 | Three hard-coded color declarations bypass shared tokens; replace with appropriate shared tokens to meet Design B. Open. |
Verdict: FAIL 3

## Step 6 TESTER / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: only Q5-1 footer ledger-link markup and Q5-3 page-card color rules named Fixed in merge-pdf-fixes.md. No source edits, full-suite rerun, browser retry or external requests.
| Finding | Status | Recheck evidence |
|---|---|---|
| Q5-1 | Fixed | Source footer L438-440 and current dist contain View Audit Ledger linking to the exact GitHub audit/merge-pdf/AUDIT.md path inside a data-web-only paragraph; local ledger exists. |
| Q5-3 | Fixed | Source L190-191 and current dist use var(--bg) for sheet background and var(--line) for border and ::after background; no raw hex colors remain in either rule. |
Q5-2 remains Reopened, carried forward without retesting: no fixed runtime block or new browser evidence was supplied. Request log, Big 5 UI, theme/keyboard/overflow at 320/768/1280 and saved file:// execution remain UNVERIFIED.
The dist has been rebuilt since the fixer note: both corrected blocks are present; normalized stamp and manifests/tools.json agree on d2df3f11d84464b066c52a341409dceed4f97f6efce2df3b90fb38e2c9076fec. Full source/dist synchronization was not rerun.
This pass: scoped Sync PASS; CSP/0-Net, Security, Big 5, A11y/Theme, Size and overall Redesign UNVERIFIED. Static Design B findings are closed; rendered behavior remains under Q5-2.
Receipt synchronized to current ledger rows and manifest; Big 5 and final_signoff remain PENDING. Remaining blocker: obtain browser evidence for Q5-2.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 2 — Codex — 2026-12-26
Scope: round 2 QA fix handoff only. The fixer reports no source/shared edit and no new browser evidence; there are no newly fixed blocks to retest.
Q5-2: Reopened. Reviewed the round 2 fix notes and F26; F27 records this evidence/status recheck only. Runtime testing was not performed.
Q5-1 and Q5-3 retain their verified round 1 Fixed statuses; neither was retested. No new findings.
Request log, Big 5 UI, theme/keyboard/overflow at 320/768/1280 and saved file:// execution remain UNVERIFIED. All rubric columns are UNVERIFIED for this pass; prior results were not rerun.
No source edits, browser retry, full-suite run, build, commit or push. Receipt synchronized to the complete ledger and round 2 status; existing dist hash retained without re-verification. Big 5 and final_signoff remain PENDING.
Remaining blocker: new browser-capable runtime evidence for Q5-2.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 3 — Codex — 2026-12-26
Scope: Q5-2 / L3-6 deferred runtime evidence only. Read merge-pdf-fixes.md and the router Chromium/Playwright supplement; no new source fix or browser rerun in this session.
Evidence: reports/review/batch-02-browser-qa.txt L70-85, confirmed identical in batch-02-gate.txt. All 16 merge-pdf checks are PASS; the full supplement reports total=80 fail=0. Router tested current dist via 127.0.0.1 and a saved file:// copy.
| Runtime check | Result | Router evidence |
|---|---|---|
| Requests / errors / storage | PASS | Outside=0, own-extra=0; page errors and console errors=0, including after inputs/run; localStorage/sessionStorage/cookie writes=0. |
| Theme / keyboard / overflow | PASS | Light to dark and back; first Tab focuses a.skip; no horizontal overflow at 320/768/1280 in both themes. Keyboard claim is limited to the recorded skip-link check. |
| Saved file:// copy | PASS | Page errors=0; all 3 web-only elements hidden; HTTP requests=0; light-to-dark theme toggle works. |
| Big 5 / functional run | PASS | Empty PDF gives a message; wrong type rejected with action disabled; hostile filename causes no injected image/dialog and action remains disabled in that state; normal file accepted; merge downloads merged-2-files.pdf, 748 B, with zero errors. Prior boundary/Unicode logic checks remain in Step 5 evidence. |
Q5-2 (including the L3-6 deferral) is Fixed via completed verification evidence; F28 supersedes its Reopened rows. Q5-1 and Q5-3 retain verified Fixed status from round 1; unrelated blocks were not retested. No open findings remain; prior R4/L3-5 acceptances retain their stated reasons.
Current manifest sha256_dist: d2df3f11d84464b066c52a341409dceed4f97f6efce2df3b90fb38e2c9076fec. Normalized current dist stamp independently matches this hash; full source/dist synchronization was not rerun.
This pass: CSP/0-Net PASS; Big 5 PASS; A11y/Theme PASS for recorded interactions; scoped Sync PASS; Redesign PASS combining round 1 static fixes and router runtime coverage. Security and Size UNVERIFIED in this pass (not rerun; earlier results retained).
Receipt: big_5_tests PASS, fallback_tests n/a, QA signer CLEAN, final_signoff PENDING for owner-run Step 9. No source edits, full-suite rerun, build, commit or push.
CLEAN
