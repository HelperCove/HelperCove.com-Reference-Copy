# AUDIT REPORT — Fraction Calculator (`fraction-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-17` (plan `todo/batch-17.md`, status `todo/batch-17-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; CLEAN) → Claude Sonnet (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 2)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR Review by `n/a - owner skipped the Copilot review (PR #12; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 1 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `31,513 B raw / 10,204 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `a36512cedf30b0e96193c5f08f0a15971574a88454a3a2cdcbb08814e2dddd2d`
- **Last Updated:** `2026-12-27` (Step 9 FINAL_SIGNOFF / SIGN_OFF, Claude Opus)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-27 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-27 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #2 |
| 3 | 3 | 2026-12-27 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #3 |
| 3 | 4 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | Entry #4 |
| 5 | 5 | 2026-12-27 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | Entry #5 |
| 7 | 6 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-27 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-27 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #9 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 / S2-1 | Low | [SEC:parse-input] 382 | Negative-denominator check now uses DIGITS_RE (built from MAX_DIGITS) instead of a literal six-digit regex | Code read; logic unchanged for 1-6 digit negatives | 1 | Fixed |
| 2 | 3 | L3-2 | Low | [SEC:events-form] 888 | None: Escape reset kept as the HelperCove tool shortcut from the template | Code read | 1 | Accepted |
| 3 | 5 | L3-1 / S2-1 | Low | [SEC:parse-input] 382 | Confirmed DIGITS_RE negative-denominator check in code and via Playwright (-5 denominator) | Antigravity (Gemini) Playwright file:// re-verify | 1 | Fixed |
| 4 | 5 | L3-2 | Low | [SEC:events-form] 888 | Confirmed Escape reset behavior matches HelperCove shortcut; rationale agreed | Antigravity (Gemini) Playwright file:// re-verify | 1 | Accepted |
| 5 | 7 | L3-1 / S2-1 | Low | [SEC:parse-input] 382 | Confirmed named regex replaces literal digit limit; no source changes | Code inspection; 20 isolated Node checks with dependency stubs, limits 6 and 3 | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-27`)

**Action Taken:** Built `src/fraction-calculator.html` (v2.0.0, P0) from the live Fraction Calculator copy: Fraction A and B with optional whole, numerator and denominator; + − × ÷; mixed-number toggle; show-steps toggle; exact BigInt result reduced by GCD; simplified fraction, mixed number, decimal (6 places, half-up, ≈ when repeating); three worked steps; Copy summary; Reset. Wrote `reports/review/fraction-calculator-build.md`.

**Fixes:** none

**Findings:** none

**Rubric Findings:**
- CSP/0-Net: UNVERIFIED — P0 meta line copied exactly from template-master; file:// smoke showed 0 network requests; gate not run by the builder.
- Security: UNVERIFIED — Zone 3 parses each box with ASCII-digit regex + BigInt; DOM writes textContent only; no innerHTML, eval or storage.
- Big 5: UNVERIFIED — Node logic tests 51/51 pass (empty boxes, 7-digit values, letters, zero and negative denominators, division by zero).
- A11y/Theme: UNVERIFIED — label for every input, fieldset legends, role=alert error box, aria-live status; theme toggle and 320/768 px no-overflow checked in the file:// smoke only.
- Size: 49,145 B raw / 14,686 B gzip, 988 lines.
- Sync: UNVERIFIED — new file only; no shared files touched.
- Redesign: UNVERIFIED — Design B "Signs" shell from template-master, `hue-text`.

**Handoff Notes for Next Step:**
- Step 2 SECURITY (Codex): read the tag table in `reports/review/fraction-calculator-build.md`. `MAX_DIGITS`, `MAX_DEN`, `DECIMAL_PLACES`, `SCALE` and `DEBOUNCE_MS` are named constants; all user text is in `MSG`. Copy uses `navigator.clipboard` with a hidden-textarea fallback when the async API is missing or blocked.
- Intentional differences from the live copy: button and status ids follow the template shell (`run-btn`, `reset-btn`, `status-msg`, `copy-btn`); the answer line is `#resultMain`; the operator select sends ASCII values with math signs shown; a negative denominator in a division step is shown sign-normalized (e.g. `-3/2`).

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-27`)

**Action Taken:** Audited targeted SEC blocks and markup/sink matches; wrote `reports/review/fraction-calculator-security.md`. Exact P0 CSP matched; 14 isolated Node checks passed. No network requests or browser checks performed.

**Fixes:** none

**Findings:** S2-1 (Low, Open): `[SEC:parse-input]+382` duplicates MAX_DIGITS as a literal six-digit regex limit. Verdict: FAIL 1.

**Rubric Findings:**
- CSP/0-Net: UNVERIFIED — exact P0 meta verified statically; browser 0-network behavior not rerun.
- Security: FAIL — S2-1; bounded BigInt parsing, arithmetic, rounding, text-only DOM output, own-property lookup and clipboard paths reviewed; no network/storage or executable input sinks found.
- Big 5 / A11y/Theme / Size / Sync / Redesign: UNVERIFIED — targeted numeric checks and label/keyboard inspection only; no full gate or visual QA.

**Handoff Notes for Next Step:**
- Step 3: resolve S2-1 using MAX_DIGITS or a named reusable regex. Source unchanged.
- Build report tag table omits all 18 SEC anchors; repair its audit-scope mapping through the authorized Step 3 reporting workflow. Security audit used targeted SEC blocks and searches.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-27`)

**Action Taken:** Read Zone 3 and Zone 4 (lines 247-988) before the security report; wrote `reports/review/fraction-calculator-lead.md`. Design B markup/CSS not re-read.

**Fixes:** none

**Findings:** L3-1 (Low, line 382 literal six-digit regex), L3-2 (Low, Escape resets anywhere). No High or Medium.

**Rubric Findings:**
- Security: PASS — BigInt + ASCII regex, textContent only, no eval, storage or network found in code read.
- CSP/0-Net, Big 5, A11y/Theme, Size, Sync, Redesign: UNVERIFIED — not run in this step.

**Handoff Notes for Next Step:**
- Step 3 FIXER: merge S2-1 with L3-1.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

**Action Taken:** Merged the security report (S2-1 equals L3-1). Fixed L3-1 at line 382; accepted L3-2. Wrote `reports/review/fraction-calculator-fixes.md`. Tests and gate not run.

**Fixes:** Fix #1 (L3-1 / S2-1), Fix #2 (L3-2 accepted).

**Findings:** none open.

**Rubric Findings:**
- Security: PASS — S2-1 closed. Other columns UNVERIFIED.

**Handoff Notes for Next Step:**
- Step 4 gate: rerun logic and file:// checks for the line 382 change (negative denominator shows "must be greater than 0").
- Build report tag table omits the 18 SEC anchors; the builder report was not edited (brief forbids it). The anchors exist in the code (Grep `\[SEC:`).

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-27`)

**Action Taken:** Ran Playwright headless Chromium QA checks on `file://` `src/fraction-calculator.html` (Big 5 inputs, worked numbers, request/console/storage log, light/dark theme and keyboard at 320/768/1280 px, Design B shell). Verified Step 3 fixes and accepted findings. Wrote `reports/review/fraction-calculator-qa.md` and drafted `reports/fraction-calculator.json`.

**Fixes:** Confirmed Fix #1 (L3-1 / S2-1) and Fix #2 (L3-2 accepted).

**Findings:** none. Verdict: CLEAN.

**Rubric Findings:**
- CSP/0-Net: PASS — exact P0 CSP meta; 0 external requests, 0 console/page errors, 0 storage.
- Security: PASS — XSS input rejected safely; L3-1/S2-1 closed.
- Big 5: PASS — empty/zero/negative denominator, 7-digit, div-by-zero, max boundary (`999999/999999+1/999999=1 1/999999`), and worked numbers all passed.
- A11y/Theme: PASS — light/dark toggle (>18:1 contrast), 0 sideways scroll at 320/768/1280 px, Escape reset and Copy status verified.
- Size: PASS — `31,504 B raw / 10,194 B gzip` (per `batch-17-gate.txt` / `manifests/tools.json`).
- Sync: N/A — standalone P0 page.
- Redesign: PASS — Design B "Signs" (`body.tool.hue-text`, `[data-web-only]` hidden on `file://`, footer ledger link + 2 closed panels).

**Handoff Notes for Next Step:**
- Step 8 PR review: `reports/fraction-calculator.json` drafted with `final_signoff: PENDING`; Steps 6 and 7 are `n/a`.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

**Action Taken:** Round 1 recheck of S2-1 / L3-1 using Step 3 diff, fix notes and current [SEC:parse-input] lines 373–390. Appended security recheck report.

**Fixes:** none; S2-1 / L3-1 confirmed Fixed (Fix Log #5).

**Findings:** none open in rechecked scope. Verdict: CLEAN.

**Verification:** 20 isolated Node checks of actual toImproper passed using dependency stubs from previously reviewed contracts, at limits 6 and 3. Covered negative boundary, excessive digits, lone minus, zero, empty, exponent, Infinity, markup and valid maximum denominator. Alternate limit verifies the changed branch follows DIGITS_RE.

**Rubric Findings:** Security: PASS for the rechecked block only. Other columns UNVERIFIED; no full gate, browser/network or receipt validation run. This was a source fix, not receipt bookkeeping.

**Handoff Notes for Next Step:** Step 8 PR review. Source unchanged; S2-1 / L3-1 remains Fixed.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-27`)
- **Action Taken:** Pull request #12 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/12), head commit `cb13f1595254`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-17-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-27`)
- **Action Taken:** Read rubric rows, Fix Log, Entries #5-#8, `reports/review/batch-17-gate.txt` (206/206 passed, GATE EXIT 0, Step 8 line last), `reports/review/batch-17-pr.md`, report verdict lines, token log lines 519/532-535 and the receipt. No source read or edited.
- **Fixes:** none. Receipt `7_recheck` synced to the ledger Steps line (`CLEAN (round 1, S2-1)`); Lineage now lists the Step 7 Codex recheck.
- **Findings:** none. S2-1 / L3-1 (Low) Fixed and rechecked by Codex Step 7 (20 Node checks); L3-2 Accepted with reason agreed by Step 5 QA. No open High/Med. Rubric rows 1-7 verdicts come from Codex and Antigravity (Gemini), not the fixer (Claude Sonnet). Step 8 `n/a` (owner skipped Copilot; PR #12 CI passed) matches the PR report.
- **Rubric Findings:** CSP/0-Net PASS, Security PASS, Big 5 PASS, A11y/Theme PASS, Size PASS, Sync N/A, Redesign PASS. **Final: PASS.**
- **Handoff Notes for Next Step:** Step 10 Close.

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/fraction-calculator.json` `sha256_dist` `5f9ae099e997` -> `3c17970d0060`; reason: T53 L1 Escape guard in `src/fraction-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/fraction-calculator.json` `sha256_dist` `3c17970d0060` -> `a36512cedf30`; reason: master fix list changes in `src/fraction-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
