# AUDIT REPORT — Topsoil Calculator (`topsoil-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-28` (plan `todo/batch-28.md`, status `todo/batch-28-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 2)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR + CI: `n/a - no PR review; PR #1 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `35,532 B raw / 10,957 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `7f770c722196b4ba4bf053ff50d887aff990f0f53ef11a39ba257a37632eaebc`
- **Last Updated:** `2026-12-30`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-29 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-29 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #2 |
| 3 | 3 | 2026-12-29 | REVIEWER | BLIND_AUDIT | Claude Sonnet | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #3 |
| 3 | 4 | 2026-12-29 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | Entry #4 |
| 5 | 5 | 2026-12-29 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | Entry #5 |
| 7 | 6 | 2026-12-29 | SECURITY | RE_VERIFY | Codex | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-30 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-30 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #9 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 / S2-1 | Med | [SEC:constants]+310; head line 26 | `<title>` set to the spec SEO title `Topsoil Calculator — Cubic Yards, Feet & Bags`. | Grep of line 26 after the edit; no other line changed. | 1 | Fixed |
| 2 | 3 | S2-2 / L3-2 | Low | build report tag table line 24 | No page change. The 18 `[SEC:]` anchors are present and unique in the page (Grep); the builder report is not edited. | Grep of the literal `[SEC:` text. | 1 | Accepted |
| 3 | 5 | L3-1 / S2-1 | Med | [SEC:constants]+310; head line 26 | Confirmed `<title>` equals `Topsoil Calculator — Cubic Yards, Feet & Bags` in source and live DOM. | Antigravity (Gemini) Playwright DOM check. | 1 | Fixed |
| 4 | 5 | S2-2 / L3-2 | Low | build report tag table line 24 | Agreed with Step 3 acceptance: docs-only gap in builder report; all 18 `[SEC:]` anchors exist in source. | Antigravity (Gemini) Step 5 QA review. | 1 | Accepted |
| 5 | 7 | S2-1 / L3-1 | Med | [SEC:constants]+310; head line 26 | Rechecked exact spec SEO title in the changed head block; no source edit. | Codex exact-string assertion on source line 26; adjacent P0 CSP assertion. | 1 | Fixed |
| 6 | 7 | S2-2 / L3-2 | Low | build report tag table line 24 | Reconfirmed Step 3 acceptance of documentation-only anchor-map gap; no source change for this finding. | Codex round 1 fixes tail and Step 3 diff; prior anchor evidence retained. | 1 | Accepted |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-29`)
- **Action Taken:** Built `src/topsoil-calculator.html` (1,042 lines; 56,418 bytes raw / 16,133 bytes gzip) from the build spec `C:\WEBSITES\_team\specs\build\topsoil-calculator.md` (no live copy) and the v2 template. Records the full representation: units toggle (imperial/metric), bed shape (rectangle/circle), dimensions, depth, optional bag volume, outputs in ft³ / cu yd / m³ / litres and bags, formula line, Copy summary and Reset, all P0 offline. Build report: `reports/review/topsoil-calculator-build.md`.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** All rubric columns UNVERIFIED in this step (gate and browser QA not run here). Node logic check of Zone 3 passed 70/70 (10 spec test cases, boundaries, parsing, rounding, formula and summary text); Playwright Chromium smoke on `file://` passed 58/58 (defaults, calculate, bags, metric 6 × 4 m, circle 6 m, invalid inputs, reset, switches, theme, copy click, 320/768/1280 no sideways scroll, zero console errors, zero requests). Static check passed (exact P0 CSP meta, 18 `[SEC:]` anchors, 35 named functions with JSDoc, textContent only, no innerHTML/eval/storage/network).
- **Handoff Notes:** Step 2 security: check the strict decimal regex + 24-char cap in `parseNumber` (exponents, commas, hex, Unicode digits rejected), the inclusive range checks per unit, bag volume checked only when bags are on, the `EPSILON` ceiling in `computeTopsoil`, the circle branch ignoring hidden length/width fields, and the clipboard write + textarea fallback (`copyText` / `legacyCopy`). Decision for review: `body class="tool hue-home"` and `index.html#home` link (the generated prompt said `hue-text`, which has no section in `index.html`).

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-29`)
- **Action Taken:** Audited the source against the build spec using SEC anchor blocks and targeted markup/sink searches. Report: `reports/review/topsoil-calculator-security.md`. Verdict: FAIL 2.
- **Fixes:** none.
- **Findings:** S2-1 (Med): spec SEO title mismatch at source line 26. S2-2 (Low): build tag table omits all 18 SEC anchors and block ranges.
- **Rubric Findings:** Exact P0 CSP and static no-network/storage/injection scan passed. Node in-memory checks passed all 10 spec cases, malformed inputs, range rejection and half-up rounding. Labels/ARIA, keyboard handlers and safe DOM/clipboard paths reviewed statically; browser interaction, visual checks, size and sync remain UNVERIFIED.
- **Handoff Notes for Next Step:** Step 3 must perform its blind lead audit before reading the security report, then resolve S2-1 and disposition S2-2. Preserve the builder report; provide the missing anchor map in an authorized handoff. No source edits in Step 2.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-29`)
- **Action Taken:** Blind lead review against the spec before opening the security report. Report: `reports/review/topsoil-calculator-lead.md`.
- **Fixes:** none in this entry.
- **Findings:** L3-1 (Med): `<title>` differs from the spec SEO title (same as S2-1). L3-2 (Low): tag table lists no `[SEC:]` anchors; all 18 are present in the page.
- **Rubric Findings:** Formulas, constants, limits, MSG texts, bag ceiling, rounding, FAQs and prose match the spec; cases 1-10 follow by hand from the code. P0 CSP exact; no injection sinks, storage or network. Design B contrast, 320/768/1280 px and saved-copy behaviour were not run here.
- **Handoff Notes for Next Step:** Same entry's fixer pass applies L3-1.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-29`)
- **Action Taken:** Read the security report and merged: S2-1 = L3-1, S2-2 = L3-2. Edited only line 26 of `src/topsoil-calculator.html`. Fix report: `reports/review/topsoil-calculator-fixes.md`.
- **Fixes:** Fix #1 (title set to the spec text). Fix #2 accepted (no page change).
- **Findings:** none new.
- **Rubric Findings:** No change to code, ids or hooks. Gate, QA, size, sync and Design B visuals remain UNVERIFIED.
- **Handoff Notes for Next Step:** Step 4 gate: the page title changed to `Topsoil Calculator — Cubic Yards, Feet & Bags`; if a gate check expects the `HelperCove (Private, Offline)` suffix, report it rather than reverting.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-29`)
- **Action Taken:** Verified prior fixes and ran targeted Playwright QA on `file://` plus `python -I scripts/build_and_stamp.py --verify`. Drafted `reports/topsoil-calculator.json` and wrote `reports/review/topsoil-calculator-qa.md`. Verdict: CLEAN.
- **Fixes:** none (verified Fix #1 closed; agreed with Fix #2 acceptance).
- **Findings:** none.
- **Rubric Findings:** All 7 rubric columns PASS: P0 CSP + 0 network/console/storage; Big 5 (empty, `0`, `1e9`, XSS, `file://` `[data-web-only]` hidden) and all 10 spec test cases pass; theme toggle, Enter/Escape keyboard, 320/768/1280 px no sideways scroll pass; Design B shell, `hue-home`, SEO title/description, FAQs 1–3 and 10% settle note pass; size 35,532 B raw / 10,957 B gzip; `build_and_stamp.py --verify` OK and `sha256_dist` matches `manifests/tools.json`.
- **Handoff Notes for Next Step:** Ready for Step 8 PR review and Step 9 final sign-off. No blockers.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-29`)
- **Action Taken:** Round 1 targeted recheck of Step 3 fixes; read the source diff first, then the fixes tail. Rechecked only source head lines 24–27. Verdict: CLEAN.
- **Fixes:** none; S2-1 / L3-1 reverified Fixed; S2-2 / L3-2 remains Accepted.
- **Findings:** No new findings. S2-1 exact spec title verified at source line 26. S2-2 remains a documentation-only gap; no source change, prior 18-anchor evidence retained.
- **Rubric Findings:** Exact-string assertions passed for the corrected title and adjacent exact P0 CSP. Security recheck CLEAN; other rubric checks were not rerun and remain UNVERIFIED for this pass. No RECEIPT-n finding present; receipt validation was not applicable to this recheck.
- **Handoff Notes for Next Step:** Proceed to Step 8 PR review. No open security blocker; preserve the accepted documentation finding and earlier audit records.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-30`)
- **Action Taken:** Pull request #1 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/1), head commit `3ef6e64dbd49`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-28-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-30`)
- **Action Taken:** Read the brief, rubric and Fix Log rows, the entry tails, the security (round 1 recheck CLEAN), lead, fixes and QA verdicts, `batch-28-gate.txt` (latest run, 314 passed, GATE EXIT 0, sha `200ea7fc4637` matches the snapshot and receipt), `token-log.tsv` lines and `batch-28-pr.md` (PR #1, CI build-and-verify SUCCESS, Verdict `n/a`). No source read or edited.
- **Fixes:** none
- **Findings:** none. S2-1/L3-1 Fixed (spec SEO title) and rechecked by Antigravity (Gemini) and Codex, which did not fix the page; S2-2/L3-2 Accepted with a reason. No open High/Med, no process breach. Receipt step 7 synced to the ledger Steps line; Step 8 mark `n/a` matches the PR report.
- **Verdict:** PASS
- **Handoff Notes for Next Step:** Step 10 close (runner).

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/topsoil-calculator.json` `sha256_dist` `200ea7fc4637` -> `7aed3c77caa9`; reason: T53 L1 Escape guard in `src/topsoil-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/topsoil-calculator.json` `sha256_dist` `7aed3c77caa9` -> `7f770c722196`; reason: master fix list changes in `src/topsoil-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
