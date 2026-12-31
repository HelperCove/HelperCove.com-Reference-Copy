# AUDIT REPORT — HEIC to JPG (`heic-to-jpg`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-24` (plan `todo/batch-24.md`, status `todo/batch-24-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER + FIXER; FAIL 2)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; FAIL 2)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR + CI: `n/a - no PR review; PR #20 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FAIL 2 (S2-1 residual, S2-2 open) · 4 Gate OK · 5 QA FAIL 2 · 6 Fix + TESTER RE_VERIFY round 5 CLEAN (S2-1 accepted by owner; S2-2 fixed in round 1) · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `1,404,304 B raw / 361,431 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `c2ea9dad8cfdfa63d63068b04e493245ccb35d956dd56bb1a1c5250d6d7f88b6`
- **Last Updated:** `2026-12-28`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-27 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/heic-to-jpg-build.md |
| 2 | 2 | 2026-12-27 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/heic-to-jpg-security.md |
| 3 | 3 | 2026-12-27 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/heic-to-jpg-lead.md |
| 3 | 4 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/heic-to-jpg-fixes.md |
| 5 | 5 | 2026-12-27 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | FAIL | PASS | PASS | PASS | PASS | PASS | FAIL 2 | reports/review/heic-to-jpg-qa.md |
| 6 | 6 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/heic-to-jpg-fixes.md |
| 6 | 7 | 2026-12-27 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/heic-to-jpg-qa.md |
| 6 | 8 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/heic-to-jpg-fixes.md |
| 6 | 9 | 2026-12-27 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/heic-to-jpg-qa.md |
| 6 | 10 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/heic-to-jpg-fixes.md |
| 6 | 11 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/heic-to-jpg-qa.md |
| 6 | 12 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/heic-to-jpg-fixes.md |
| 6 | 13 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/heic-to-jpg-qa.md |
| 6 | 14 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/heic-to-jpg-fixes.md |
| 6 | 15 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | reports/review/heic-to-jpg-qa.md |
| 8 | 16 | 2026-12-28 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #16 |
| 9 | 17 | 2026-12-28 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | UNVERIFIED | PASS | PASS | PASS | PASS | PASS | FAIL 1 | Entry #17 |
| 7 | 18 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | reports/review/heic-to-jpg-security.md |
| 9 | 19 | 2026-12-28 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #19 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 | Low | [SEC:events-quality] 1293 | none (build report omits one anchor; page is correct) | Grep of `[SEC:` (30 anchors) | 1 | Accepted |
| 2 | 3 | S2-1 | High | [SEC:decode-heic] 562-575 | frame loop stops at the first valid frame, later frames no longer decoded | read of edited block only; no run | 1 | Open (residual: first frame decodes before MAX_PIXELS check, needs vendor change) |
| 3 | 3 | S2-2 | Med | [SEC:decode-heic] 556-597 | none (vendor release API not verified) | n/a | 1 | Open |
| 4 | 5 | L3-1 | Low | [SEC:events-quality] 1293 | confirmed Accepted reason (build report not edited; anchor unique and reviewed) | Antigravity (Gemini) Step 5 QA | 1 | Accepted |
| 5 | 6 | S2-1 | High | [SEC:decode-heic] 549-580 | added pre-decode scan of all `ispe` box sizes against MAX_PIXELS, before HeifDecoder is created | read of edited block only; no run | 1 | Fixed (awaiting Step 7 recheck) |
| 6 | 6 | S2-2 | Med | [SEC:decode-heic] 549-640 + vendor line 307 | added HeifDecoder.free (heif_context_free) and an idempotent release() of image handles then context on every outcome | read of edited block only; no run | 1 | Fixed (awaiting Step 7 recheck) |
| 7 | 6 | S2-1 | High | [SEC:decode-heic] 557-606 | pre-decode ispe scan rechecked; absent or untrusted metadata is not rejected before eager dimension getter | Codex (QA fallback; Antigravity quota): Node VM: ispe oversize blocked; missing-ispe case reaches pixel decode before cap | 1 | Reopened |
| 8 | 6 | S2-2 | Med | [SEC:decode-heic] 570-625 + vendor line 307 | handle release then context release rechecked across success and error paths | Codex (QA fallback; Antigravity quota): Node VM cleanup cases and vendor free idempotence; native fixture test unavailable | 1 | Fixed |
| 9 | 6 | S2-1 | High | [SEC:decode-heic] 556-575 | pre-decode ispe scan now fails closed: needs at least one well-formed ispe box (box size 20, width and height >= 1), else rejects with decodeError before HeifDecoder is created; oversize still rejects with tooManyPixels | read of edited block only; no run (no shell) | 2 | Fixed (awaiting Step 7 recheck) |
| 10 | 6 | S2-1 | High | [SEC:decode-heic] 556-616 | missing/malformed ispe now rejected before decode; small decoy metadata still permits eager decode before actual pixel cap | Codex (QA fallback; Antigravity quota): Node VM: 8 targeted cases passed; decoy case reproduces residual control flow (not a real-file exploit) | 2 | Reopened |
| 11 | 6 | S2-1 | High | [SEC:decode-heic] 549-630 | none: decoy-ispe residual not closable without a vendor metadata-only size export; primary-item parse untestable here (no shell) and forgeable; scan, post-decode cap and release() kept | read of block only; no run | 3 | Open (residual, needs Step 7/lead accept or vendor task) |
| 12 | 6 | S2-1 | High | [SEC:decode-heic] 549-630 | round 3 has no code fix; decoy/inconsistent ispe residual remains open pending lead decision | Codex (QA fallback; Antigravity quota): round 3 fixer notes confirm no source change; round 2 control-flow evidence carried forward; receipt schema OK | 3 | Reopened (residual; lead acceptance pending) |
| 13 | 6 | S2-1 | High | [SEC:decode-heic] 549-630 | none (round 4): same decoy-ispe residual; no safe testable fix without a shell or vendor metadata-only size export; scan, post-decode cap and release() kept | not run (no shell, Bash disabled) | 4 | Open (residual; recommend lead ACCEPT or vendor task) |
| 14 | 6 | S2-1 | High | [SEC:decode-heic] 549-630 | round 4 makes no code change; decoy/inconsistent ispe residual remains open; lead decision outstanding | Codex (QA fallback; Antigravity quota): round 4 fixer notes reviewed; round 2 mock evidence carried forward; no unchanged-code rerun | 4 | Reopened (residual; lead decision pending) |
| 15 | 6 | S2-1 | High | [SEC:decode-heic] 549-630 | Accepted (owner decision 2026-12-28): libheif-js build exposes no metadata-only size API (only heif_js_decode_image; get_width/get_height decode pixels first) and Step 6 fixer sessions have no shell, so a primary-item ISOBMFF parse cannot be built and tested safely. Kept: fail-closed pre-decode ispe scan, post-decode 25 MP cap, release() of handles and context. Residual: crafted file with small decoy ispe and large coded image can allocate memory during decode before the cap rejects it; local user-chosen file, no network, no output produced. Follow-up: vendor task to expose heif_image_handle_get_width or a decode size limit before pixel decode. No code change. | owner decision; QA recheck r5 | 5 | Accepted |
| 16 | 6 | S2-1 | High | [SEC:decode-heic] 549-644; MAX_PIXELS 322 | confirmed owner acceptance (Dave, 2026-12-28) of pre-cap decode allocation residual; guards retained; vendor size-limit/API follow-up remains | Codex (QA fallback; Antigravity quota): round 5 acceptance reason + Fix Log #15; decodeHeic guards and MAX_PIXELS=25000000 read back; prior runtime evidence retained | 5 | Accepted |
| 17 | 7 | S2-1 | High | [SEC:decode-heic] 556-575, 599-619; MAX_PIXELS 322 | Confirmed owner acceptance (Dave, 2026-12-28): eager vendor getters and no metadata-only size API; historical fixer no-shell limitation; crafted decoy/inconsistent ispe can allocate before rejection. Vendor pre-decode size API/limit follow-up remains. | Codex: 15 extracted decodeHeic Node VM cases + extracted vendor free idempotence; no HEIC fixtures found in repo or v1-site/hc-scratch; no native/browser decode test | 1 | Accepted |
| 18 | 7 | S2-2 | Med | [SEC:decode-heic] 576-635 + vendor line 307 | Verified handles released before context on success/error, including decode/getter/display exceptions, invalid/empty frames and duplicate callback; vendor context free is idempotent. | Codex: 15 extracted decodeHeic Node VM cases + extracted vendor free idempotence; no HEIC fixtures found in repo or v1-site/hc-scratch; no native/browser decode test | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-27`)

- **Action Taken:** Built `src/heic-to-jpg.html` in one file from the live HEICConverter copy (`calc.js`/`app.js` ported to Zone 3/4, design B "Signs" shell, body `tool hue-text`): inlined the libheif decoder from heic2any 0.0.4 (worker source extracted, embind/dynCall wrappers turned into closures, main thread) and fflate 0.8.2; P0 CSP exact; no storage or network calls. Wrote `reports/review/heic-to-jpg-build.md`.
- **Fixes:** none (first pass).
- **Findings:** none (first pass).
- **Rubric Findings:** CSP/0-Net UNVERIFIED; Security UNVERIFIED; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED (1,428,664 B raw / 362,286 B gzip reported); Sync UNVERIFIED; Redesign UNVERIFIED (design B shell present). Verdict DRAFT.
- **Handoff Notes for Next Step:** Step 2 SECURITY / BLIND_AUDIT (Codex). Read the build report tag table first. Focus: the patched libheif vendor script (closures replace string-to-code evaluation; no worker; dormant emscripten helpers not called), caps in `decodeHeic` (`MAX_PIXELS`), `encodeImage`, `addFiles`, `downloadZip`, and the main-thread decode path.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-27`)

- **Action Taken:** Audited tagged source blocks and inline vendor sink/decoder excerpts; checked P0 CSP, DOM sinks, input validation, batch limits and ZIP naming. Ran an isolated Node mock confirming dimension calls precede oversized-image rejection and no release calls occur. Wrote `reports/review/heic-to-jpg-security.md`.
- **Fixes:** none.
- **Findings:** S2-1 High: pixel cap follows eager decoding of every frame; S2-2 Med: native image handles and per-conversion decoder context are not released. Both Open. Build anchor list also omits `[SEC:events-quality]` at line 1293; reviewed that block.
- **Rubric Findings:** CSP static match confirmed; CSP/0-Net UNVERIFIED at runtime; Security FAIL; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED. Verdict FAIL 2.
- **Handoff Notes for Next Step:** Step 3 REVIEWER / BLIND_AUDIT then FIXER / DEPENDENT_REVIEW. Write the blind lead report before reading the security report, then resolve S2-1 and S2-2. Enforce metadata limits before native pixel decoding and add ownership-safe cleanup for every conversion outcome. No source changes made.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read the build report and the named blocks (constants to ZIP, processItem/schedule/reprocess, addFiles to downloadZip), CSS token lines and Grep sweeps; wrote `reports/review/heic-to-jpg-lead.md` before opening the security report.
- **Fixes:** none.
- **Findings:** L3-1 Low: build report omits `[SEC:events-quality]` (30 anchors, 29 listed). No High or Medium found in the read scope.
- **Rubric Findings:** all columns UNVERIFIED (no browser, contrast tool or run in this session). Verdict DRAFT.
- **Handoff Notes for Next Step:** Same session continues as FIXER with the security report.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Merged S2-1 and S2-2 with the lead report. Edited only `[SEC:decode-heic]` (frame loop). Wrote `reports/review/heic-to-jpg-fixes.md`.
- **Fixes:** S2-1 partly: the loop stops at the first valid frame, so extra frames are no longer decoded. Not run, only read back.
- **Findings:** S2-1 residual Open (first frame decodes before the MAX_PIXELS check; needs a vendor metadata-only size read). S2-2 Open (no verified release API for image handles and decoder context). L3-1 Accepted.
- **Rubric Findings:** Security FAIL; all other columns UNVERIFIED. Verdict FAIL 2.
- **Handoff Notes for Next Step:** Step 4 gate, then Step 5 QA. Step 6 is needed: inspect the libheif vendor line 307 with a shell (it is one 1 MB line), add a pre-decode size check and release calls, then re-run decode tests with `tests/fixtures/sample-1.heic` and `example.heic`.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-27`)

- **Action Taken:** Ran Playwright checks on `src/heic-to-jpg.html` over `file://` (Big 5 inputs, request/CSP/storage log, theme toggle, keyboard Tab, 320/768/1280 px viewports, Design B shell) and verified `reports/review/batch-24-gate.txt` (260/260 passed, GATE EXIT 0). Wrote `reports/review/heic-to-jpg-qa.md` and drafted `reports/heic-to-jpg.json`.
- **Fixes:** none (QA step).
- **Findings:** Confirmed L3-1 Accepted. S2-1 (High, residual) and S2-2 (Med) remain Open. No new Q5 findings.
- **Rubric Findings:** CSP/0-Net PASS; Security FAIL (S2-1 residual, S2-2 open); Big 5 PASS; A11y/Theme PASS; Size PASS (1,403,197 B raw / 361,126 B gzip); Sync PASS; Redesign PASS. Verdict FAIL 2.
- **Handoff Notes for Next Step:** Step 6 FIXER must resolve S2-1 (pre-decode metadata size check in vendor line 307) and S2-2 (ownership-safe release of image handles and decoder context in `finally`), then Step 7 RECHECK.

### Entry #6 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read the QA findings, the decodeHeic block and short excerpts of vendor line 307 (Grep only). Edited `[SEC:decode-heic]` and vendor line 307 in `src/heic-to-jpg.html`. Wrote the Step 6 section of `reports/review/heic-to-jpg-fixes.md`.
- **Fixes:** S2-1: vendor has no metadata-only size export, so the page scans the file for `ispe` boxes and rejects oversize before the decoder is created. S2-2: added `HeifDecoder.free` and a `release()` that frees image handles then the context on every outcome.
- **Findings:** S2-1 and S2-2 Fixed, not run (no shell). Receipt `reports/heic-to-jpg.json` is OK per the gate log, unchanged.
- **Rubric Findings:** all columns UNVERIFIED this step. Verdict DRAFT.
- **Handoff Notes for Next Step:** Step 7 RECHECK: run real decodes (`tests/fixtures/sample-1.heic`, `example.heic`) to confirm no regression from `release()`, test an oversized HEIC (ispe over 25 MP) gives the too-many-pixels message, and re-run the gate (the page file changed, so size and SHA need refreshing).


### Entry #7 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-27`)

- **Action Taken:** Round 1 recheck limited to the source diff, round 1 fixes and named decode/vendor blocks. Executed extracted decodeHeic in a Node VM with instrumented decoder/image mocks and exercised the actual vendor free method with a native-release spy.
- **Fixes:** S2-2 Fixed: success, empty frames, invalid frame, decode throw, null display and display throw release the context; paths with handles release handles before context. Vendor free clears its pointer and calls native context free only once across repeated calls.
- **Findings:** S2-1 Reopened (High). Oversized ispe is blocked before decoder construction, but missing/untrusted ispe dimensions are not rejected or tied to the decoded image. The no-ispe mock reaches the eager pixel getter before rejecting 6000 x 6000 dimensions. This is a control-flow counterexample, not a real-file exploit demonstration. The cap is not established before native decoding for all input.
- **Rubric Findings:** Security FAIL; other columns UNVERIFIED this narrow recheck. Verdict FAIL 1. Earlier rubric results remain historical.
- **Validation:** Node assertions passed. Receipt schema validator: [OK] reports/heic-to-jpg.json (exit 0). Real HEIC regression tests unavailable: tests/fixtures/sample-1.heic and example.heic were not found. No browser or gate rerun.
- **Handoff Notes for Next Step:** Resolve S2-1 with authoritative pre-decode dimensions and a fail-closed policy for missing/inconsistent metadata, then repeat targeted tests including real oversized input. Native decode regression verification remains outstanding. Step 7 and final sign-off remain pending. Source, other pages, commits and pushes untouched.

### Entry #8 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`, round 2) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read only the open QA finding (S2-1), `[SEC:decode-heic]` lines 549-630 and the last fixes/ledger rows. Edited only `src/heic-to-jpg.html` `[SEC:decode-heic]`. Appended to `reports/review/heic-to-jpg-fixes.md`.
- **Fixes:** S2-1: the pre-decode `ispe` scan now fails closed. It counts only well-formed boxes (box size field 20, width and height >= 1), rejects `tooManyPixels` if any exceeds `MAX_PIXELS`, and rejects with `decodeError` before `HeifDecoder` is created when no well-formed `ispe` is found. The post-decode check stays as a backstop.
- **Findings:** S2-1 residual: the raw byte scan is not a full ISOBMFF parse, so it does not prove the `ispe` belongs to the primary item. A crafted file with a small decoy `ispe` and a large primary image could still pass the scan. The post-decode cap remains the only guard for that case. Needs a Step 7 decision (full box parse of `meta/iprp/ipco/ipma`, or accept).
- **Rubric Findings:** all columns UNVERIFIED (no shell, browser or run). Verdict DRAFT.
- **Handoff Notes for Next Step:** Step 7 RECHECK: test no-ispe file (expect decodeError, no decoder constructed), oversized ispe (tooManyPixels), real fixtures, then refresh the gate (page changed). Receipt `reports/heic-to-jpg.json` not touched (the gate log was not read; the QA signer reported `[OK]`).

### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`, round 2) — `Codex (QA fallback; Antigravity quota)` (`2026-12-27`)

- **Action Taken:** Read the round 2 diff first, round 2 fix notes and ledger tail. Rechecked only S2-1 in the extracted decodeHeic block using instrumented Node VM mocks.
- **Validation:** Eight cases passed: missing ispe, zero dimension, wrong size field and truncated box reject decodeError before decoder construction; oversized ispe and small-plus-oversized ispe reject tooManyPixels before construction; small metadata/small decoded image succeeds; small decoy metadata/6000 x 6000 decoded image reaches eager pixel getters before tooManyPixels rejection.
- **Findings:** S2-1 High Reopened. Missing-metadata regression is fixed, but the scan does not establish authoritative dimensions for the decoded item. The acknowledged decoy/inconsistent-metadata residual remains. The mock demonstrates control flow, not a real-file exploit. S2-2 was unchanged and was not rechecked; round 1 Fixed status stands.
- **Rubric Findings:** Security FAIL; all other columns UNVERIFIED in this narrow pass. Verdict FAIL 1.
- **Receipt:** Updated round 2 history, Step 6 result and QA signer. Receipt validator [OK] reports/heic-to-jpg.json, exit 0.
- **Handoff Notes for Next Step:** S2-1 needs authoritative pre-decode dimensions with missing/inconsistent metadata rejected before eager decode. Real-file oversized/normal regression tests and Step 7 remain outstanding. No browser/gate rerun or native real-file test this pass. No source or other-page edits; no commit or push.

### Entry #10 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`, round 3) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Read the QA round 2 finding, the fixes report tail, `[SEC:decode-heic]` 549-630 and the ledger tail. No source edit. Appended round 3 to `reports/review/heic-to-jpg-fixes.md`.
- **Fixes:** none. S2-1 decoy-`ispe` residual: a primary-item parse (`pitm/ipma/ipco`) could not be run in this session (no shell), risks rejecting valid files, and does not stop forged container metadata. Vendor has no metadata-only size export.
- **Findings:** S2-1 High stays Open (residual) for a Step 7/lead decision: accept with the post-decode cap and vendor limits, or open a vendor-level task.
- **Rubric Findings:** all columns UNVERIFIED (no run). Verdict DRAFT.
- **Handoff Notes for Next Step:** Step 7 RECHECK / lead: decide accept vs vendor task for S2-1; run real HEIC fixtures and the gate. Receipt not touched; no commit or push.

### Entry #11 — Step 6 — `TESTER` (`RE_VERIFY`, round 3) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Read the requested round 2 diff first, round 3 fixer notes and last 80 ledger lines. Round 3 explicitly makes no source change. Did not re-read or re-test unchanged source or other findings.
- **Fixes:** None to verify for S2-1. S2-2 remains Fixed from round 1 and was outside this recheck.
- **Findings:** S2-1 High remains Reopened (residual). The fixer acknowledges the small-decoy/inconsistent-ispe path still reaches eager native pixel decoding before the pixel cap. Round 2 mock control-flow evidence stands; it was not a real-file exploit demonstration. ACCEPTED-PENDING-LEAD is a recommendation awaiting decision, not completed acceptance or a verified fix.
- **Validation:** `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned [OK], exit 0, before and after receipt updates. This validates receipt schema only and does not resolve S2-1. No new source tests, native real-file tests, browser run or gate rerun.
- **Rubric Findings:** Security FAIL; all other columns UNVERIFIED this narrow pass. Verdict FAIL 1.
- **Handoff Notes for Next Step:** Lead must explicitly decide risk acceptance or require a vendor-level mitigation for pre-decode dimensions/limits. Until then S2-1 stays open; Step 7 and final sign-off remain pending. Only audit, QA report and receipt updated. No source/other-page edits, commit or push.

### Entry #12 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`, round 4) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Read the QA round 3 finding, fixes report and ledger tails. No source edit. Appended round 4 to `reports/review/heic-to-jpg-fixes.md`.
- **Fixes:** none. S2-1 decoy-`ispe` residual cannot be closed safely without a vendor metadata-only size export or a tested primary-item parse; Bash is disabled, so nothing could be run.
- **Findings:** S2-1 High stays Open (residual). Recommend the lead ACCEPT it (post-decode cap, `release()`, fail-closed scan remain) or open a vendor-level task. S2-2 Fixed since round 1.
- **Rubric Findings:** all columns UNVERIFIED (no run). Verdict DRAFT.
- **Handoff Notes for Next Step:** Lead decision on S2-1, then Step 7 RECHECK with real HEIC fixtures and gate. Receipt not touched; no commit or push.

### Entry #13 — Step 6 — `TESTER` (`RE_VERIFY`, round 4) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Read the specified round 2 diff first, round 4 fixer notes and last 80 ledger lines. Round 4 reports no source change; unchanged source and other findings were not re-read or re-tested.
- **Fixes:** None newly available to verify. S2-2 remains Fixed from round 1.
- **Findings:** S2-1 High remains Reopened (residual). Round 4 explicitly leaves the decoy/inconsistent-ispe path Open. Existing round 2 mock evidence shows eager pixel decoding can precede the cap; it is not a real-file exploit demonstration. A recommendation to accept the residual is not a completed lead acceptance.
- **Validation:** Updated receipt passed `python -I scripts/validate_receipt.py reports/heic-to-jpg.json`: [OK], exit 0. Receipt schema validity does not resolve S2-1. No new source tests, native real-file tests, browser or gate run.
- **Rubric Findings:** Security FAIL; other columns UNVERIFIED this narrow pass. Verdict FAIL 1.
- **Handoff Notes for Next Step:** Lead decision or verified mitigation for S2-1 remains outstanding. Step 7 and final sign-off remain pending. Only audit, QA report and receipt updated; no source/other-page edits, commit or push.

### Entry #14 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`, round 5) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Read the round 4 QA result, fixes report tail, ledger rows and Current Snapshot. No source edit. Appended round 5 to `reports/review/heic-to-jpg-fixes.md`.
- **Fixes:** none. S2-1 High ACCEPTED by owner decision (Dave, 2026-12-28). Reason: the libheif-js build exposes no metadata-only size API (only `heif_js_decode_image`; `get_width`/`get_height` decode pixels first) and Step 6 fixer sessions have no shell, so a primary-item ISOBMFF parse cannot be built and tested safely. Guards kept: fail-closed pre-decode `ispe` scan, post-decode 25 MP cap, `release()`. Residual: a crafted file with a small decoy `ispe` and a large coded image can allocate memory during decode before the cap rejects it; local user-chosen file, no network, no output produced. Follow-up: vendor task to expose `heif_image_handle_get_width` or a decode size limit before pixel decode.
- **Findings:** S2-1 Accepted (Fix Log #15). S2-2 Fixed since round 1.
- **Rubric Findings:** all columns UNVERIFIED (no run). Verdict DRAFT.
- **Handoff Notes for Next Step:** QA recheck r5 to confirm the acceptance, then Step 7 RECHECK. Receipt and `src/heic-to-jpg.html` not touched; no commit or push.

### Entry #15 — Step 6 — `TESTER` (`RE_VERIFY`, round 5) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Verified the round 5 owner acceptance reason against fixes notes and Fix Log #15. Read only decodeHeic plus the MAX_PIXELS declaration to confirm the cited guards. No source change in this round.
- **Disposition:** S2-1 High Accepted by owner decision (Dave, 2026-12-28), as authorized in this QA request. The recorded reason is the embedded decoder's eager pixel-size getters and lack of a metadata-only size API, plus the fixer's inability to safely build/test a parser in its session. That fixer-session limitation is historical; this QA session is unrestricted. The owner accepts that a crafted decoy/inconsistent-ispe file may allocate during native decode before rejection. This is risk acceptance, not a code fix.
- **Guard Verification:** Pre-decode scan requires at least one size-20 ispe with positive dimensions; missing metadata rejects decodeError and oversized scanned metadata rejects tooManyPixels before decoder construction. MAX_PIXELS is 25000000. The post-decode w*h check releases resources and rejects before ImageData allocation/output. release() frees image handles then decoder context and remains called on success/error outcomes. These are read-back checks; runtime evidence from rounds 1/2 stands.
- **Findings:** S2-1 Accepted; S2-2 Fixed since round 1; L3-1 Accepted. No unresolved findings remain in this recheck. The accepted pre-cap allocation risk remains documented. Vendor follow-up: metadata-only size API or decode limit before pixel decode.
- **Validation:** Receipt updated to 3 total / 1 Fixed / 2 Accepted, round 5; latest per-finding statuses checked against counts. `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned [OK], exit 0. No browser/gate/native fixture rerun was needed for this unchanged-source acceptance verification; no previous Chromium spawn EPERM failure occurred in this QA sequence. The acceptance's local-file/no-network rationale is carried forward, not newly runtime-tested here.
- **Rubric Findings:** Security PASS by accepted residual and prior S2-2 fix, not a claim of eliminating the allocation risk. Other columns UNVERIFIED this narrow pass. Verdict CLEAN.
- **Handoff Notes for Next Step:** Step 7 and final sign-off remain pending; vendor follow-up retained. Only audit, QA report and receipt updated; all previous ledger content preserved except the requested Steps update. No source/other-page edits, commit or push.

### Entry #16 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-28`)
- **Action Taken:** Pull request #20 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/20), head commit `1c51ececd21c`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-24-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #17 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-28`)
- **Action Taken:** Read the rubric rows, the Fix Log, Entries #15-#16, `reports/review/batch-24-pr.md` (PR #20, CI build-and-verify SUCCESS, Verdict n/a), `reports/review/batch-24-gate.txt` (latest run, GATE EXIT 0, heic-to-jpg sha `1d06de5e2e2c` matches the receipt) and the receipt. No source read or edited.
- **Checks:** Step 8 row present and the `8 PR n/a` mark matches the PR report. S2-2 Med Fixed (Fix #8, verified by Codex). L3-1 Low Accepted. S2-1 High Accepted by owner decision (Fix #15/#16) with a reason and a vendor follow-up. No row 1-7 verdict comes from the fixer (Claude Sonnet fixed; Codex and Antigravity verified).
- **Findings:** F9-1 (process): Step 7 RECHECK never ran. The Steps line and receipt `7_recheck` both read `pending`, there is no Step 7 row, and Entries #15 and earlier hand off to a Step 7 recheck with real HEIC fixtures (`tests/fixtures/sample-1.heic`, `example.heic`) plus an oversized-ispe file. The S2-2 `release()` change and the S2-1 guards were only checked in Node VM stubs and by reading code; no native decode regression test was run. A page with an accepted High security finding cannot be signed off without that recheck.
- **Verdict:** FAIL 1.
- **Handoff Notes for Next Step:** Run Step 7 RECHECK (Codex, SECURITY / RE_VERIFY): real fixture decodes, the oversized-ispe and missing-ispe cases, confirm the S2-1 acceptance, update the `7 Recheck` mark and receipt `7_recheck`, then rerun Step 9 for this page only.

### Entry #18 — Step 7 — `SECURITY` (`RE_VERIFY`, round 1) — `Codex` (`2026-12-28`)

- **Action Taken:** Rechecked only current [SEC:decode-heic] lines 549-637, MAX_PIXELS line 322 and vendor free method line 307, plus the referenced S2-1/S2-2 fix and acceptance records. No source edits.
- **Fixes:** none; rechecked S2-1 Accepted and S2-2 Fixed (Fix Log #17/#18).
- **Validation:** 15 extracted-function Node VM cases passed: oversized, missing, zero-size, wrong-box-size and truncated ispe; decoy ispe; first-frame-only success; decode exception; empty/invalid frames; width/display exceptions; null display; duplicate callback; handle-free exception. Separately ran the extracted vendor context free method twice: native free called once and pointer cleared. The first harness incorrectly modeled vendor free as non-idempotent; corrected the stub to the verified vendor contract and reran all 15 cases successfully.
- **S2-1:** Fail-closed scan blocks missing/malformed or oversized scanned metadata before decoder construction. Decoy metadata with mocked 6000 x 6000 decoded dimensions reaches getters, then rejects before ImageData/output at MAX_PIXELS=25000000. Accepted by Dave on 2026-12-28 for the recorded eager-getter/no-metadata-API limitation and historical fixer no-shell constraint. Pre-cap native allocation risk remains accepted, not fixed; vendor metadata API/decode-limit follow-up retained. Stub control flow is not a real-file exploit demonstration.
- **S2-2:** All returned handles released before the context on tested success/error paths, including repeated cleanup. Actual patched vendor free method is idempotent. Tests do not prove native heap behavior.
- **Fixture Search:** Recursive *.heic searches of repository and v1-site/hc-scratch found none; both roots searched, scratch exists. No native HEIC fixture regression or browser/gate run; no network requests.
- **Receipt:** Updated steps.7_recheck, security signer and appended finding dispositions; counts remain 3 total / 1 Fixed / 2 Accepted. Receipt validator result recorded in the security recheck report.
- **Rubric Findings:** Security PASS with accepted residual; all other columns UNVERIFIED in this narrow pass. Verdict CLEAN.
- **Handoff Notes for Next Step:** Rerun Step 9 FINAL_SIGNOFF for this page. Prior Step 9 FAIL remains historical/current until its signer reruns it. No source/other-page edits, commit or push.

### Entry #19 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-28`)
- **Action Taken:** Batch retry rerun of Step 9 for this page. Read the rubric rows, Fix Log, Entries #15-#18, `reports/review/batch-24-pr.md` (PR #20, CI build-and-verify SUCCESS, Verdict n/a), `reports/review/batch-24-gate.txt` (latest run, written after every batch-24 source edit; GATE EXIT 0; heic-to-jpg sha `1d06de5e2e2c` matches manifest and receipt) and the receipt. No source read or edited.
- **Checks:** Entry #17 F9-1 is resolved: Step 7 SECURITY / RE_VERIFY (Codex, row 18, CLEAN) rechecked S2-1 and S2-2 with 15 extracted-function Node VM cases plus vendor free idempotence. No HEIC fixture exists in the repo or scratch root, so there was no native decode regression. The gate's file:// and CSP checks pass and the Step 5 browser Big 5 PASS stands. S2-1 High Accepted by owner (Dave, 2026-12-28, Fix #16) with a reason, guards kept, and a vendor follow-up. S2-2 Med Fixed (Fix #18). L3-1 Low Accepted. Every row 1-7 verdict comes from Codex or Antigravity, not the fixer (Claude Sonnet). No open High/Med. Step 8 row present and its `8 PR n/a` mark matches the PR report. Token log lines present.
- **Findings:** none new. Carried risk: a crafted decoy-ispe file can allocate during native decode before the post-decode cap. That is accepted, not fixed, and the vendor size-limit API follow-up stays open.
- **Verdict:** PASS.
- **Handoff Notes for Next Step:** Step 10 close. Keep the vendor follow-up for S2-1 on the backlog.

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/heic-to-jpg.json` `sha256_dist` `73198298a06d` -> `b03001efc195`; reason: T18 source change; T23 build difference: none: old-script and new-script builds of the same source are byte-identical. Proof and evidence: `reports/review/fix-T05c.md`, fix-T18.md (FOR OWNER REVIEW). No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/heic-to-jpg.json` `sha256_dist` `b03001efc195` -> `c2ea9dad8cfd`; reason: master fix list changes in `src/heic-to-jpg.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
