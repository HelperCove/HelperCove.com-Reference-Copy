# AUDIT REPORT — PDF Image Extractor (embedded images) (`pdf-image-extractor`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-25` (plan `todo/batch-25.md`, status `todo/batch-25-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER FAIL 3 / FIXER FIXED 5)` → `Codex (QA fallback; Antigravity quota) (Step 5 TESTER / RE_VERIFY; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 2; FAIL 1)` → `Claude Sonnet (Step 6 FIXER round 2; RESIDUAL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 3; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 4; CLEAN; S2-2 / Q5-1 Accepted)` → PR + CI: `n/a - no PR review; PR #21 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 5 · 4 Gate OK · 5 QA FAIL 1 · 6 QA recheck CLEAN (round 3; Q5-1 / S2-2 Fixed-by-acceptance; owner decision 2026-12-28) · 7 Recheck CLEAN (round 4; S2-2 / Q5-1 Accepted) · 6 Fixer round 2 RESIDUAL 1 (superseded by owner acceptance 2026-12-28) · 6 Fixer round 3 ACCEPTED 1 (S2-2 / Q5-1 accepted by owner 2026-12-28; security recheck confirmed) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `1,792,302 B raw / 536,931 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P2`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `9b8714fa06df1031da1f1633e9c9dd2d2836c97dd35cd3962ffbaf649d480fff`
- **Last Updated:** `2026-12-28`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-28 | BUILDER | SELF_SMOKE | Freebuff | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | PASS | N/A | UNVERIFIED | DRAFT | reports/review/pdf-image-extractor-build.md |
| 2 | 2 | 2026-12-28 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 2 | reports/review/pdf-image-extractor-security.md |
| 3 | 3 | 2026-12-28 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 3 | reports/review/pdf-image-extractor-lead.md |
| 3 | 4 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 5 | reports/review/pdf-image-extractor-fixes.md |
| 5 | 5 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | PASS | FAIL | PASS | PASS | PASS | N/A | PASS | FAIL 1 | reports/review/pdf-image-extractor-qa.md |
| 7 | 6 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/pdf-image-extractor-security.md |
| 6 | 7 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 1 | reports/review/pdf-image-extractor-fixes.md |
| 7 | 8 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/pdf-image-extractor-security.md |
| 6 | 10 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | RESIDUAL 1 | reports/review/pdf-image-extractor-fixes.md |
| 6 | 12 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/pdf-image-extractor-qa.md |
| 6 | 13 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | ACCEPTED 1 | reports/review/pdf-image-extractor-fixes.md |
| 8 | 16 | 2026-12-28 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #16 |
| 9 | 17 | 2026-12-28 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #17 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | Med | [SEC:extract] getDocument | Added `maxImageSize: LIMITS.maxImagePixels` so the worker skips images above 64 MP before decoding | Static read of the block; option confirmed in vendor build; not run | 1 | Fixed |
| 2 | 3 | S2-2 | Med | [SEC:constants], [SEC:messages], [SEC:extract] | Added `LIMITS.maxTotalBytes` (256 MB) and `MSG.stoppedMemory`; the run stops and keeps finished images when kept bytes would pass the limit | Static read of the block; not run | 1 | Fixed |
| 3 | 3 | L3-1 | Low | [SEC:decode-pixels] decodeKind2 | JSDoc EDGE line now matches the code (no length check for kind 2) | Static read | 1 | Fixed |
| 4 | 3 | L3-2 | Low | [SEC:extract] page loop | Page loop breaks once the image cap or memory limit is reached | Static read of the block; not run | 1 | Fixed |
| 5 | 3 | L3-3 | Low | [SEC:file-load] handleFile | Generation captured after resetAll and rechecked after the file read | Static read of the block; not run | 1 | Fixed |
| 6 | 5 | S2-1 | Med | [SEC:extract] L1241 | Confirmed maxImageSize rejects 67,117,056-pixel image before decoding | Chromium oversized compressed PDF: 0 images | 1 | Fixed |
| 7 | 5 | S2-2 | Med | [SEC:extract] L1298-1357; [SEC:constants] L276 | Q5-1: encoded cap works but aggregate decoded resources remain unbounded; omission of decoded budget is not accepted | Static loop/resource lifecycle read; injected 128 MiB blob accounting stops after 2; no OOM run | 1 | Reopened |
| 8 | 5 | L3-1 | Low | [SEC:decode-pixels] L378 | Confirmed corrected EDGE comment matches kind-2 short-data behavior | Targeted static read | 1 | Fixed |
| 9 | 5 | L3-2 | Low | [SEC:extract] L1357 | Confirmed page loop stops at image cap and memory stop | Chromium 501-image/2-page PDF keeps 500 from page 1; injected memory accounting | 1 | Fixed |
| 10 | 5 | L3-3 | Low | [SEC:file-load] L1137-1160 | Confirmed stale file read cannot replace Reset state | Chromium delayed arrayBuffer released after Reset leaves bytes null | 1 | Fixed |
| 11 | 7 | S2-1 | Med | [SEC:extract] L1236-1242 | Reconfirmed worker maxImageSize is set to LIMITS.maxImagePixels | Targeted static source read; no runtime test | 1 | Fixed |
| 12 | 7 | S2-2 | Med | [SEC:constants] L275-276; [SEC:extract] L1308, L1344-1358 | Q5-1 remains: encoded-byte cap follows decoding; no cumulative decoded-resource budget or page cleanup; no Step 6 repair recorded | Targeted static source read and fixes tail | 1 | Reopened |
| 13 | 6 | S2-2 / Q5-1 | Med | [SEC:constants] L276-277; [SEC:extract] decodedPixels check and page.cleanup() | Added `LIMITS.maxTotalPixels` (128 MP) with a running decoded-pixel total that stops the run (MSG.stoppedMemory, finished images kept); `page.cleanup()` after each page | Static read of the changed blocks; not run | 2 | Fixed |
| 14 | 7 | S2-2 / Q5-1 | Med | [SEC:extract] L1310, L1327-1336, L1361 | Pixel counter and page cleanup confirmed; aggregate decoding occurs before counter, so one page can exceed budget by arbitrarily many individually permitted images; require a pre-decode aggregate bound | Targeted diff and source control-flow inspection; no OOM test | 2 | Reopened |
| 6 | 9 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/pdf-image-extractor-qa.md |
| 15 | 6 | S2-2 / Q5-1 | Med | [SEC:extract] L1310, L1327-1336, L1361 | Counter follows operator-list decoding and normalization; cleanup follows image loop; aggregate pre-decode bound still absent | Targeted source/diff inspection; runtime harness failed before launch | 1 | Reopened |
| 16 | 6 | S2-2 / Q5-1 | Med | [SEC:extract] L1310 getOperatorList | No source edit: PDF.js decodes a page's images inside the worker during getOperatorList, and the page API has no hook to bound the aggregate before that decode; per-image 64 MP guard, 128 MP running total, 256 MB byte cap and page.cleanup() stay. Residual raised for owner decision | Static read of L1285-1375; no runtime test (round 1 harness fault still open) | 2 | Residual (owner decision needed) |
| 18 | 6 | Q5-1 / S2-2 | Med | [SEC:extract] L1310, L1327-1336, L1361 | Pre-decode aggregate bound absent | Chromium actual-loop synthetic test: four 32x32 RGBA arrays (16 KiB), scaled 2048-pixel budget, 2 kept, stop at 3072 counted pixels, cleanup observed; mocked PDF.js | 2 | Reopened |
| 19 | 6 | S2-2 / Q5-1 | Med | [SEC:extract] L1310, L1328-1336 | Accepted (owner decision 2026-12-28): PDF.js decodes a page's images inside its worker during page.getOperatorList() (L1310) before the page's cumulative pixel counter (L1328-1336) can run, and the page API has no hook to bound the aggregate decode before it. No source change. Guards kept: per-image 64 MP cap, 128 MP running total, 256 MB encoded byte cap, page.cleanup() per page. Input is a local user-chosen file; no network, no upload, no output from a rejected page. Residual: a crafted PDF with many images each under the per-image cap on one page can allocate memory during decode before the counter rejects it. Follow-up: worker-side aggregate decode budget (shared/vendor change) or a PDF.js decode-size API | owner decision; security recheck r4 and QA recheck r3 | 3 | Accepted |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-28`)

- **Action Taken:** Built `src/pdf-image-extractor.html` from the live PDF Image Extractor tool (`v1-site\PdfImageExtractor`): inlined PDF.js 6.5.438 main as an inline module script and its worker source as a classic blob worker (text/plain script), ported `core.js` and `app.js` into Zones 3-4 with JSDoc headers, `[SEC:]` anchors, risk tags and one `MSG` object. Report: `reports/review/pdf-image-extractor-build.md`.
- **Fixes:** none (first pass).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS (exact P2 line; 0 requests, 0 CSP violations, 0 page/console errors on file:// offline load and during extraction in Chromium); Size PASS (1,817,232 B raw / 542,924 B gzip, within 10 MB / 3 MB); Sync N/A (no AI twin); Security, Big 5, A11y/Theme and Redesign UNVERIFIED at Step 1 (QA checks them). Verdict DRAFT.
- **Handoff Notes for Next Step:** Step 2 SECURITY / BLIND_AUDIT (Codex). Focus blocks: `[SEC:decode-pixels]` L342, `[SEC:scan-ops]` L425, `[SEC:input-checks]` L460, `[SEC:zip]` L588, `[SEC:engine-boot]` L866, `[SEC:encode]` L966, `[SEC:render]` L997, `[SEC:export]` L1073, `[SEC:file-load]` L1123, `[SEC:read-object]` L1165, `[SEC:extract]` L1191, `[SEC:password]` L1240, `[SEC:password-submit]` L1378, `[SEC:cancel]` L1397, `[SEC:events]` L1421, and the inlined vendor blocks (worker text L1492-1519, PDF.js main module L1520-1549). Tag table in the build report uses current source line numbers.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-28`)

- **Action Taken:** Static security review of the build-table controller blocks, all 25 anchors, P2 CSP and targeted inline PDF.js worker/main sinks and defaults. Report: `reports/review/pdf-image-extractor-security.md`.
- **Fixes:** none.
- **Findings:** S2-1 (Med): worker image decoding is unlimited before the 64 MP controller guard. S2-2 (Med): no cumulative retained-image or ZIP allocation budget; ZIP32 overflow is unchecked. Both Open.
- **Rubric Findings:** Security FAIL; P2 CSP matches by static inspection, but runtime CSP/0-Net UNVERIFIED in this pass. Big 5, A11y/Theme, Size and Redesign UNVERIFIED; Sync N/A. Verdict FAIL 2. No browser tests or network requests performed.
- **Handoff Notes for Next Step:** Step 3 REVIEWER / BLIND_AUDIT must write independent lead findings before reading the security report, then FIXER / DEPENDENT_REVIEW should address S2-1 and S2-2 in their named blocks and record fixes or acceptance.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Read the page controller (L1-1491) and checked the tag table, 25 `[SEC:]` anchors, CSP, sinks and Design B shell before opening the security report. Report: `reports/review/pdf-image-extractor-lead.md`.
- **Fixes:** none in this pass.
- **Findings:** L3-1 (Low) decodeKind2 JSDoc untrue; L3-2 (Low) page loop continues after the image cap; L3-3 (Low) handleFile ignores a newer generation after the file read. No High or Medium. All Open at this pass.
- **Rubric Findings:** Static review only; CSP/Security/Big 5/A11y/Theme/Redesign UNVERIFIED (no browser run). Sync N/A. Verdict FAIL 3.
- **Handoff Notes for Next Step:** FIXER / DEPENDENT_REVIEW merges S2-1, S2-2 with L3-1..L3-3.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Merged the security report and applied the smallest edits in the named blocks of `src/pdf-image-extractor.html`. Report: `reports/review/pdf-image-extractor-fixes.md`.
- **Fixes:** S2-1 `maxImageSize` passed to getDocument; S2-2 256 MB kept-bytes budget with new `MSG.stoppedMemory`; L3-1 JSDoc corrected; L3-2 page loop breaks at cap; L3-3 generation recheck in handleFile. Fix Log rows 1-5, all Fixed.
- **Findings:** none new.
- **Rubric Findings:** Edits checked by reading only; nothing run. All rubric columns UNVERIFIED; Sync N/A. Verdict FIXED 5.
- **Handoff Notes for Next Step:** Step 4 gate, then Step 5 QA: test an oversized-image PDF, a run that hits the 500-image cap, a run that hits the 256 MB limit, a quick second file pick during a read, and the build report's unchecked cases (encrypted, cancel, JPEG 2000). Anchor line numbers in the build report are shifted by up to +12.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Targeted Chromium QA on source via offline file:// and localhost; reused Step 4 gate (270 passed), no full-suite rerun. Report: `reports/review/pdf-image-extractor-qa.md`; draft receipt: `reports/pdf-image-extractor.json`.
- **Fixes:** Confirmed S2-1, L3-1, L3-2, L3-3; Fix Log rows 6 and 8-10. Encoded-byte stop in S2-2 works under size injection, but does not close the decoded-resource risk (row 7 Reopened).
- **Findings:** Q5-1 (Med), continuation of S2-2: no cumulative pre-decode resource budget or page cleanup. Reject the fixes report's reason for omitting decoded-pixel bounds. No deliberate OOM test performed.
- **Rubric Findings:** 1 CSP/0-Net PASS (0 external requests/CSP violations/page errors); 2 Security FAIL; 3 Big 5 PASS; 4 A11y/Theme PASS (320/768/1280 both themes, keyboard, contrast >=6.82:1); 5 Size PASS (gate evidence); 6 Sync N/A; 7 Redesign PASS. Verdict FAIL 1. File:// extraction and ZIP fallback PASS. Anti-slop package unavailable offline; detector UNVERIFIED, direct Design B checks completed.
- **Worked Checks:** 32x32 PDF -> 32x32 PNG and 268 B ZIP; JPEG repeat works; 67,117,056-pixel image skipped; cap stops at 500 on page 1; 128 MiB synthetic blob sizes keep 2 then stop; delayed read after Reset discarded; Escape keeps 1 image.
- **Handoff Notes for Next Step:** Step 6 fix Q5-1 / S2-2 in the named resource-control block; Step 7 recheck. No source changes made by QA; final signoff PENDING.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-28`)

- **Action Taken:** Round 1 targeted recheck of S2-1 and S2-2 / Q5-1 using the Step 3 diff, fixes tail and named current source blocks. The fixes tail has only Step 3 fixes; no Step 6 repair is recorded.
- **Fixes:** none.
- **Findings:** S2-1 Fixed: getDocument passes the 64 MP worker limit at L1238. S2-2 / Q5-1 remains Reopened (Med): getOperatorList precedes the encoded-byte guard; no cumulative decoded-resource budget or page cleanup exists in the loop.
- **Rubric Findings:** Security FAIL; other tested categories UNVERIFIED in this static-only recheck; Sync N/A. Verdict FAIL 1. No network requests, browser execution or intentional memory exhaustion. Receipt-only condition does not apply.
- **Handoff Notes for Next Step:** Step 6 FIXER must address the cumulative decoded-resource and cleanup risk in S2-2 / Q5-1, then request another Step 7 recheck. Step 8 remains blocked.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Round 1 fix of Q5-1 / S2-2 in `src/pdf-image-extractor.html` only. Report: `reports/review/pdf-image-extractor-fixes.md`.
- **Fixes:** `LIMITS.maxTotalPixels` (128 MP) and a running decoded-pixel total in the extract loop stop the run with `MSG.stoppedMemory`; `page.cleanup()` after each page. Fix Log row 13, Fixed.
- **Findings:** none new. Limit: one page's operator list is decoded before the check, bounded per image by the 64 MP guard.
- **Rubric Findings:** Static read only; all rubric columns UNVERIFIED; Sync N/A. Verdict FIXED 1.
- **Handoff Notes for Next Step:** Step 7 SECURITY / RE_VERIFY: recheck S2-2 / Q5-1 with a bounded stress fixture (many large compressible images). Step 8 remains blocked until then.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-28`)

- **Action Taken:** Round 2 targeted recheck of S2-2 / Q5-1 using diff-r1, the latest Step 6 fixes section (ledger round 2), and current extraction lines 1290-1374. No unrelated blocks reviewed.
- **Fixes:** none.
- **Findings:** S2-2 / Q5-1 Reopened (Med). The 128 MP counter at L1332-1336 follows page.getOperatorList() at L1310 and normalizeImageData at L1327; cleanup at L1361 follows the image loop. Neither prevents a single page's aggregate decode allocation. A per-image cap does not bound the number of decoded images on that page.
- **Rubric Findings:** Security FAIL; other categories UNVERIFIED in this pass; Sync N/A. Verdict FAIL 1. Static inspection only; no browser, bounded PDF stress fixture, deliberate OOM or network requests. Receipt-only condition does not apply.
- **Handoff Notes for Next Step:** Step 6 must enforce the aggregate resource budget before image decoding, retaining the encoded-byte cap and page cleanup. Verify with a safely bounded many-image single-page fixture, then repeat Step 7. Step 8 remains blocked.

| 7 | 11 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/pdf-image-extractor-security.md |
| 17 | 7 | S2-2 / Q5-1 | Med | [SEC:extract] L1310, L1327-1336, L1361 | Latest fixer records no source change; aggregate pre-decode limit remains absent; no recorded acceptance; retain unresolved status | Round 3 fixes-tail review against prior round 2 evidence; unchanged source not reread; no runtime verification | 3 | Reopened |
| 7 | 14 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | reports/review/pdf-image-extractor-security.md |
| 20 | 7 | S2-2 / Q5-1 | Med | [SEC:extract] L1239, L1332-1336, L1352, L1361 | Confirmed owner acceptance dated 2026-12-28 in fixes round 3 and Fix Log 19; image cap, pixel/byte guards and cleanup remain; pre-decode memory risk accepted | Acceptance records and targeted guard search; no runtime rerun | 4 | Accepted |
| 6 | 15 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | reports/review/pdf-image-extractor-qa.md |
| 21 | 6 | Q5-1 / S2-2 | Med | [SEC:extract] L1239, L1310, L1332-1336, L1352, L1361 | Owner acceptance dated 2026-12-28 confirmed; aggregate worker decode allocation risk remains accepted; no source change | Fixes round 3, Fix Log 19, security recheck round 4 and targeted extraction-block read; no runtime rerun | 3 | Fixed-by-acceptance (owner decision) |

### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Round 1 targeted Q5-1 / S2-2 recheck using supplied diff and current extraction block only; no source edits.
- **Findings:** S2-2 / Q5-1 Reopened (Med). getOperatorList at L1310 precedes normalization at L1327 and decodedPixels accounting at L1332-1336. page.cleanup at L1361 follows the loop. The 128 MP counter and per-image guard do not bound aggregate decoding within one page before allocation.
- **Verification:** Static control flow confirms the remaining gap. Bounded synthetic Chromium harness invocation failed in Node parsing (SyntaxError: Unexpected end of input) before Chromium launch; no retry, no runtime result or OOM test claimed. Freebuff fix needed recorded in fixes report.
- **Rubric Findings:** Security FAIL; other categories UNVERIFIED in this recheck; Sync N/A. Prior passing checks were not rerun. Verdict FAIL 1.
- **Handoff:** Repair the QA harness and enforce the aggregate budget before decoding; rerun bounded browser verification. Final signoff remains PENDING.

### Entry #10 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Round 2 static read of `[SEC:extract]` L1285-1375 for S2-2 / Q5-1. No source edit. Report: `reports/review/pdf-image-extractor-fixes.md`.
- **Fixes:** none. Fix Log row 16 Residual: the decode happens in the PDF.js worker during `getOperatorList`, and the page API cannot bound the aggregate before it.
- **Findings:** none new. Receipt check OK (gate log).
- **Rubric Findings:** Static only; all rubric columns UNVERIFIED; Sync N/A. Verdict RESIDUAL 1.
- **Handoff Notes for Next Step:** Owner decides: accept S2-2 / Q5-1 in writing (Fix Log row Accepted with reason and date) or approve a shared/vendor change. The round 1 QA harness fault (Freebuff fix needed) is still open.

### Entry #11 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-28`)

- **Action Taken:** Round 3 recheck of S2-2 / Q5-1 using the requested diff and latest Step 6 round 2 fixes tail. Fixer explicitly records no source edit and leaves the finding residual. Unchanged source was not reread.
- **Fixes:** none.
- **Findings:** S2-2 / Q5-1 remains Reopened (Med): the cumulative counter follows page decoding; per-image limits and later cleanup do not bound a single page's aggregate allocations. No documented owner acceptance or new runtime evidence closes the finding.
- **Rubric Findings:** Security FAIL; other categories UNVERIFIED in this pass; Sync N/A. Verdict FAIL 1. No browser execution, network requests or source edits. Receipt-only validation is inapplicable because the open issue is a source resource-limit finding.
- **Handoff Notes for Next Step:** Implement the aggregate bound before decoding or obtain documented owner acceptance with reason/date. Repair the reported Node QA harness parsing failure and run bounded verification for any repair. Step 8 remains blocked.


### Entry #12 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Round 2 targeted recheck of supplied diff and named extraction block only; no source edits.
- **Verification:** Chromium launched successfully. Repaired temporary Node harness executed the actual source extraction loop with mocked PDF.js. Four 32x32 RGBA typed arrays allocated 16 KiB before a scaled 2048-pixel budget; 2 images kept, stop at 3072 counted pixels, cleanup observed. Temporary harness deleted. Prior SyntaxError blocker resolved. This tests bounded synthetic allocation/control flow, not a real PDF worker or the production 128 MP limit; no OOM test.
- **Findings:** Q5-1 / S2-2 remains Reopened (Med): getOperatorList L1310 and normalization L1327 precede decodedPixels enforcement L1332-1336; cleanup L1361 follows the loop. Aggregate allocation is not bounded before decoding.
- **Rubric Findings:** Security FAIL; other categories not rerun, prior evidence retained; Sync N/A. Verdict FAIL 1.
- **Handoff:** Next blocker: enforce the aggregate resource bound before decoding, then verify with a safely bounded real PDF fixture. Final signoff PENDING.

### Entry #13 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Round 3. Recorded the owner decision (2026-12-28, asked in chat and given) to accept the residual of S2-2 / Q5-1 (Med). No source edit. Report: `reports/review/pdf-image-extractor-fixes.md`.
- **Fixes:** none in code. Fix Log row 19 Accepted: PDF.js decodes a page's images in its worker during `page.getOperatorList()` (L1310) before the cumulative pixel counter (L1328-1336) can run, and the page API has no hook to bound the aggregate decode before it. Guards kept: per-image 64 MP cap, 128 MP running total, 256 MB encoded byte cap, `page.cleanup()` per page.
- **Findings:** none new. Residual: a crafted PDF with many images each under the per-image cap on one page can allocate memory during decode before the counter rejects it. Input is a local user-chosen file; no network, no upload, no output from a rejected page.
- **Rubric Findings:** Static only; all rubric columns UNVERIFIED; Sync N/A. Verdict ACCEPTED 1.
- **Handoff Notes for Next Step:** Security recheck r4 and QA recheck r3 confirm the acceptance. Follow-up: worker-side aggregate decode budget (shared/vendor change) or a PDF.js decode-size API.

### Entry #14 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-28`)

- **Action Taken:** Round 4 verified owner acceptance dated 2026-12-28 in fixes round 3 and Fix Log 19, then searched only named extraction guard lines. No source change.
- **Fixes:** none.
- **Findings:** S2-2 / Q5-1 Accepted (Med). PDF.js decodes page images before application accounting without a page-API aggregate pre-decode hook; owner accepts the crafted local PDF allocation risk. Guards remain: maxImageSize L1239, cumulative pixels L1332-1336, encoded bytes L1352 and page.cleanup L1361. Existing 64 MP / 128 MP / 256 MB constants rely on unchanged prior evidence.
- **Rubric Findings:** Security PASS with documented accepted residual; verdict CLEAN (no open security findings). Other categories UNVERIFIED; Sync N/A. No new runtime tests or network requests. Receipt-only validation inapplicable. Latest fixes tail records QA harness resolution by a synthetic Chromium check; not rerun here.
- **Handoff Notes for Next Step:** QA recheck round 3 confirms acceptance before Step 8. Follow-up: worker-side aggregate decode budget or PDF.js decode-size API. Acceptance does not establish a pre-decode memory bound; Step 9 final signoff remains pending.

### Entry #15 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Round 3 acceptance-only recheck of Q5-1 / S2-2. Verified fixes round 3, Fix Log 19 and security round 4 acceptance evidence; inspected only the named extraction block. No source change.
- **Findings:** Q5-1 / S2-2 Fixed-by-acceptance (owner decision 2026-12-28). PDF.js worker decoding in getOperatorList precedes the cumulative pixel check; the page API has no aggregate pre-decode budget hook. A crafted local PDF can allocate many individually permitted images before accounting rejects further output. Acceptance does not establish a pre-decode memory bound.
- **Verification:** maxImageSize uses LIMITS.maxImagePixels at L1239; running decodedPixels check at L1332-1336, encoded-byte cap at L1352 and page.cleanup() at L1361 remain. Numeric 64 MP / 128 MP / 256 MB values rely on unchanged prior evidence. The loop keeps earlier completed images when stopped; acceptance is not a guarantee that every image from a stopped page is discarded. No new browser or OOM test. Round 2 records successful Chromium synthetic verification and resolution of the harness blocker.
- **Rubric Findings:** Security PASS with accepted residual; other categories UNVERIFIED in this pass; Sync N/A. Verdict CLEAN. Fix Log 21 is the current QA status.
- **Handoff:** Step 8 PR workflow next; Step 9 final signoff remains PENDING. Follow-up: worker-side aggregate decode budget (shared/vendor change) or a PDF.js decode-size API.

### Entry #16 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-28`)
- **Action Taken:** Pull request #21 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/21), head commit `4450e054886d`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-25-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #17 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-28`)
- **Action Taken:** Read the rubric rows, Fix Log, Entries #8-#16, `reports/review/batch-25-pr.md` (PR #21, CI build-and-verify SUCCESS, Verdict n/a), `reports/review/batch-25-gate.txt` (latest run, GATE EXIT 0; pdf-image-extractor P2 raw 1792302 B, sha `f50efd80793d`; integrity lines OK for every step), token log and the receipt. No source read or edited.
- **Checks:** S2-1 Med Fixed (64 MP maxImageSize, Chromium-verified). L3-1/L3-2/L3-3 Low Fixed. S2-2/Q5-1 Med Accepted by owner decision 2026-12-28 with reason, guards and follow-up (Fix #19), confirmed by Codex security round 4 (#20) and QA round 3 (#21). Every row 1-7 verdict comes from Codex, not the fixer (Claude Sonnet). No open High/Med. Step 8 row present; `8 PR n/a` matches the PR report. Receipt sha matches the gate.
- **Findings:** none blocking. Advisory (ledger hygiene, not a process breach): Fix Log 21 uses status "Fixed-by-acceptance", read as Accepted; rubric rows for passes 9, 11, 14, 15 and Fix Log rows 17, 20, 21 sit outside their tables (L56, L131-136). Old lines kept as is. Residual: one crafted local PDF can still allocate memory in the PDF.js worker before the page pixel counter runs.
- **Verdict:** PASS.
- **Handoff Notes for Next Step:** Step 10 close. Follow-up: worker-side aggregate decode budget or a PDF.js decode-size API.

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/pdf-image-extractor.json` `sha256_dist` `d587d0da51c5` -> `b70897dd5250`; reason: T23 build change only (receipt hash matched the T05 build; source unchanged); T23 build difference: whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change. Proof and evidence: `reports/review/fix-T05c.md`, fix-T23.md, fix-T06.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/pdf-image-extractor.json` `sha256_dist` `b70897dd5250` -> `9b8714fa06df`; reason: master fix list changes in `src/pdf-image-extractor.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
