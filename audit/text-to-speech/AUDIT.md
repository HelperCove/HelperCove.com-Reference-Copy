# AUDIT REPORT — Text to Speech (`text-to-speech`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-25` (plan `todo/batch-25.md`, status `todo/batch-25-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 REVIEWER + FIXER; FIXED 3)` → `Codex (QA fallback; Antigravity quota) (Step 5 TESTER / RE_VERIFY; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 1)` → PR + CI: `n/a - no PR review; PR #21 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 1 · 3 Lead+Fix FIXED 3 · 4 Gate OK · 5 QA CLEAN (Q5-1 round 2) · 6 QA Recheck CLEAN (round 2; Chromium 7/7) · 7 Recheck CLEAN (security round 2) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `37,503 B raw / 11,816 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `b94876371e092c5cac114de243fb7c07f4a241132cc7ea9d0ab308fa8f021e95`
- **Last Updated:** `2026-12-28`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-28 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-28 | SECURITY | BLIND_AUDIT | Codex | FAIL | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #2 |
| 3 | 3 | 2026-12-28 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #3 |
| 3 | 4 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 3 | Entry #4 |
| 5 | 5 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | PASS | FAIL | PASS | PASS | UNVERIFIED | UNVERIFIED | PASS | FAIL 1 | Entry #5 |
| 7 | 6 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #6 |
| 6 | 7 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | Entry #7 |
| 7 | 8 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #8 |
| 6 | 9 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #9 |
| 6 | 10 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #10 |
| 8 | 11 | 2026-12-28 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #11 |
| 9 | 12 | 2026-12-28 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | UNVERIFIED | PASS | PASS | Entry #12 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | High | [SEC:voices]+605; [SEC:speak]+703-707 | Only localService voices listed; speakChunk fails closed with MSG.NO_LOCAL, no default fallback | Static read of edited blocks | 1 | Fixed |
| 2 | 3 | L3-1 | Low | [SEC:speak]+713 | Status set before speakChunk in onend | Static read | 1 | Fixed |
| 3 | 3 | L3-2 | Low | [SEC:voices]+628 | None: rare voice index shift after late voiceschanged; local check still enforced | Static read | 1 | Accepted |
| 4 | 5 | S2-1 | High | [SEC:voices]+605; [SEC:speak]+703-707 | Reopened as Q5-1: empty selection coerces to voice index 0; local-only privacy checks pass but missing-selection fail-closed requirement remains incomplete | Chromium mocked speech: empty select value still calls speak with first local voice | 1 | Reopened |
| 5 | 5 | L3-1 | Low | [SEC:speak]+715-716 | Confirmed status precedes next chunk; thrown speak error remains visible | Chromium mocked onend then speak throw preserves MSG.START_ERROR | 1 | Fixed |
| 6 | 5 | L3-2 | Low | [SEC:voices]+628 | Accepted: rare late voice reorder; every offered voice remains local and Stop/Play recovers | Static voice rebuild plus mocked local-only filtering; reason agreed | 1 | Accepted |
| 7 | 7 | S2-1 (Q5-1) | Med | [SEC:voices]+606; [SEC:speak]+703-707 | Local-only and assignment guards confirmed; empty selection still becomes index 0, so missing-selection fail-closed requirement remains incomplete | Static changed-block review plus 6 Node branch-reproduction checks; no native speech | 1 | Reopened |
| 8 | 6 | S2-1 (Q5-1) | Med | [SEC:speak]+703-705 | Voice value must match /^\d+$/ before lookup; empty or invalid selection gives no voice and MSG.NO_LOCAL, no speak call | Static read of edited block (no browser run) | 2 | Fixed |
| 9 | 7 | S2-1 (Q5-1) | Med | [SEC:speak]+703-708 | Confirmed nonempty digit selection gate blocks empty/invalid indices before speech; local voice and assignment guards retained | 13 Node checks executing extracted current speakChunk with mocked speech and controls | 2 | Fixed |
| 10 | 6 | Q5-1 (S2-1) | Med | [SEC:speak]+703-705 | Digit-only selection gate present; browser recheck blocked by Chromium spawn EPERM | Codex (QA fallback; Antigravity quota); static changed-block inspection only, browser launch failed | 1 | Reopened |
| 11 | 6 | Q5-1 (S2-1) | Med | [SEC:speak]+703-705 | Verified digit-only selection gate; empty/invalid indices return MSG.NO_LOCAL with zero speak calls; valid local index speaks once | Codex (QA fallback; Antigravity quota); Playwright Chromium, 7/7 focused browser cases | 2 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (2026-12-28)
- **Action Taken:** Built `src/text-to-speech.html` (1101 lines, P2 CSP, Design B Signs, `hue-text`) from the live copy in `v1-site\TextToSpeech`: device voices (`speechSynthesis`), voice pick, speed 0.5-2x, pitch 0-2, chunking (180 chars), Play/Pause/Resume/Stop state machine, counters, Copy script, Save `.txt`, in-memory snippets (50 cap), messages, theme, web-only hiding. No audio download (live tool is Stage 1 only). Build report: `reports/review/text-to-speech-build.md`. Self-check: `node --check` exit 0; pure-logic Node tests PASS; no innerHTML/eval/storage/external resources; all `$()` ids exist; details closed.
- **Fixes:** none
- **Findings:** none
- **Rubric Findings:** CSP/0-Net UNVERIFIED (not run in a live browser); Security UNVERIFIED; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED (static shape matches template-master).
- **Handoff Notes for Next Step:** Read the tag table in `reports/review/text-to-speech-build.md` for the blocks to audit. Known limits for review: snippets are in memory only (v2 forbids storage; live tool used localStorage); audio download stays unavailable; no live browser run in the sandbox. Focus: speechSynthesis handling, chunking, Blob/clipboard blocks, message text in MSG.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (2026-12-28)
- **Action Taken:** Static security audit of tagged logic/controller blocks and CSP/sink searches; no network requests or browser speech executed. P2 CSP matches the supplied profile, but speech voice selection does not enforce local service.
- **Fixes:** none
- **Findings:** S2-1 (High): [SEC:voices]+605-609 and [SEC:speak]+701-705,730 accept remote voices and permit browser-default fallback; submitted text may leave the device. Report: `reports/review/text-to-speech-security.md`.
- **Rubric Findings:** CSP/0-Net FAIL; Security FAIL; remaining rubric columns UNVERIFIED. DOM output uses textContent/createElement; no executable HTML, eval, storage, prototype mutation or direct network sinks found. Input caps, finite rate/pitch clamps, bounded chunks/snippets and local text export reviewed. Live speech behavior unverified.
- **Handoff Notes for Next Step:** Step 3: independently review, then address S2-1 by allowing only localService === true voices and failing closed when selection or assignment cannot ensure a local voice. The build tag table names only 7 of 21 anchors; the anchor search supplied remaining block boundaries. Audio download is intentionally unavailable; text export only.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (2026-12-28)
- **Action Taken:** Blind static review of Zone 3 and Zone 4 (lines 260-1101) plus CSP/markup greps; wrote `reports/review/text-to-speech-lead.md` before opening the security report. 21 anchors match the page; tag table lines are correct but list 7 of 21.
- **Fixes:** none in this entry
- **Findings:** L3-1 (Low) [SEC:speak]+713 status overwritten if speak throws; L3-2 (Low) [SEC:voices]+628 voice index by position after late voiceschanged.
- **Rubric Findings:** all columns UNVERIFIED (no browser, contrast or viewport run). No sinks, storage or network found.
- **Handoff Notes for Next Step:** Fixer to merge S2-1 from the security report.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (2026-12-28)
- **Action Taken:** Merged S2-1 and fixed it in `src/text-to-speech.html`: voices filtered to `localService === true`; `speakChunk` fails closed with `MSG.NO_LOCAL` on a missing, non-local or unassignable voice; NO_VOICES text updated. Fixed L3-1; accepted L3-2. Details in `reports/review/text-to-speech-fixes.md`.
- **Fixes:** S2-1 Fixed, L3-1 Fixed, L3-2 Accepted (Fix Log rows 1-3).
- **Findings:** none new
- **Rubric Findings:** all columns UNVERIFIED: edits checked by reading only; `node --check` and live speech not run in this step.
- **Handoff Notes for Next Step:** Gate and QA: run `node --check` on the inline script, confirm the voice list shows only local voices, and that Play with no local voice shows the NO_VOICES message. Line numbers in the Fix Log are post-edit (about +1 after line 282).

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (2026-12-28)
- **Action Taken:** Focused Chromium QA on source over loopback and file://; retained gate results without rerunning the suite. Report: `reports/review/text-to-speech-qa.md`; draft receipt: `reports/text-to-speech.json`.
- **Fixes:** L3-1 confirmed Fixed; L3-2 Accepted with reason agreed; S2-1 Reopened as Q5-1 (Fix Log rows 4-6). No source changes.
- **Findings:** Q5-1 (Med), [SEC:speak]+703: an invalid select value becomes empty, Number("") becomes 0, and Play speaks the first local voice instead of MSG.NO_LOCAL. Local-only privacy holds, but the missing-selection branch required by S2-1 remains incomplete. Validate a nonempty selected option/index before lookup; recheck no speak call on missing selection.
- **Rubric Findings:** 1 CSP/0-Net PASS (document loads only, zero extra requests/errors); 2 Security FAIL (Q5-1); 3 Big 5 PASS (empty, normal, 10000, 10001, hostile/Unicode); 4 A11y/Theme PASS (keyboard and both themes at 320/768/1280; visible text contrast >=4.5); 5 Size UNVERIFIED (expected dist file absent); 6 Sync UNVERIFIED (dist comparison unavailable); 7 Redesign PASS (Design B shell, hue-text, keep/prose/footer, closed panels). Native local playback started; audible completion unverified. Offline/missing API/empty or remote-only voice/assignment throw and mismatch fallbacks passed; empty-selection fallback failed.
- **Handoff Notes for Next Step:** Step 6 fix Q5-1 in [SEC:speak], then Step 7 recheck. Receipt counts three unique original findings; Q5-1 reopens S2-1 rather than adding a duplicate. Dist size/sync require the actual built artifact. Anti-slop detector unavailable locally; no package fetch allowed, so Design B is a manual/computed-style check. Test scripts were stored in system temp and removed; no commit/push/deploy.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (2026-12-28)
- **Action Taken:** Round 1 focused recheck of S2-1/Q5-1. Read Step 3 source diff first, fixes tail and ledger tail; inspected only the fixed voices and speech blocks. Six Node branch-reproduction checks confirmed local acceptance, remote rejection, assignment throw/mismatch rejection, out-of-range rejection and the empty-selection defect. No browser/native speech or network requests; no test files created.
- **Fixes:** none; Fix Log row 7 records S2-1/Q5-1 as Reopened.
- **Findings:** Q5-1 remains open: [SEC:speak]+703 converts an empty voice selection with Number("") to index 0 and reaches synth.speak with the first local voice. The Step 3 fix prevents remote/default-service use but does not reject a missing selection. No Step 6 fix or receipt-only round was present in the supplied fixes tail.
- **Rubric Findings:** Security FAIL; other columns UNVERIFIED in this focused recheck. Verdict FAIL 1. Earlier QA evidence is retained without rerunning unrelated checks.
- **Handoff Notes for Next Step:** Step 6 must validate a nonempty selected option/index before lookup, then Step 7 round 2 must confirm empty selection causes MSG.NO_LOCAL and zero speak calls. Source and receipt unchanged. Security report appended; Last Updated remains 2026-12-28 (current date).

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (2026-12-28)
- **Action Taken:** Fixed Q5-1 (reopened S2-1) in `src/text-to-speech.html` [SEC:speak]+703-705: the voice select value is used only if it is a nonempty digit string; otherwise no voice is found and `speakChunk` ends with `MSG.NO_LOCAL` before any speak call. No other edits.
- **Fixes:** S2-1/Q5-1 Fixed (Fix Log row 8). Static read only; no browser or `node --check` run.
- **Findings:** none new
- **Rubric Findings:** all columns UNVERIFIED in this step.
- **Handoff Notes for Next Step:** Step 7 round 2: confirm empty selection gives MSG.NO_LOCAL with zero speak calls, and valid index still speaks. Line numbers after 704 shift by +1.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (2026-12-28)
- **Action Taken:** Round 2 focused recheck of S2-1/Q5-1 after Step 6. Read the requested Step 3 diff first, latest fixes tail and ledger tail; inspected only current [SEC:speak] lines 698-736. Executed the extracted current function in Node with mocked speech/controls: 13 checks passed, including empty, whitespace, negative, fractional, alphabetic, out-of-range, Infinity and exponent selections; missing/remote voices; assignment throw/mismatch; valid local index.
- **Fixes:** none by reviewer; S2-1/Q5-1 verified Fixed (Fix Log row 9).
- **Findings:** none open in rechecked security scope. Empty selection returns MSG.NO_LOCAL with zero speak calls; valid local index speaks exactly once.
- **Rubric Findings:** Security PASS for this focused recheck; verdict CLEAN. Other columns UNVERIFIED in this step; earlier QA evidence retained. No browser/native speech, network requests or receipt validator run (source security fix, not receipt-only bookkeeping).
- **Handoff Notes for Next Step:** Proceed to Step 8 PR + CI; existing artifact size/sync limitations from QA remain outside this security recheck. Source and receipt unchanged; no test files created. Last Updated remains 2026-12-28 (current date).


### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (2026-12-28)
- **Action Taken:** Focused round 1 recheck of Q5-1/S2-1 using supplied diff and current speech block. Retried Playwright Chromium launch; browserType.launch failed with spawn EPERM before page navigation. No browser cases executed; no launch loop.
- **Fixes:** Q5-1/S2-1 remains Reopened pending browser verification (Fix Log row 10). No source edits.
- **Findings:** One QA environment blocker: Chromium cannot launch. The current digit-only gate statically rejects empty/invalid values before voice lookup, but runtime confirmation is blocked.
- **Rubric Findings:** All columns UNVERIFIED in this focused recheck; earlier evidence retained. Verdict FAIL 1 for the environment blocker.
- **Handoff Notes for Next Step:** Freebuff must restore Chromium process launch, then rerun empty/invalid selection (MSG.NO_LOCAL and zero speak calls) and valid local selection. Native speech unverified. No commit/push; no test script files created.


### Entry #10 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (2026-12-28)
- **Action Taken:** Round 2 focused Q5-1/S2-1 recheck of supplied diff and current speech block. Playwright Chromium launched successfully without the prior spawn EPERM. Loaded the actual source page via file:// with mocked speech API and one local voice; exercised Play through the DOM.
- **Fixes:** Q5-1/S2-1 verified Fixed (Fix Log row 11). Empty, alphabetic, whitespace, negative, fractional and out-of-range selections each showed the exact MSG.NO_LOCAL text and made zero speak calls. Valid local index 0 made exactly one speak call using QA Local. Seven of seven cases passed.
- **Findings:** None open in this focused recheck; prior Chromium launch blocker resolved.
- **Rubric Findings:** Security PASS for Q5-1 only; other columns UNVERIFIED in this pass. Earlier evidence retained; unrelated tests not rerun. Verdict CLEAN. Mocked browser speech verifies control flow; native audio was not tested.
- **Handoff Notes for Next Step:** Continue PR + CI; existing artifact size/sync limitations remain outside scope. Receipt validator passed. Source unchanged; system-temp test script deleted; no commit/push.

### Entry #11 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-28`)
- **Action Taken:** Pull request #21 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/21), head commit `4450e054886d`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-25-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #12 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-28`)
- **Action Taken:** Read the rubric rows, Fix Log, Entries #8-#11, `reports/review/batch-25-pr.md` (PR #21, CI build-and-verify SUCCESS, Verdict n/a), `reports/review/batch-25-gate.txt` (latest run, GATE EXIT 0; text-to-speech P2 raw 37503 B, sha `3248561d3c38`), token log and the receipt. No source read or edited.
- **Checks:** S2-1/Q5-1 (High at Step 2, Med from Step 7) Fixed: local-only voices plus digit-only selection gate, verified by Codex security round 2 (13 Node checks) and QA round 2 (Chromium 7/7). L3-1 Low Fixed; L3-2 Low Accepted with reason. Every row 1-7 verdict comes from Codex, not the fixer (Claude Sonnet). No open High/Med. Step 8 row present; `8 PR n/a` matches the PR report. Receipt sha matches the gate; Size PASS from the gate (37.5 KB).
- **Findings:** none blocking. Advisory: Sync UNVERIFIED; speech checks used a mocked speech API, native audio not tested.
- **Verdict:** PASS.
- **Handoff Notes for Next Step:** Step 10 close.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/text-to-speech.json` `sha256_dist` `02a09dedf448` -> `b94876371e09`; reason: master fix list changes in `src/text-to-speech.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
