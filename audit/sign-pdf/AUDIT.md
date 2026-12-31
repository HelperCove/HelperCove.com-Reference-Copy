# AUDIT REPORT — Sign a PDF (e-signature) (`sign-pdf`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-24` (plan `todo/batch-24.md`, status `todo/batch-24-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER+FIXER; FIXED 2)` → `Codex (QA fallback; Antigravity quota) (Step 5 TESTER / RE_VERIFY; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 1; round 1)` → `Claude Sonnet (Step 6 FIXER / DEPENDENT_REVIEW; FIXED 1; round 1)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 1; round 2)` → `Codex (QA fallback; Antigravity quota) (Step 6 TESTER / RE_VERIFY; FAIL 1; round 1)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN; round 3)` → `Codex (QA fallback; Antigravity quota) (Step 6 TESTER / RE_VERIFY; CLEAN; round 2)` → `Codex (QA fallback; Antigravity quota) (Step 6 TESTER / RE_VERIFY; FAIL 1; browser round 3)` → `Codex (QA fallback; Antigravity quota) (Step 6 TESTER / RE_VERIFY; CLEAN; round 4)` → PR + CI: `n/a - no PR review; PR #20 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA CLEAN (Q6-1 closed; round 3 browser results retained) · 6 Fix CLEAN (TESTER recheck round 4) · 7 Recheck CLEAN (round 3) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `2,366,122 B raw / 754,950 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P2`):** `PASS` (exact P2 meta line checked; file:// offline load showed 0 requests and 0 CSP violations in Chromium)
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `1ee07d4de66659901bdbb016ab6a1aef0fc4edd72da4a59da3ddcf5f9bc71bd6`
- **Last Updated:** `2026-12-28`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-27 | BUILDER | SELF_SMOKE | Freebuff | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | PASS | N/A | UNVERIFIED | DRAFT | reports/review/sign-pdf-build.md |
| 2 | 2 | 2026-12-27 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 2 | reports/review/sign-pdf-security.md |
| 3 | 3 | 2026-12-27 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | DRAFT | reports/review/sign-pdf-lead.md |
| 3 | 4 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 2 | reports/review/sign-pdf-fixes.md |
| 5 | 5 | 2026-12-27 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | PASS | N/A | UNVERIFIED | FAIL 1 | reports/review/sign-pdf-qa.md |
| 7 | 6 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/sign-pdf-security.md |
| 6 | 7 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 1 | reports/review/sign-pdf-fixes.md |
| 7 | 8 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/sign-pdf-security.md |
| 6 | 9 | 2026-12-27 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/sign-pdf-qa.md |
| 7 | 10 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | reports/review/sign-pdf-security.md |
| 6 | 11 | 2026-12-27 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | reports/review/sign-pdf-qa.md |
| 8 | 12 | 2026-12-28 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #12 |
| 9 | 13 | 2026-12-28 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | UNVERIFIED | UNVERIFIED | PASS | N/A | UNVERIFIED | FAIL 1 | Entry #13 |
| 6 | 14 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | PASS | PASS | PASS | FAIL | UNVERIFIED | N/A | FAIL | FAIL 1 | reports/review/sign-pdf-qa.md |
| 6 | 15 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 1 | reports/review/sign-pdf-fixes.md |
| 6 | 16 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | PASS | UNVERIFIED | UNVERIFIED | PASS | UNVERIFIED | N/A | PASS | CLEAN | reports/review/sign-pdf-qa.md |
| 9 | 17 | 2026-12-28 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #17 |

Next row: Step 9 FINAL_SIGNOFF rerun after Q6-1 browser recheck CLEAN; Step 7 Recheck remains CLEAN. Only Step 9 may write final PASS.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-2 | Med | [SEC:file-load] handleFile | Added `openGen` token (bumped by resetDocumentState); stale opens commit nothing and destroy their doc; bytes committed only with the current doc | Static re-read of edited block; no browser run | 1 | Fixed |
| 2 | 3 | S2-1 | Med | [SEC:constants] LIMITS, [SEC:file-load] page loop, [SEC:viewer] queueRender | Added LIMITS.pageMaxPt (refuse bad page sizes) and LIMITS.renderMaxPixels (32 MP canvas, scale lowered); page-count cap and canvas release not added | Static re-read; Step 5 to test | 1 | Fixed |
| 3 | 3 | L3-1 | Low | build report tag table | Tag table lines about 7 stale; report not editable here, use [SEC:] anchors | n/a | 1 | Accepted |
| 4 | 3 | L3-2 | Low | [SEC:events-upload] | Pixel-limit refusal reuses the size message; wording only | n/a | 1 | Accepted |
| 5 | 5 | S2-2 | Med | [SEC:file-load] L1598-1736 | Confirmed generation guard in isolated actual source functions; browser engine-stage coverage pending | Codex QA isolated slow-open and remove tests | 1 | Fixed |
| 6 | 5 | S2-1 | Med | [SEC:viewer] L1752-1790 and L1846-1884 | Reopened as Q5-1: per-canvas cap passes; aggregate retained canvas/page budget absent; lazy rendering and input byte limit do not bound retained memory | Codex QA source review and isolated 80-page/pixel-budget checks | 1 | Reopened |
| 7 | 5 | L3-1 | Low | build report tag table | Accepted: documented stale offsets; use named anchors; builder report outside edit scope | Codex (QA fallback; Antigravity quota) | 1 | Accepted |
| 8 | 5 | L3-2 | Low | [SEC:events-upload] pixel-limit refusal | Accepted: safe refusal reuses size message; cosmetic wording | Codex (QA fallback; Antigravity quota) | 1 | Accepted |
| 9 | 5 | Q5-1 | Med | [SEC:viewer] L1752-1790 and L1846-1884 | Open continuation of S2-1: add aggregate/page-count and canvas-side bounds or evict offscreen backing stores | Codex (QA fallback; Antigravity quota) | 1 | Reopened |
| 10 | 7 | S2-2 | Med | [SEC:file-load] L1607-1722 | Rechecked openGen invalidation and guards after each asynchronous open stage and in catch paths; stale opens cannot overwrite current bytes/doc/metas | Codex static review of round 1 fixed block; no browser run | 1 | Fixed |
| 11 | 7 | S2-1 | Med | [SEC:constants] L570-571; [SEC:file-load] L1695-1702; [SEC:viewer] L1776-1788, L1846-1874 | Dimension refusal and per-canvas limit confirmed; no page-count/aggregate retained pixel budget or offscreen eviction; remains unresolved | Codex static review and bounded arithmetic: 80 capped square canvases imply 10237.8 MiB RGBA; no allocation | 1 | Reopened |
| 12 | 7 | Q5-1 | Med | [SEC:viewer] L1776-1788, L1846-1874 | Same unresolved resource-budget issue as S2-1; observer skips offscreen entries without releasing backing stores; no Step 6 repair recorded | Codex round 1 targeted security recheck; duplicate tracking ID counted as one issue | 1 | Reopened |
| 13 | 6 | Q5-1 | Med | [SEC:viewer] releaseCanvas, observer, queueRender; [SEC:constants] LIMITS.pageMaxCount; [SEC:file-load] page count check | Offscreen pages shrink canvas to 1x1 (`meta.near`); queueRender skips/release pages that left the margin; PDFs over 1000 pages refused via pagesFailed | Static re-read of edited blocks; no browser run | 1 | Fixed |
| 14 | 6 | S2-1 | Med | [SEC:viewer], [SEC:constants], [SEC:file-load] | Same change as Q5-1 (one issue, two IDs): retained canvas memory bounded by pages near viewport (each <= 32 MP) plus page-count cap | Static re-read of edited blocks; no browser run | 1 | Fixed |
| 15 | 7 | Q5-1 | Med | [SEC:file-load] L1696-1697; [SEC:viewer] L1785-1787, L1863-1903 | Page-count cap and successful offscreen release confirmed; offscreen getPage completion can allocate a canvas whose rejected render bypasses release in the catch path | Codex static review plus isolated transcribed queueRender stub: rejected render retains 5792x5792 offscreen canvas; no browser/PDF engine | 2 | Reopened |
| 16 | 7 | S2-1 | Med | [SEC:viewer] L1871-1903 | Same issue as Q5-1: near checked before getPage await only; offscreen release after render await is skipped on rejection; cleanup must run on failure too | Codex round 2 isolated success/failure checks; pixel cap and successful offscreen release passed; failure cleanup failed | 2 | Reopened |
| 17 | 6 | Q5-1 | Med | [SEC:viewer] releaseCanvas and queueRender L1849-1905 | Reopened: offscreen getPage completion followed by render rejection or cancellation bypasses success-only release and retains a 5792x5792 backing store | Codex (QA fallback; Antigravity quota); isolated actual-source function checks with inert page/canvas stubs; no browser/PDF engine | 1 | Reopened |
| 18 | 6 | S2-1 | Med | [SEC:viewer] releaseCanvas and queueRender L1849-1905 | Reopened: offscreen getPage completion followed by render rejection or cancellation bypasses success-only release and retains a 5792x5792 backing store | Codex (QA fallback; Antigravity quota); isolated actual-source function checks with inert page/canvas stubs; no browser/PDF engine | 1 | Reopened |
| 19 | 6 | Q5-1 | Med | [SEC:viewer] queueRender L1873-1900 | Added near recheck after getPage (no allocation if page left margin); catch path now calls releaseCanvas(meta) so failed or cancelled renders free the backing store | Static re-read of edited block; no browser run | 2 | Fixed |
| 20 | 6 | S2-1 | Med | [SEC:viewer] queueRender L1873-1900 | Same change as Q5-1 (one issue, two IDs): near recheck after getPage plus release in catch | Static re-read of edited block; no browser run | 2 | Fixed |
| 21 | 7 | Q5-1 | Med | [SEC:viewer] queueRender L1863-1906 | Confirmed near recheck after getPage and releaseCanvas in catch; failure/cancellation no longer retain offscreen backing stores; same resource issue under two IDs | Codex static review plus 6/6 isolated transcribed-function stub checks; no browser/PDF engine | 3 | Fixed |
| 22 | 7 | S2-1 | Med | [SEC:viewer] queueRender L1863-1906 | Confirmed near recheck after getPage and releaseCanvas in catch; failure/cancellation no longer retain offscreen backing stores; same resource issue under two IDs | Codex static review plus 6/6 isolated transcribed-function stub checks; no browser/PDF engine | 3 | Fixed |
| 23 | 6 | Q5-1 | Med | [SEC:viewer] releaseCanvas/queueRender L1849-1907 | Confirmed near recheck after getPage prevents offscreen allocation; rejection/cancellation catch releases backing store; success cleanup retained | Codex (QA fallback; Antigravity quota); 8/8 isolated actual-source checks with inert page/canvas stubs; no browser/PDF engine | 2 | Fixed |
| 24 | 6 | S2-1 | Med | [SEC:viewer] releaseCanvas/queueRender L1849-1907 | Confirmed near recheck after getPage prevents offscreen allocation; rejection/cancellation catch releases backing store; success cleanup retained | Codex (QA fallback; Antigravity quota); 8/8 isolated actual-source checks with inert page/canvas stubs; no browser/PDF engine | 2 | Fixed |
| 25 | 6 | Q5-1 | Med | [SEC:viewer] canvas budget and observer release | Browser confirmed 80-page document retains 2 active canvases at each end; first releases to 1x1; 300% zoom square capped at 5792x5792 = 33547264 pixels; 14400x30-pt PDF renders | Codex (QA fallback; Antigravity quota); Chromium real PDF/UI round 3 | 3 | Fixed |
| 26 | 6 | S2-1 | Med | [SEC:viewer] canvas budget and observer release | Same issue as Q5-1: real Chromium/PDF engine many-page eviction and extreme-size cap passed | Codex (QA fallback; Antigravity quota); Chromium real PDF/UI round 3 | 3 | Fixed |
| 27 | 6 | F9-1 | Med | Step 9 process: pending browser QA | Completed browser Big 5, worker failure and saved-copy fallbacks, request/CSP log, responsive themes, keyboard, contrast and export/reopen; new contrast defect Q6-1 prevents CLEAN | Codex (QA fallback; Antigravity quota); Chromium real PDF/UI round 3 | 3 | Fixed |
| 28 | 6 | Q6-1 | High | CSS L155-156; markup #currentSigImg L307; [SEC:sig-image] L1296 | New open QA defect: dark-theme current-signature preview uses opaque ink RGB 17 24 39 on RGB 18 18 18 background (1.056:1), making the selected signature nearly invisible; give the preview a contrasting document-colored backing without changing exported ink | Codex (QA fallback; Antigravity quota); Chromium real PDF/UI round 3 | 3 | Reopened |
| 29 | 6 | Q6-1 | High | CSS .current-sig-box L155 | .current-sig-box background changed from var(--bg) to #ffffff (same light surface as .draw-pad/.type-preview) so the ink RGB 17 24 39 reads at about 17:1 in dark theme; exported ink and [SEC:sig-image] unchanged | Claude Sonnet; static re-read only, no browser (QA recheck pending) | 3 | Fixed |
| 30 | 6 | Q6-1 | High | CSS L155-156; #currentSigImg L307; [SEC:sig-image] L1296 | Confirmed white preview backing in both themes: RGB 17 24 39 ink on RGB 255 255 255, 17.739717:1; image data unchanged across theme toggle; dark/light export RGB and alpha stream checksums match and ink remains unchanged | Codex (QA fallback; Antigravity quota); Chromium preview pixel sampling and exported PDF image-stream decoding | 4 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-27`)

- **Action Taken:** Built `src/sign-pdf.html` from the live Sign & Fill PDF tool (`v1-site\SignFillPdf`): inlined pdf-lib 1.17.1 (UMD) and PDF.js 6.5.438 (main + worker source, converted from ESM to classic wrappers), ported `app.js` and `pdf-utils.js` into Zones 3-4 with JSDoc headers, `[SEC:]` anchors, risk tags and one `MSG` object. Report: `reports/review/sign-pdf-build.md`.
- **Fixes:** none (first pass).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS (exact P2 line; 0 requests, 0 CSP violations, 0 page/console errors on file:// offline load in Chromium); Size PASS (2,420,037 B raw / 768,141 B gzip, within 10 MB / 3 MB); Sync N/A (no AI twin); Security, Big 5, A11y/Theme and Redesign UNVERIFIED at Step 1 (QA checks them). Verdict DRAFT.
- **Handoff Notes for Next Step:** Step 2 SECURITY / BLIND_AUDIT (Codex). Focus blocks: `[SEC:file-load]` L1603, `[SEC:engine-boot]` L1021, `[SEC:export-pdf]` L2508, `[SEC:events-upload]` L2743, `[SEC:sig-pad]` L1417, `[SEC:profile]` L1524, `[SEC:pure-geometry]` L771, and the thin module wrappers around the vendored pdf-lib (L464-480) and PDF.js (L483-545). Temp build scripts and smoke test live in `v1-site\hc-scratch\signpdf_*` (outside the repo).
### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-27`)

- **Action Taken:** Static security audit of the named source blocks, P2 directives, embedded worker, DOM/API sinks, PDF parsing, signatures, placement and flattened overlay export. Report: `reports/review/sign-pdf-security.md`.
- **Fixes:** none.
- **Findings:** S2-1 (Med): unbounded PDF canvas/page resource use; S2-2 (Med): overlapping opens can mix document bytes with viewer/placement state. Both Open. Verdict FAIL 2.
- **Rubric Findings:** Security FAIL; CSP/0-Net UNVERIFIED (static P2 profile and own-code sink scan checked; no runtime verification); Big 5, A11y/Theme, Size and Redesign UNVERIFIED; Sync N/A. No network requests, source edits, commit or push.
- **Handoff Notes for Next Step:** Step 3 REVIEWER / BLIND_AUDIT then FIXER / DEPENDENT_REVIEW. Independently review first, then reconcile S2-1 and S2-2. Build tag offsets are stale and repeated anchors contradict the uniqueness claim; report uses actual source line references.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Blind static review of engine-boot, file-load, export-pdf, events-upload, CSP line and sink grep before opening the security report. Report: `reports/review/sign-pdf-lead.md`.
- **Fixes:** none in this pass.
- **Findings:** L3-1 (Low): build tag table about 7 lines stale; L3-2 (Low): pixel refusal reuses size message. No High or Medium. No browser run, so Design B, theme, widths and file:// stay UNVERIFIED.
- **Rubric Findings:** all UNVERIFIED except Sync N/A. Verdict DRAFT.
- **Handoff Notes for Next Step:** Same session continues as FIXER: reconcile S2-1 and S2-2 with the lead findings.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Fixed S2-2 (open generation token `openGen` in `[SEC:file-load]`) and S2-1 (LIMITS.pageMaxPt page-size check, LIMITS.renderMaxPixels render budget in `queueRender`). Accepted L3-1 and L3-2. Report: `reports/review/sign-pdf-fixes.md`.
- **Fixes:** Fix Log #1-#4. Static re-read only.
- **Findings:** S2-1 fixed in part (page-count cap and canvas release not added; Accepted as design). All rows Fixed or Accepted. Verdict FIXED 2.
- **Rubric Findings:** unchanged from Step 2 except Security still UNVERIFIED until Gate/QA runs the page; no gate or build run.
- **Handoff Notes for Next Step:** Step 4 gate, then Step 5 QA: test two quick opens in a row, Remove PDF during open, a huge-MediaBox PDF, and a many-page PDF. Line numbers in the build tag table are stale; use `[SEC:]` anchors.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-27`)

- **Action Taken:** Targeted source and isolated actual-function QA; existing batch-24 gate reused. Report: `reports/review/sign-pdf-qa.md`. Chromium launch returned `spawn EPERM`; no browser runtime checks claimed.
- **Fixes:** Confirmed S2-2 in isolated slow-open/remove tests; confirmed S2-1 dimension refusal and per-canvas pixel limit only. Fix Log #5-#9. Accepted L3-1 (documented stale tag offsets) and L3-2 (safe refusal, cosmetic wording).
- **Findings:** Q5-1 (Med), continuation of reopened S2-1: aggregate retained canvas/page budget absent; acceptance rationale rejected because lazy serialized work and input byte limit do not bound retained canvas memory. 80 canvases at 5,792 squared imply 10,237.8 MiB RGBA (theoretical, not allocated). Verdict FAIL 1.
- **Rubric Findings:** CSP/0-Net UNVERIFIED; Security FAIL; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size PASS from gate/manifest; Sync N/A; Redesign UNVERIFIED. Receipt Big 5/fallback PENDING; final_signoff PENDING.
- **Handoff Notes for Next Step:** Step 6 fix Q5-1/S2-1; Step 7 test many-page/extreme-aspect PDFs plus pending browser inputs, request log, fallback, 320/768/1280 light/dark keyboard/layout/contrast, saved-copy and worked export/reopen. Receipt maps ledger Step 3 FIXED 2 to schema-compatible OK (FIXED 2).

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 1 targeted recheck: read Step 3 diff first, fixes tail, ledger tail and only the changed constants/file-load/viewer security blocks. Static review and boundary/budget arithmetic; no browser or network run. No Step 6 round 1 repair appears in the fixes tail or ledger.
- **Fixes:** none. Appended Fix Log #10-#12; source unchanged.
- **Findings:** S2-2 Fixed: reset invalidates pending opens; guards cover byte read, engine resolution, page metadata awaits and failures. S2-1 / Q5-1 Reopened: per-page dimensions and canvas pixel cap are present, but aggregate retained canvases/page count remain unbounded and offscreen backing stores are not released. These IDs track one unresolved issue. Verdict FAIL 1.
- **Rubric Findings:** Security FAIL; CSP/0-Net, Big 5, A11y/Theme, Size and Redesign UNVERIFIED in this targeted recheck; Sync N/A. Budget arithmetic only: 80 retained 5792-square RGBA canvases imply 10,237.8 MiB, without allocating them. Receipt-only validation does not apply to this open source finding.
- **Handoff Notes for Next Step:** Step 6 must repair S2-1/Q5-1 with bounded aggregate/page/canvas-side resource use or offscreen eviction; then repeat Step 7. Full runtime QA remains separate. Report: `reports/review/sign-pdf-security.md` (round 1 section).

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Repaired Q5-1 / S2-1 in `src/sign-pdf.html` only: `releaseCanvas` plus `meta.near` tracking in the `[SEC:viewer]` observer and `queueRender`, `LIMITS.pageMaxCount` (1000) in `[SEC:constants]` and its check in `[SEC:file-load]`. Report: `reports/review/sign-pdf-fixes.md`. Receipt `reports/sign-pdf.json` was already OK; unchanged.
- **Fixes:** Fix Log #13-#14. Static re-read only; no browser, build, commit or push.
- **Findings:** Q5-1 and S2-1 (one issue) Fixed pending recheck: retained canvas backing stores are now bounded by pages near the viewport (each <= 32 MP) and page count is capped. Verdict FIXED 1.
- **Rubric Findings:** all UNVERIFIED except Sync N/A (no gate or browser run in this step).
- **Handoff Notes for Next Step:** Step 7 SECURITY / RE_VERIFY round 2: check observer release path (a page rendering while leaving the margin is released after its render; queued pages are skipped via `near === false`) and test many-page/extreme-aspect PDFs in a browser that can launch Chromium.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 2 targeted recheck of the Step 6 repair to Q5-1/S2-1. Read Step 3 diff first (it does not include the later Step 6 changes), fixes tail and changed constants/file-load/viewer blocks. Fixer section is labeled round 1; this is its requested round 2 recheck.
- **Fixes:** none. Added Fix Log #15-#16; source unchanged.
- **Findings:** Q5-1 / S2-1 Reopened (one issue): page count is capped at 1000 and observer exits release canvases, but queueRender checks near before awaiting getPage, then can allocate after an exit callback has released the canvas. If render rejects, the post-success release is skipped and catch retains that offscreen backing store. Verdict FAIL 1.
- **Validation:** Isolated Node harness with queueRender transcribed from the inspected source and stubbed page/canvas APIs: pixel cap passed; successful offscreen render completion released to 1x1; offscreen getPage followed by rejected render retained 5792x5792. No large allocation, browser or actual PDF-engine run. Static page-count check confirmed.
- **Rubric Findings:** Security FAIL; CSP/0-Net, Big 5, A11y/Theme, Size and Redesign UNVERIFIED in this targeted recheck; Sync N/A. Receipt-only exception does not apply. Last Updated remains 2026-12-27.
- **Handoff Notes for Next Step:** Recheck near after getPage before allocating, and guarantee offscreen cleanup for success, failure and cancellation (for example, a finally block); then Step 7 round 3. Many-page/extreme-aspect browser QA remains pending.

### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-27`)

- **Action Taken:** Requested round 1 tester recheck: read round 1 source diff first, round 1 fixes and only named page-count/observer/release/render blocks. Existing later security recheck notes were retained; no source changes or browser rerun.
- **Validation:** Isolated actual-source releaseCanvas/queueRender with inert page/canvas stubs: near-page 32 MP cap, queued-away skip and successful offscreen completion passed. Offscreen getPage completion followed by render rejection or RenderingCancelledException retained 5792x5792 backing stores (no real pixel allocation). Static page-count predicate rejects 0/1001 and accepts 1/1000.
- **Findings:** Q5-1 / S2-1 Reopened, one issue: near is not rechecked after getPage; success-only release is skipped on failure/cancellation. Existing Step 7 round 2 finding reproduced. Fix Log #17-#18. Verdict FAIL 1.
- **Rubric Findings:** Security FAIL; CSP/0-Net, Big 5, A11y/Theme, Size and Redesign UNVERIFIED for this targeted recheck; Sync N/A. Big 5/fallback and final signoff remain PENDING. Receipt synchronized with every ledger Fix Log row and current steps.
- **Receipt Validation:** `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
- **Handoff Notes for Next Step:** Step 6 fixer: recheck near after getPage before allocating, guarantee offscreen cleanup on success/failure/cancellation, then Step 7 security round 3. Pending browser checks remain blocked by previously recorded Chromium spawn EPERM.

### Entry #10 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Round 2 repair of Q5-1 / S2-1 in `[SEC:viewer]` `queueRender` of `src/sign-pdf.html` only: near recheck after `getPage` (no allocation if the page left the margin) and `releaseCanvas(meta)` in the catch path so rejected or cancelled renders free the backing store. Report: `reports/review/sign-pdf-fixes.md`. Receipt reports/sign-pdf.json was OK per the gate log; not opened or changed.
- **Fixes:** Fix Log #19-#20. Static re-read only; no browser, build, commit or push.
- **Findings:** Q5-1 and S2-1 (one issue) Fixed pending recheck. Verdict FIXED 1.
- **Rubric Findings:** all UNVERIFIED except Sync N/A (no gate or browser run).
- **Handoff Notes for Next Step:** Step 7 security round 3: confirm the near recheck and failure/cancel release; receipt may need its Fix Log rows and steps synced to #19-#20 if the validator requires it.

### Entry #11 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 3 targeted recheck of Q5-1/S2-1 failure-path cleanup. Read Step 3 diff first (later Step 6 changes are absent there), fixes tail and only the changed releaseCanvas/queueRender block. Fixer section labels the repair round 2; this is the requested round 3 recheck.
- **Fixes:** none. Appended Fix Log #21-#22; source unchanged.
- **Findings:** Q5-1 and S2-1 Fixed (one issue): queueRender rechecks near after getPage before allocating; catch releases canvases for rejected/cancelled renders; successful offscreen completion also releases. Prior page-count/dimension/pixel guards and observer eviction were not reopened. Verdict CLEAN for the scoped security findings.
- **Validation:** 6/6 isolated Node checks using transcribed inspected function logic and inert canvas/page stubs: visible pixel cap, queued-away skip, no allocation after leaving during getPage, and offscreen success/failure/cancellation cleanup. No browser, actual PDF engine, network or real pixel allocation. S2-2 remains Fixed from prior rechecks; unchanged block not reread.
- **Rubric Findings:** Security PASS for these rechecked findings; CSP/0-Net, Big 5, A11y/Theme, Size and Redesign UNVERIFIED in this pass; Sync N/A. CLEAN is not final signoff. Receipt-only exception does not apply to this source repair; receipt was not changed or validated. Last Updated remains 2026-12-27.
- **Handoff Notes for Next Step:** Pending full browser/PDF-engine QA, gate freshness and receipt synchronization must be completed before PR/final signoff. No source edits, commit or push. Report: `reports/review/sign-pdf-security.md` round 3.

### Entry #12 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-27`)

- **Action Taken:** Round 2 targeted tester recheck of Q5-1/S2-1: read round 2 diff first, round 2 fixes and changed releaseCanvas/queueRender block only. No source changes or browser rerun.
- **Validation:** 8/8 isolated checks using actual source functions and inert page/canvas stubs passed: visible pixel cap, queued-away skip, leave-during-getPage without allocation, offscreen render success/failure/cancellation release, and visible failure/cancellation release. Successful visible render: 5792x5792 <= 32 MP; released stores: 1x1. No real pixel allocation or PDF/browser engine.
- **Findings:** Q5-1 and S2-1 Fixed (same issue, two tracking IDs); Fix Log #23-#24. Near recheck and failure/cancel cleanup close the previously reproduced paths. Verdict CLEAN for this scoped recheck.
- **Rubric Findings:** Security PASS for the rechecked findings; CSP/0-Net, Big 5, A11y/Theme, Size and Redesign UNVERIFIED in this pass; Sync N/A. Prior unchanged guards not reread. Big 5/fallback and final signoff remain PENDING.
- **Receipt Validation:** `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
- **Handoff Notes for Next Step:** Complete pending browser/PDF-engine QA (including many-page/extreme-aspect cases) and gate freshness before PR/final signoff. Receipt Fix Log synchronized with all ledger rows; Step 6 CLEAN round 2, Step 7 CLEAN round 3. No commit or push.

### Entry #12 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-28`)
- **Action Taken:** Pull request #20 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/20), head commit `1c51ececd21c`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-24-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #13 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-28`)
- **Action Taken:** Read the rubric rows, the Fix Log, Entry #12, `reports/review/batch-24-pr.md` (PR #20, CI build-and-verify SUCCESS, Verdict n/a), `reports/review/batch-24-gate.txt` (latest run, GATE EXIT 0, sign-pdf `[OK]`) and the receipt. No source read or edited.
- **Checks:** Step 8 row present and the `8 PR n/a` mark matches the PR report. S2-2 Med Fixed (Fix #10, Codex recheck). S2-1 Med and its duplicate Q5-1 Fixed (Fix #21-#24: Step 7 CLEAN round 3, QA recheck round 2, isolated source checks). L3-1/L3-2 Low Accepted with reasons. No row 1-7 verdict comes from the fixer (Claude Sonnet). No open High/Med. Receipt fix_log matches the Fix Log.
- **Findings:** F9-1 (process): browser QA never ran. Every QA row left Big 5, A11y/Theme and Redesign UNVERIFIED (Chromium spawn EPERM). `sign-pdf-qa.md` hands off "pending browser/PDF-engine QA" with Big 5 and fallback PENDING, and the receipt still has `big_5_tests` and `fallback_tests` PENDING. The S2-1/Q5-1 canvas-release fix was only checked with stubs, never with a real PDF engine. The gate's file:// and CSP checks pass, but they are not the Big 5, fallback or a11y run.
- **Verdict:** FAIL 1.
- **Handoff Notes for Next Step:** Run browser QA (Step 6 TESTER / RE_VERIFY in a Chromium-capable session): Big 5, fallback (missing worker, engine failure, file:// saved copy), many-page and extreme-aspect PDFs for canvas release, request log, light/dark at 320/768/1280, keyboard, contrast, and the export/reopen worked example. Set `big_5_tests`/`fallback_tests`, then rerun Step 9 for this page only.

### Entry #14 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Browser QA round 3 per owner/F9-1 handoff. Round 3 fixes section absent (latest source repair is round 2); unchanged source blocks not reread. Chromium now launches. Tested local source, fault-injected worker cases and actual downloaded saved copy; temporary copy removed. No source edits, full-suite rerun, commit or push.
- **Validation:** Big 5 PASS (empty, normal PDF, damaged/wrong type, 15000-pt and 1001-page refusals, hostile text literal with zero injected images). Fallback PASS (Worker unavailable, throwing Worker constructor both show engine-failed status with zero page errors; downloaded file:// copy opens two pages and hides web-only UI). Zero external requests, zero page errors and zero CSP violations observed.
- **Canvas / Worked Example:** 80-page PDF: 2 active canvases before/after scrolling end; first becomes 1x1. 14400x30-pt PDF canvas 3600x7; 14400-pt square at 300% capped 5792x5792 = 33547264 pixels (<33554432). Two-page 1066-byte PDF + text, typed signature, checkmark (3 items) exports 26365 bytes, reopens as 2 pages. Real browser/PDF engine; race kept fast.pdf/1 page, removal invalidated slow open.
- **Themes / Keyboard / Contrast:** 320/768/1280 both themes have scrollWidth equal viewport; theme Enter and Tab traversal work at each width, Ctrl+Z/Y reverses/restores text. Measured visible DOM text contrast minima 7.275:1 light / 9.179:1 dark. Visual inspection additionally found dark current-signature image contrast 1.056:1; graphical preview was excluded from the DOM-text scan. Both footer panels remain closed; storage lengths remain zero.
- **Findings:** Q5-1 and S2-1 remain Fixed; F9-1 browser-process gap resolved. Q6-1 High: typed black signature in dark current preview nearly invisible (RGB 17/24/39 on 18/18/18); CSS L155-156, #currentSigImg L307, [SEC:sig-image] L1296. Reproduce: open PDF, Type QA Signer, Use this signature, switch dark. Provide contrasting preview backing; preserve output ink. Fix Log #25-#28. Verdict FAIL 1.
- **Rubric Findings:** CSP/0-Net PASS; scoped Security PASS; Big 5 PASS; A11y/Theme FAIL (Q6-1); Size UNVERIFIED this pass; Sync N/A; Redesign FAIL. Receipt Big 5/fallback PASS, QA signer FAIL 1; Step 7 stays CLEAN. Historical Step 9 FAIL remains until its own rerun.
- **Receipt Validation:** `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
- **Handoff Notes for Next Step:** Step 6 fixer repair Q6-1, targeted dark/light signature preview QA, then rerun Step 9. No final PASS authorized or recorded by this QA step.

### Entry #15 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)
- **Action Taken:** Round 3 repair of Q6-1. Read the CSS block L153-156 and edited only `src/sign-pdf.html`. Static re-read only; no browser, build, commit or push.
- **Fixes:** Fix Log #29. `.current-sig-box` background `var(--bg)` to `#ffffff` so the signature preview has a light backing in dark theme; exported ink and [SEC:sig-image] unchanged.
- **Findings:** Q6-1 Fixed (pending browser recheck).
- **Rubric Findings:** all columns UNVERIFIED for this fixer pass (no browser). Receipt Fix Log row 29 and 6_fix step added; receipt not re-validated here (no shell available).
- **Handoff Notes for Next Step:** Targeted dark/light signature-preview QA (also check the upload preview wrap, which still uses var(--bg)), then rerun Step 9.

### Entry #16 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Round 4 targeted Q6-1 browser recheck. Read sign-pdf-diff-r3.md first and latest fixer tail (repair labeled round 3; no round 4 fixer section). Diff changes only current preview CSS background to white. No other source blocks read or edited.
- **Validation:** In Chromium, opened a PDF, switched dark, typed QA Signer and clicked Use this signature. Opaque signature ink RGB(17,24,39) on computed backing RGB(255,255,255): contrast 17.739717:1 in both dark and light (>=4.5:1). Current signature image data URL identical across theme switch.
- **Export Validation:** Placed the signature and exported in both themes: each PDF 19547 bytes. Decoded embedded DeviceRGB stream 291264 bytes, 22572 exact RGB(17,24,39) pixels, checksum 4199349988; alpha stream 97088 bytes, checksum 1347428119. Both themes match. CSS-only diff and unchanged image data/ink verify preview backing does not recolor exported ink. Zero external requests or page errors.
- **Findings:** Q6-1 Fixed, Fix Log #30. Verdict CLEAN for this targeted recheck. Prior Q5-1/S2-1/F9-1 remain Fixed; accepted Low findings unchanged.
- **Rubric Findings:** CSP/0-Net PASS for observed local flow; Security, Big 5 and Size UNVERIFIED this targeted pass (not rerun); A11y/Theme PASS for repaired contrast; Sync N/A; Redesign PASS for repaired preview with round 3 checks retained. Receipt Big 5/fallback remain PASS from round 3; Step 7 stays CLEAN. Final signoff unchanged.
- **Receipt Validation:** `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
- **Handoff Notes for Next Step:** Step 9 final signoff rerun. No full-suite rerun, source edits, commit or push; historical final FAIL retained until Step 9 acts.

### Entry #17 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-28`)
- **Action Taken:** Batch retry rerun of Step 9 for this page. Read the rubric rows, Fix Log, Entries #14-#16, `reports/review/batch-24-pr.md` (PR #20, CI build-and-verify SUCCESS, Verdict n/a), `reports/review/batch-24-gate.txt` (latest run, written after the Q6-1 CSS edit; GATE EXIT 0; sign-pdf raw 2366122 B, sha `7eacf954439d`) and the receipt. Grepped two CSS lines (L152, L155) of `src/sign-pdf.html` to check the fixer's upload-preview note. No source edited.
- **Checks:** Entry #13 F9-1 is resolved (Fix #27). In round 3 Chromium QA, Big 5, fallback (Worker missing or throwing, saved file:// copy), canvas release on 80 pages, the 5792x5792 cap, export/reopen, themes at 320/768/1280, keyboard and DOM contrast 7.275/9.179 all PASS. Q6-1 High (dark-theme signature preview) was fixed in Fix #29 (Claude Sonnet) and confirmed by Codex in round 4 (Fix #30): contrast 17.74:1 in both themes, and the exported ink stream checksums match. S2-1/Q5-1 and S2-2 Med Fixed. L3-1/L3-2 Low Accepted with reasons. Every row 1-7 verdict comes from Codex, not the fixer. No open High/Med. Step 8 row present and its `8 PR n/a` mark matches the PR report. Receipt counts are 7 total / 5 fixed / 2 accepted. Token log lines present.
- **Sync:** The receipt `sha256_dist` (`94d87fee…`) was the pre-Q6-1 value. I set it to the latest gate/manifest value `7eacf954439d…`, as runner `sync_gate_facts` does, and set the Dist Size line to the manifest numbers. A 2-byte smaller dist matches the `var(--bg)`→`#ffffff` edit.
- **Findings:** none blocking. Advisory (Low, not logged): `.upload-preview-wrap` (L152) still uses `var(--bg)`, so a dark-ink transparent upload may be faint in its pre-use preview in dark theme. Once the signature is applied, it shows on the white `.current-sig-box` and the export is unaffected. Note: the Q6-1 fix was made after PR #20 head `1c51ececd21c`. The later local gate covers it.
- **Verdict:** PASS.
- **Handoff Notes for Next Step:** Step 10 close. Commit the Q6-1 fix to the PR branch and confirm CI is green on the new head. Optional follow-up: white backing for `.upload-preview-wrap`.

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/sign-pdf.json` `sha256_dist` `e02872bdb6bf` -> `09700c187240`; reason: T23 build change only (receipt hash matched the T05 build; source unchanged); T23 build difference: whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change. Proof and evidence: `reports/review/fix-T05c.md`, fix-T23.md, fix-T06.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (T42, Freebuff (Buffy), 2026-12-31):** receipt `reports/sign-pdf.json` `sha256_dist` `09700c187240` -> `8631bfdf6963`; reason: T42 accessibility fix in `src/sign-pdf.html`; proof: `reports/review/fix-T42.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/sign-pdf.json` `sha256_dist` `8631bfdf6963` -> `1ee07d4de666`; reason: master fix list changes in `src/sign-pdf.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
