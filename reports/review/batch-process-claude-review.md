# Claude review — `docs/08-BATCH-5-PROCESS.md` (2026-12-25)

Reviewer: Claude Code CLI, model `sonnet`, effort medium, 4 turns, read-only.
Usage (from `--output-format json`): 8 input + 27,906 cache write + 135,042 cache read tokens; 3,777 output.
Prompt: read the plan in full; check owner rules, one-session-per-item, token use, handoffs and gates, and gaps vs `docs/AUDIT_STRATEGY.md` stages 1-6 and the 7-point rubric.

## Verdict, round 1: FAIL

The plan is close, but it has one rule contradiction, an unenforced append-only rule, and missing handoff pieces.

1. **One session per item breaks, and so does "read by anchor".** Section 2 says a session never does a second step, but Step 3 does REVIEWER then FIXER in one session; rechecks reuse a thread; Opus covers 5 pages in one session. The lead brief said to read all of `src/<slug>.html`, which contradicts read-by-anchor. Fix: name the exceptions, scope the Step 3 blind read to anchors, full read only for P1/P2 or AI pages.
2. **Append-only ledgers and "edit only named blocks" are not enforced.** `claude -p ... acceptEdits` with Edit,Write lets a session rewrite any file, including old ledger rows, `dist/` and tests. Fix: add `--disallowedTools` or path rules, and a gate check that the ledger diff has 0 deleted lines. Run it again before Opus.
3. **The handoffs are incomplete.** `final.brief.md` has no role block and is not in Step 0's outputs; the `reports/review/batch-NN/` directory for Claude JSON logs is never created; the brief has no filled CSP profile, live-tool path or full-read flag; "Stage 9" wording vs table Step 8; the review file was cited before it existed; `shared-docs/v2-docs/...` is outside the repo; no step handles a Freebuff rewrite. Fix: add the missing items, fix stale references, say a rewrite restarts at Step 2.
4. **Sign-off comes before PR review, and rotation is missing.** Opus sign-off runs before Copilot's PR findings; any High found at PR would land after sign-off. AUDIT_STRATEGY requires rotating the Stage 4 model on high-risk tools; the plan hard-codes Antigravity for QA. Fix: Opus after PR review (or re-sign on High), and add a rotation line (parsers and money pages: Codex does QA, Antigravity does security recheck).
5. **The redesign rubric is missing from the reviewer steps.** Design B appears only as one digest line and a generic QA "rubric 1-7". The SECURITY and LEAD+FIX blocks have no Redesign check or severity table. The homepage `src/index.html` (section 8.4) is in no step. Fix: add the Redesign check to LEAD and QA, add the 8.5 severities, add the homepage item to batch-01 or a separate page batch.

Owner-rule notes: no self-pass conflict. Append-only is at risk until enforced. Backfilled Pass 1 ledger rows must say they were backfilled so the router is not recorded as the builder. CSP, design B, private repo and owner commits are stated and not violated; keep "pushes both repos" clear that both stay private.

## What changed in the plan after this review (round 1 folded in)

- Gap 1: section 2 now names the three exceptions in a session (Step 3, finder recheck turn, Step 9 Opus). Step 3 and the lead brief now scope reads by build-report anchors; full read only when `full-read: yes` (≤ 40 KB P0).
- Gap 2: Claude commands add `--disallowedTools "Bash,WebFetch,WebSearch"`; Step 4 adds a router integrity check after every model step and before Step 9 (old ledger text must be an exact prefix of the new; `dist/`, `scripts/`, `manifests/`, tests and other pages untouched; breach = stop and revert).
- Gap 3: Step 0 now lists `final.brief.md`; a FINAL role block is added; the brief template has filled `CSP profile`, `live tool` and `full-read` fields; Claude JSON logs go to the system temp folder (tokens logged, file deleted) instead of a repo folder; "Stage 9" wording fixed; rewrite path added (back to Step 1, then Steps 2-3 on the new file).
- Gap 4: steps reordered — Copilot PR review is Step 8, Opus final sign-off is Step 9; High/Med PR findings return to Step 6 before sign-off; late High after sign-off triggers re-sign. Rotation line added for high-risk pages.
- Gap 5: Design B check and 8.5 severities added to the brief digest, LEAD+FIX and QA blocks; `src/index.html` added as a 6th review-only item in batch-01 with the 8.4 homepage checks.
- Owner-rule note: backfilled Pass 1 rows say "backfilled from build report; not re-run"; "pushes both repos" now says both stay private and only `dist/` is deployed.

## Re-review: round 2 (2026-12-25)

Reviewer: Claude Code CLI, model `sonnet`, effort medium, read-only, 25 turns. Usage: 14 input + 83,513 cache write + 419,837 cache read tokens; 14,000 output. Scope: the 5 round-1 gaps, the 14 new ledgers (`audit/*/AUDIT.md`), batch-01 readiness, contradictions between doc 08, AUDIT_STRATEGY section 5 and the Copilot instructions.

Verdict: **FAIL** (17 gaps; docs mostly right, one wrong hash in a ledger, batch-01 Step 0 files missing).

What changed after round 2:
1. `audit/image-format-converter/AUDIT.md`: SHA-256 ends `...c278f0124a` (matches `manifests/tools.json`).
2. Pre-ledger fixes R1, R3, R4, R5, R6, R7 are in the Fix Log with Step `pre` (pdf-to-word, word-to-pdf, merge-pdf, pdf-editor, compress-image); R2 (open) is a finding line in pdf-to-word Entry #1; compress-pdf no longer claims R4. Rule added to doc 08 section 3.1, AUDIT_STRATEGY section 5 and the Copilot instructions; schema `fix_log.step` accepts `pre`.
3. Entry heading with backticks on ROLE, MODE and Model: stated in doc 08 (section 3.1 and brief digest) and the Copilot instructions; matches the ledgers and AUDIT_STRATEGY section 5.
4. AUDIT_STRATEGY section 5 lineage line now ends "Final Sign-off by `<Model>`" (matches the ledgers).
5. AUDIT_STRATEGY section 5 template now shows the "Next row" line and the "No fixes or accepted findings yet." line that the ledgers carry.
6. Batch-01 Step 0 files written: `todo/batch-01.md`, `todo/batch-01-STATUS.md`, 5 x `brief.md`, `.security.txt`, `.qa.txt`, plus `index.qa.txt` and `final.brief.md`. Doc 08 section 10 records this.
7. Doc 08 section 5 defines `.security.txt`, `.qa.txt`, `.brief.md`, `final.brief.md`, `index.qa.txt`; `--dist-repo` vs `DIST_REPO` noted; integrity check now lists `../HelperCove.com-Download-Copy/dist/` and its `manifests/tools.json`.
8. The old tag tables in the 5 gopass-1 build reports are marked superseded by the `signs-1 refresh` section; the 5 gopass ledgers use the refreshed line numbers.
9. Doc 08: a batch is "same wave (CSP profiles may differ)".
10. Doc 08 section 10: homepage QA is Antigravity with `index.qa.txt`; templates get the router static shell check in the gate log.
11. Verdict value `CLEAN` added (doc 08, AUDIT_STRATEGY, Copilot instructions); Steps-line example uses OK/CLEAN; PASS only on the Step 9 row.
12. Steps 6 and 7 recheck rows and text now say "finder's harness" (Codex or Antigravity on a swapped page); Step 2, Step 7, Step 5 rows keep the swap note.
13. Step 8: PR notes live in `reports/review/batch-NN-pr.md`; the router copies P-findings into the ledger row, entry and Fix Log; FINAL reads that file.
14. AUDIT_STRATEGY builder model is `Freebuff Desktop (Claude)` (stage table and lineage badge); doc 08 section 2 records the owner's same-family sign-off choice (Freebuff builder, Sonnet lead, Opus sign-off; different sessions; Opus never edits source).
15. Copilot instructions: "Ten batch steps, 7-point rubric" (not 7-stage / 6-stage), Fix Log format points to AUDIT_STRATEGY section 5, and AUDIT_STRATEGY section 6 prompt says "7-Point Rubric".
16. AUDIT_STRATEGY section 6 prompt lists all roles and modes (SECURITY, DETERMINISTIC_GATE, PR_REVIEWER, FINAL_SIGNOFF; AUTOMATED, PR_REVIEW, SIGN_OFF).
17. `manifests/audit_log_schema.json`: `signers.final` is no longer required (the Step 5 QA draft can validate with `final_signoff: PENDING`); filled at Step 9.

Shared copies updated: `v1-site\docs\08-BATCH-5-PROCESS.md`, `v1-site\docs\AUDIT_STRATEGY.md`, `v1-site\.github\GitHub Copilot Code Review Instructions.md`.
Round 3 not run.

## Re-review: round 3 (2026-12-25)

Reviewer: Claude Code CLI, model `sonnet`, effort medium, read-only, 34 turns. Usage: 20 input + 86,060 cache write + 601,591 cache read tokens; 14,239 output. Scope: the whole pipeline after round 2 (docs, Copilot instructions, schema, the 14 ledgers, all batch-01 Step 0 files).

Verdict: **FAIL** (10 gaps; the pipeline could run, but four gaps would write wrong ledger numbers or stop a step).

What changed after round 3:
1. Doc 08 integrity rule: every old ledger line stays in the same order, except the `Current Snapshot`, `Next row:` and `No fixes or accepted findings yet.` lines, which are updated in place; only new rows, Fix Log rows and entries are added.
2. Doc 08 LEAD+FIX block and the 5 batch-01 briefs: Step 3 writes Entry #3 (REVIEWER) and Entry #4 (FIXER), Pass #3 and #4, continue from the last ledger row.
3. Doc 08 QA block and the 5 `<slug>.qa.txt` files: Step 5 writes Pass #6 / Entry #6 on a fresh ledger (after Step 4 gate #5); continue from the last row.
4. `todo/batch-01.md`: Codex high effort on the two P1 AI pages; effort line added.
5. Doc 08 Claude command: note to use `--effort medium` for P1 AI pages; the brief's "Model / effort" line is the source.
6. Low findings: doc 08 (3.1 and LEAD+FIX block), AUDIT_STRATEGY section 5 and the 5 briefs now require a Fix Log row (Accepted with reason, or Fixed if trivial).
7. Schema: `fix_log.round` accepts an integer or `pre`; doc 08 and AUDIT_STRATEGY say Round `pre` for pre-batch rows.
8. `<slug>.qa.txt` and doc 08 QA block list all required receipt fields (slug, name, version, csp_profile, models_used, signers, findings, big_5_tests, fallback_tests, sha256_dist, final_signoff PENDING, steps keys).
9. `final.brief.md`: date is today's date, not a fixed date.
10. High-risk ledgers (pdf-to-word, word-to-pdf, images-to-pdf, compress-pdf, merge-pdf, pdf-editor): the `Next row` line names Antigravity (swapped per doc 08 section 3).

Shared docs re-synced.
Round 4: see below.

## Re-review: round 4 (2026-12-25)

Reviewer: Claude Code CLI, model `sonnet`, effort medium, read-only, 28 turns. Usage: 20 input + 86,354 cache write + 582,351 cache read tokens; 13,455 output. Scope: confirm the 10 round-3 gaps and look for gaps that would block a batch-01 step, write a wrong record, or fail the receipt schema.

Verdict: **FAIL** (all 10 round-3 gaps confirmed closed; 5 smaller gaps found and folded in).

What changed after round 4:
1. Allowed values for the receipt fields added to doc 08 QA block and the 5 `<slug>.qa.txt` files (`big_5_tests`, `fallback_tests`, `step`/`round` integers or `pre`, `severity`, `status`, dates, empty `fix_log` = `[]`, `models_used`, `sha256_dist`).
2. New `scripts/validate_receipt.py` (stdlib only) validates a receipt against `manifests/audit_log_schema.json`. Doc 08 section 3/6: the router runs it after each Step 5 report and before Step 9 and appends the result to `batch-NN-gate.txt`; a failed receipt stops the batch.
3. Step 10: the router sets `10 Close OK` in each ledger Steps line and `steps.10_close` in each receipt (doc 08 Step 10 row; AUDIT_STRATEGY section 5).
4. Homepage QA finding fix path added to doc 08 section 10 and `todo/batch-01.md` (Freebuff subagent fix, logged in `index-qa.md` and the gate log, Antigravity rechecks in the same conversation, no ledger).
5. `todo/batch-01.md` names the template static shell check (command in doc 08 section 6); the Opus command in doc 08 section 6 now captures its JSON to `$TEMP` for the token log.

Shared docs re-synced.

## Re-review: round 5 (2026-12-25)

Reviewer: Claude Code CLI, model `sonnet`, effort medium, read-only, 17 turns. Usage: 12 input + 50,513 cache write + 250,919 cache read tokens; 5,283 output. Scope: confirm the 5 round-4 gaps closed and report only gaps that would block a batch-01 step, write a wrong audit record, or fail the receipt schema.

Verdict: **PASS**. No gaps. All 5 round-4 gaps are closed (allowed receipt values; `scripts/validate_receipt.py` and its router command lines; Step 10 close marks; homepage QA fix path; template static shell check and Opus JSON capture). The pipeline and batch-01 are clean and ready to start at Step 2.
