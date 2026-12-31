# AUDIT REPORT — Merge PDF, Split, Rotate & Stamp (`merge-pdf`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS` (wave-rebuild-2026-12-29 Step 9 final sign-off PASS)
- **Version:** `v2.0.0`
- **Batch:** `wave-rebuild-2026-12-29` (owner-ordered Wave 1 + Wave 2 rebuild; plan `hc-progress/TOOL-PRIORITY-PLAN.md`)
- **Current Lineage:** Rebuilt by `Freebuff Desktop (Step 1 BUILDER)` → Security review by `Freebuff Desktop subagent (Step 2 SECURITY; CLEAN)` → Lead review by `Freebuff Desktop subagent (Step 3 REVIEWER; CLEAN)` → Fixed by `Freebuff Desktop (Step 3/6 FIXER; FIXED 1)` → QA by `Freebuff Desktop subagent (Step 5 TESTER; CLEAN)` → PR Review by `n/a (direct push to main)` → Final Sign-off by `Freebuff Desktop auditor (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security CLEAN · 3 Lead+Fix CLEAN (FIXED 1; 0 Accepted) · 4 Gate OK (304 passed; GATE EXIT 0; hc-progress/gate-evidence/gate-2026-12-29-wave-rebuild.txt) · 5 QA CLEAN · 6 Fix n/a · 7 Recheck n/a · 8 PR n/a (direct push to main) · 9 Final PASS (Entry #20) · 10 Close OK`
- **Dist Size:** `233,198 B raw / 61,981 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (exact `P0`, `merge-pdf`):** `PASS` (wave-rebuild QA: exact CSP string, 0 extra requests, 0 storage, 0 CSP violations)
- **Redesign (Design B "Signs"):** `PASS` (wave-rebuild QA: shell, footer panels, theme, 320/768/1280 layout, saved `file://` copy)
- **SHA-256 (`dist/`):** `8a9b0d0cb5f817d74d9b8e96472a9a1634febc3c5fc955613a007353a230e5f8`
- **Last Updated:** `2026-12-29` (Step 9 FINAL_SIGNOFF / SIGN_OFF, Entry #20)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-24 | BUILDER | SELF_SMOKE | Freebuff (backfilled from build report; not re-run) | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Antigravity (Gemini) | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 4 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 4 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 4 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | PASS | PASS | FAIL | FAIL 3 | Entry #5 |
| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Antigravity (Gemini) | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 6 | 7 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | Entry #7 |
| 6 | 8 | 2026-12-26 | TESTER | RE_VERIFY | Codex | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | PASS | UNVERIFIED | FAIL 1 | Entry #8 |
| 6 | 9 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #9 |
| 6 | 10 | 2026-12-26 | TESTER | RE_VERIFY | Codex | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #10 |
| 6 | 11 | 2026-12-26 | TESTER | RE_VERIFY | Codex | PASS | UNVERIFIED | PASS | PASS | UNVERIFIED | PASS | PASS | CLEAN | Entry #11 |
| 8 | 12 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #12 |
| 9 | 13 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #13 |
| 1 | 14 | 2026-12-29 | BUILDER | SELF_SMOKE | Freebuff Desktop | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #14 |
| 2 | 15 | 2026-12-29 | SECURITY | BLIND_AUDIT | Freebuff Desktop subagent | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #15 |
| 3 | 16 | 2026-12-29 | REVIEWER | BLIND_AUDIT | Freebuff Desktop subagent | PASS | PASS | UNVERIFIED | UNVERIFIED | PASS | PASS | UNVERIFIED | CLEAN | Entry #16 |
| 3 | 17 | 2026-12-29 | FIXER | DEPENDENT_REVIEW | Freebuff Desktop | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | Entry #17 |
| 5 | 18 | 2026-12-29 | TESTER | RE_VERIFY | Freebuff Desktop subagent | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | Entry #18 |
| 8 | 19 | 2026-12-29 | PR_REVIEWER | PR_REVIEW | n/a (direct push to main) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #19 |
| 9 | 20 | 2026-12-29 | FINAL_SIGNOFF | SIGN_OFF | Freebuff Desktop auditor | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #20 |

Next: Step 10 Close. Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| F1 | pre | R4 | Med | `[SEC:copy-write]`, `[SEC:merge]`, `[SEC:split]`, `[SEC:stamp]` | bookmarks and `/AcroForm` carried into the output for kept pages; clashing field names renamed; actions and scripts still filtered | `todo/top10-fixes.md` tick + gate; Step 5 QA recheck pending | pre | Fixed |
| F2 | 3 | S2-1 / L3-1 | High | `[SEC:core-cmap]` pdf-core.js L742-818 (shared: merge-pdf, compress-pdf, pdf-editor) | CMap block search by `indexOf`, every match charged to the budget, hex runs and arrays length-bounded | Read-back of the edited block; no test run (no shell); Step 5 QA pending | 1 | Fixed |
| F3 | 3 | S2-2 / L3-2 | High | `[SEC:copy-clone-value]` pdf-core.js (shared) | `/Filespec` and `/EmbeddedFile` dicts and streams dropped; `AF`, `EF`, `EmbeddedFiles` keys skipped; `F`, `FFilter`, `FDecodeParms` removed from stream dicts | Read-back; no test run; Step 5 QA pending | 1 | Fixed |
| F4 | 3 | S2-3 / L3-3 | Med | `[SEC:copy-annotation]` pdf-core.js (shared) | annotation object that is a `PdfRef` or `PdfName` dropped; `AF`, `EF`, `JavaScript`, `RichMediaContent`, `3DD`, `Rendition`, `Sound`, `Movie` keys not copied. Full allowlist rewrite not done | Read-back; no test run; Step 5 QA pending | 1 | Fixed |
| F5 | 3 | S2-4 / L3-4 | High | `[SEC:page-ranges]` merge-pdf.html L523-550 | input capped at 2,000 chars and 500 tokens; whitespace/dash folding made linear | Read-back; no test run; Step 5 QA pending | 1 | Fixed |
| F6 | 3 | L3-5 | Low | Ledger F1 | None. F1 says bookmarks and `/AcroForm` carry over, but `copyPages` writes only `/Type` and `/Pages` in the catalog; omitting them is the safe side | Read of `copyPages` | 1 | Accepted |
| F7 | 3 | L3-6 | Low | Design B / CSP runtime | None. Contrast, 320/768/1280 px, theme and file:// checks not run in Step 3 (no browser) | n/a, left to Steps 4/5 | 1 | Accepted |
| F8 | 5 | R4 | Med | [SEC:copy-write], [SEC:copy-phase2] | Historical carry-over claim not confirmed; accept omission of Outlines/AcroForm because the new catalog excludes them and avoids carrying their behavior. | Codex: read copyPages catalog and confirmed current source matches dist. | 1 | Accepted |
| F9 | 5 | S2-1 / L3-1 | High | [SEC:core-cmap] pdf-core.js L742-828 | No further edit; confirm bounded block scanning and charge-before-continue fix. | Codex Node/VM: missing end tags and 240 KB hex <1 ms; duplicate/invalid/reversed entries charged 4 ticks. | 1 | Fixed |
| F10 | 5 | S2-2 / L3-2 | High | [SEC:copy-clone-value] pdf-core.js L2522-2590 | No further edit; confirm Filespec/EmbeddedFile, AF/EF/EmbeddedFiles and stream external-file keys are filtered. | Codex Node/VM: synthetic page/resources payload copied and serialized; prohibited keys and payload absent. | 1 | Fixed |
| F11 | 5 | S2-3 / L3-3 | Med | [SEC:copy-annotation] pdf-core.js L2670-2724 | No further edit; confirm bare name/ref and active/media key rejection. Accept residual denylist because generic clone/action filtering applies and targeted regressions found no bypass. | Codex Node/VM: attachment/name/ref dropped, safe Text retained, listed active/media payload markers absent. | 1 | Fixed |
| F12 | 5 | S2-4 / L3-4 | High | [SEC:page-ranges] merge-pdf.html L517-553 | No further edit; confirm 2000-character/500-token caps and linear normalization. | Codex Node/VM: 100k-token/whitespace and 501-token inputs refused <1 ms; spaced Unicode dash accepted. | 1 | Fixed |
| F13 | 5 | L3-5 | Low | Ledger F1; [SEC:copy-phase2] pdf-core.js | Accept safe omission of bookmarks/AcroForm; F1 historical text remains append-only and is superseded by R4 acceptance above. | Codex: catalog creates only Type/Pages; source/dist equivalence verified. | 1 | Accepted |
| F14 | 5 | L3-6 / Q5-2 | Med | [SEC:events] L1835; [SEC:theme] L1921; [SEC:web-only] L1961 | Reopen deferred runtime evidence: fresh request log, Big 5 browser paths, 320/768/1280 theme/keyboard/overflow and saved file execution are still unverified. | Codex: Playwright Chromium launch failed spawn EPERM; prior gate is not a replacement for these interactions. | 1 | Reopened |
| F15 | 5 | Q5-1 | Med | footer merge-pdf.html L438-447; [SEC:web-only] L1961 | New QA finding: footer has no ledger link. Add audit/merge-pdf/AUDIT.md link in Step 6. | Codex: source/footer has zero links; in-memory build equals dist. | 1 | Reopened |
| F16 | 5 | Q5-3 | Low | Zone 2 .page-sheet / ::after merge-pdf.html L190-191 | New QA finding: three hard-coded color declarations bypass shared tokens; use appropriate shared tokens in Step 6. | Codex: static CSS review; only root token definitions should contain palette hex colors. | 1 | Reopened |
| F17 | 7 | S2-1 / L3-1 | High | `[SEC:core-cmap]` pdf-core.js L741-817 | Rechecked: linear `indexOf` block scan, charge-before-continue, and bounded hex/array patterns confirmed. | Antigravity (Gemini): block read + Node check (20k missing-end tags 2 ms; 4 invalid entries charged 4 ticks). | 1 | Fixed |
| F18 | 7 | S2-2 / L3-2 | High | `[SEC:copy-clone-value]` pdf-core.js L2542-2590; `[SEC:copy-phase2]` L2715-2745 | Rechecked: `/Filespec`/`/EmbeddedFile` dicts & streams dropped, `AF`/`EF`/`EmbeddedFiles` skipped, stream `F`/`FFilter`/`FDecodeParms` deleted. | Antigravity (Gemini): block read + Node `copyPages`/`writePdf` check (0 leaked markers). | 1 | Fixed |
| F19 | 7 | S2-3 / L3-3 | Med | `[SEC:copy-annotation]` pdf-core.js L2678-2725 | Rechecked: `PdfRef`/`PdfName` dropped and `AF`/`EF`/`JavaScript`/`RichMediaContent`/`3DD`/`Rendition`/`Sound`/`Movie` stripped; residual denylist accepted with `cloneValue` + `sanitiseAction` guards. | Antigravity (Gemini): block read + Node check (`PdfName`/`PdfRef` dropped, active/media keys absent, safe `Text` kept). | 1 | Fixed |
| F21 | 6 | Q5-1 | Med | footer merge-pdf.html L438-440 | Added `<p data-web-only>` with a link to `audit/merge-pdf/AUDIT.md` at the top of the footer | Read-back; same markup as compress-pdf; no build run | 1 | Fixed |
| F22 | 6 | Q5-3 | Low | Zone 2 `.page-sheet` / `::after` merge-pdf.html L190-191 | Three hard-coded colors replaced by `var(--bg)` and `var(--line)` | Read-back; both tokens exist in light and dark roots; no build run | 1 | Fixed |
| F23 | 6 | Q5-2 | Med | [SEC:events] L1835; [SEC:theme] L1921; [SEC:web-only] L1961 | None. Needs a browser-capable environment; this session has none | n/a | 1 | Reopened |
| F20 | 7 | S2-4 / L3-4 | Med | `[SEC:page-ranges]` merge-pdf.html L517-552 | Rechecked: 2,000-char & 500-token caps and linear whitespace/dash folding confirmed. | Antigravity (Gemini): block read + Node check (50k spaces 0 ms refused, 501 tokens refused, valid Unicode dash accepted). | 1 | Fixed |
| F24 | 6 | Q5-1 | Med | footer merge-pdf.html L438-440; [SEC:web-only] | Rechecked round 1: footer audit ledger link exists inside data-web-only markup in source and current dist. No source change in this pass. | Codex: targeted source/dist markup assertions verify exact GitHub audit/merge-pdf/AUDIT.md destination, label and data-web-only ancestor; local ledger exists. | 1 | Fixed |
| F25 | 6 | Q5-3 | Low | Zone 2 .page-sheet / ::after merge-pdf.html L190-191 | Rechecked round 1: all three page-sheet color declarations use shared bg/line tokens in source and current dist. No source change in this pass. | Codex: targeted CSS assertions confirm background var(--bg), border var(--line), pseudo-element background var(--line), and no remaining hex colors in either rule. | 1 | Fixed |
| F26 | 6 | Q5-2 | Med | [SEC:events] L1835; [SEC:theme] L1921; [SEC:web-only] L1961 | Round 2: no source or shared edit. The finding is missing runtime evidence (request log, Big 5 UI, theme/keyboard/overflow at 320/768/1280, file://), not a code defect. Needs a browser-capable environment | n/a; no browser in this session | 2 | Reopened |
| F27 | 6 | Q5-2 | Med | [SEC:events]; [SEC:theme]; [SEC:web-only] (deferred runtime evidence) | Round 2 evidence recheck only: fixer reports no source/shared changes and no new browser evidence. Q5-2 remains Reopened; no fixed block exists to retest. | Codex: read round 2 fixes section and ledger F26. No browser retry or runtime test; request log, Big 5 UI, three-width theme/keyboard/overflow and file execution remain unverified. | 2 | Reopened |
| F28 | 6 | Q5-2 | Med | [SEC:events]; [SEC:theme]; [SEC:web-only] (L3-6 deferred runtime evidence) | Round 3: close Q5-2 and its L3-6 runtime deferral using completed router Chromium evidence for requests/storage/errors, Big 5 inputs and merge download, theme/first-Tab/three-width overflow, and saved file execution. No source edit. | Codex reviewed batch-02-browser-qa.txt L70-85 (16 PASS lines), confirmed gate copy matches, and verified normalized current dist SHA-256 equals manifests/tools.json. Router run: merged-2-files.pdf, 748 B; zero outside/extra requests, errors or storage writes; saved copy hides all 3 web-only elements and makes zero HTTP requests. | 3 | Fixed |
| 10 | 3 | W-S1 | Low | [SEC:file-names] pdfBaseName | Download name strips bidi, zero-width, U+061C and BOM marks | Independent review + rebuild verify (304 passed) | 1 | Fixed |


---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff Desktop (Claude)` (`2026-12-24`)
- **Action Taken:** `src/merge-pdf.html` built; build report `reports/review/merge-pdf-build.md`. Top-10 rank 5 pilot page brought to the v2 standard with design B "Signs"; behaviour unchanged. Lead finding R4 (Med) fixed in `top10-fixes.md`. **High-risk (PDF copier/writer).** **Backfilled from the build report on 2026-12-25; the builder step was not re-run.**
- **Fixes:** pre-ledger F1 (Step `pre` rows in the Fix Log); none in this step
- **Findings:** none in this step; pre-ledger fixes are in the Fix Log (Step `pre`).
- **Rubric Findings:** Build report states: 4 zones present, exact `P0` CSP line, `[SEC:]` anchors, JSDoc headers on functions, one `MSG` object. Not re-run by the router, so all rubric scores stay `UNVERIFIED` and the verdict stays `DRAFT` until the gate and reviewer steps run.
- **Handoff Notes for Next Step:** Step 2 SECURITY (P0, **high-risk PDF copier**): per doc 08 section 3 this page swaps the Step 2 / Step 5 models. Focus on the shared `pdf-core.js` copy path, stamp text encoding (L657, L1679), range text parsed not evaluated (L1371), file/ZIP/output limits (L848-858) and bookmarks/AcroForm carry-over.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Blind security audit of `src/merge-pdf.html`, `src/_shared/pdf-core.js` (inlined at L454), and `reports/review/merge-pdf-build.md`; wrote `reports/review/merge-pdf-security.md`. No source files edited.
- **Fixes:** none
- **Findings:** 4 open findings (2 High, 2 Med) in `reports/review/merge-pdf-security.md`: `S2-1` (High, ReDoS + uncharged loop in `pdf-core.js` `parseCMap()`), `S2-2` (High, `/Type /Filespec`, `/Type /EmbeddedFile`, `/AF`, `/EF`, and stream external-file `/F`/`/FFilter`/`/FDecodeParms` survive `copyPages()`), `S2-3` (Med, `cloneAnnotation()` denylist instead of allowlist + 1-hop `getObj()` without rejecting `PdfRef`/`PdfName`), `S2-4` (Med, O(N^2) ReDoS in `parsePageRanges()` `/\s*-\s*/g` + uncapped range/token expansion).
- **Rubric Findings:** Static CSP exact P0 (L32) with zero network/storage/`innerHTML`/`eval`/`document.write` sinks (`CSP/0-Net: PASS` statically; runtime zero-network remains for Step 4/5). DOM writes use `textContent`; file name/type/size checked before read (L997-1002); file/batch/ZIP/output/scratch limits (L848-858) enforced pre-allocation; stamp WinAnsi + `serialiseString` encoding (L657-711, L1679) blocks PDF operator injection; range text is parsed not evaluated (L1371); null-prototype dictionaries prevent prototype pollution. Note on F1: neither `/Outlines` nor `/AcroForm` carry-over exists in current `src/merge-pdf.html` or `src/_shared/pdf-core.js` (output catalogs only set `/Type /Catalog` and `/Pages`, while `/Widget` annotations are copied without `/Parent`); omitting them avoids form/outline script exposure, though F1 in the Fix Log does not match the current source.
- **Handoff Notes for Next Step:** Step 3 REVIEWER (`BLIND_AUDIT`) then FIXER (`DEPENDENT_REVIEW`, Claude Sonnet): write `reports/review/merge-pdf-lead.md` before reading `reports/review/merge-pdf-security.md`, then fix `S2-1`..`S2-4` (note `S2-1`..`S2-3` are in shared `src/_shared/pdf-core.js` and `S2-4` is in `src/merge-pdf.html`), and verify the F1 `/Outlines` & `/AcroForm` discrepancy against the live source.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Blind read of the build report tag table, `[SEC:]` anchors (28, match the table), shared `pdf-core.js` (`parseCMap`, `copyPages`, actions, annotations, `serialiseString`), `parsePageRanges`, stamp code. Wrote `reports/review/merge-pdf-lead.md` before opening the security report. No browser or shell in this session, so no runtime check.
- **Fixes:** none in this row
- **Findings:** L3-1 High (CMap ReDoS and uncharged loops), L3-2 High (Filespec/EmbeddedFile/AF/EF and stream `/F` survive copy), L3-3 Med (annotation denylist, bare ref/name result), L3-4 High (page-range ReDoS and uncapped tokens), L3-5 Low (ledger F1 does not match source), L3-6 Low (Design B runtime unrun). L3-1..L3-4 match S2-1..S2-4 from Step 2.
- **Rubric Findings:** Static sink scan clean (no innerHTML, eval, storage or network calls in the page). Stamp text is WinAnsi-encoded and escaped. Runtime rows stay `UNVERIFIED`.
- **Handoff Notes for Next Step:** FIXER pass below.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the security report after the lead report. Fixed S2-1..S2-4 in the named blocks only: `src/_shared/pdf-core.js` (`[SEC:core-cmap]`, `[SEC:copy-clone-value]`, `[SEC:copy-annotation]`; shared with compress-pdf and pdf-editor) and `src/merge-pdf.html` (`[SEC:page-ranges]`). Wrote `reports/review/merge-pdf-fixes.md`.
- **Fixes:** F2, F3, F4, F5 (Fixed); F6, F7 (Accepted, Low)
- **Findings:** none new. F4 is a partial hardening: the full annotation allowlist rewrite was not done.
- **Rubric Findings:** No test, build or `node --check` was run (no shell). Fixes verified by reading the edited blocks only; Security stays `UNVERIFIED` until the gate and Step 5 QA.
- **Handoff Notes for Next Step:** Step 4 gate must run `node --check` and the build so the inlined pdf-core.js change is checked in merge-pdf, compress-pdf and pdf-editor. Step 5 QA (Codex): CMap with missing end tags, PDFs with embedded files or `/AF`, page range of 100k tokens, normal merge/split/stamp still work.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Targeted re-verification only; read the named build/lead/fixes/security reports and gate log. Ran nine isolated Node/VM regression groups; no source edits, full-suite rerun, external requests, commit or push.
- **Fixes:** F8-F16 recheck rows: R4 and L3-5 Accepted; S2-1/L3-1 through S2-4/L3-4 Fixed; L3-6 reopened as Q5-2. Residual annotation denylist accepted because generic clone/action filtering applies and targeted tests found no bypass.
- **Findings:** Q5-1 Med: footer lacks required ledger link. Q5-2 Med: deferred runtime checks still unverified after Chromium launch failed with spawn EPERM. Q5-3 Low: page-card CSS uses three hard-coded colors instead of shared tokens. New QA findings use Reopened in the Fix Log to represent unresolved work within the allowed status vocabulary.
- **Rubric Findings:** 1 CSP/0-Net UNVERIFIED (static exact P0/no sinks; fresh request log blocked); 2 Security PASS (reported fixes only); 3 Big 5 UNVERIFIED (logic cases pass, browser paths blocked); 4 A11y/Theme UNVERIFIED (320/768/1280, keyboard/theme/overflow/file execution blocked); 5 Size PASS (180221 B raw, manifest 48338 B gzip); 6 Sync PASS (in-memory include/minify equals stamped dist and manifest digest); 7 Redesign FAIL. Token contrast minimum 6.82:1; rendered contrast remains unverified. Anti-slop package unavailable locally; no install attempted.
- **Evidence:** CMap missing end tags/240 KB hex <1 ms and invalid/duplicate/reversed entries charged; embedded files/AF/EF/external stream keys stripped; annotation name/ref/attachment dropped and safe Text retained; 100k-token/whitespace and 501-token ranges refused <1 ms. Empty/wrong-type/>150 MiB guards refuse before reading; normal PDF read/copy/write/extract, split/order/rotation, ZIP signature and WinAnsi/literal-escaping helpers pass.
- **Handoff Notes for Next Step:** Verdict FAIL 3; report reports/review/merge-pdf-qa.md, receipt reports/merge-pdf.json (final_signoff PENDING, Big 5 PENDING). Step 6 fixes Q5-1/Q5-3 and obtains browser-capable execution for Q5-2; Step 7 rechecks. Gate log records 49 passed / GATE EXIT 0; no Step 4 ledger row added. R4's old Fixed row is superseded by acceptance of safe omission, not confirmation of the historical feature claim.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Round 1 security recheck of only the fixed security blocks named in `reports/review/merge-pdf-fixes.md` (`src/_shared/pdf-core.js` `[SEC:core-cmap]`, `[SEC:copy-clone-value]`, `[SEC:copy-annotation]`, `[SEC:copy-phase2]`; `src/merge-pdf.html` `[SEC:page-ranges]`). Ran targeted local Node checks against all four fixes; appended recheck section to `reports/review/merge-pdf-security.md`. No source files edited.
- **Fixes:** none (recheck only; appended Fix Log rows F17–F20 confirming `S2-1`..`S2-4` Fixed)
- **Findings:** none new; `S2-1`, `S2-2`, `S2-3`, `S2-4` all verified `Fixed` (for `S2-3`, concrete bypasses fixed and residual denylist accepted with `cloneValue` + `sanitiseAction` enforcement).
- **Rubric Findings:** Security `PASS` (scoped recheck of fixed blocks); all other columns stay `UNVERIFIED` in this pass.
- **Handoff Notes for Next Step:** Security round 1 is `CLEAN`. Open QA findings `Q5-1` (footer ledger link), `Q5-2` (browser runtime verification), and `Q5-3` (page-card CSS hard-coded colors) still require Step 6 fixes and QA recheck.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Round 1 fixes for QA findings Q5-1 and Q5-3 in `src/merge-pdf.html` only. No shared file edit was needed. Did not run the build, commit or push. The receipt `reports/merge-pdf.json` passed the gate check, so it was left unchanged.
- **Fixes:** F21 Q5-1 Fixed (footer ledger link added, `data-web-only`); F22 Q5-3 Fixed (`.page-sheet` and `::after` colors now use `--bg` and `--line`); F23 Q5-2 stays Reopened.
- **Findings:** Q5-2 cannot be closed here: this session has no browser, so the request log, Big 5 UI, theme/keyboard/overflow at 320/768/1280 and file:// checks stay UNVERIFIED.
- **Rubric Findings:** all columns UNVERIFIED in this pass (edits read back only; no test run).
- **Handoff Notes for Next Step:** The dist is stale until the build runs. Step 7 and Step 5 recheck need a rebuild first. Q5-2 needs a browser-capable environment.

### Entry #8 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1 recheck limited to Q5-1 footer markup and Q5-3 page-card CSS named Fixed in reports/review/merge-pdf-fixes.md. Ran targeted assertions against those blocks in source and current dist. No source edits, shared-code retest, full suite, browser retry, commit or push.
- **Fixes:** F24 Q5-1 Fixed: View Audit Ledger targets the exact GitHub ledger path inside data-web-only markup and local ledger exists. F25 Q5-3 Fixed: all three color declarations use shared bg/line tokens; neither CSS rule contains raw hex colors. Both fixes are present in current dist.
- **Findings:** No new findings. Q5-2 remains Reopened from F23, carried forward without retesting because no runtime fix or browser evidence was supplied. This pass does not close request logging, Big 5 UI, 320/768/1280 theme/keyboard/overflow or saved file execution.
- **Rubric Findings:** Scoped Sync PASS (both fixed blocks in dist; normalized stamp equals manifest); CSP/0-Net, Security, Big 5, A11y/Theme, Size and overall Redesign UNVERIFIED in this limited pass. Existing Step 7 security CLEAN is preserved; no security blocks rechecked here.
- **Artifacts:** Appended round 1 section to reports/review/merge-pdf-qa.md ending FAIL 1. Refreshed receipt steps, all ledger fix rows, effective finding counts and QA signer. Current dist digest is d2df3f11d84464b066c52a341409dceed4f97f6efce2df3b90fb38e2c9076fec; metadata sizes are 180404 B raw / 48369 B gzip. These supersede the fixer's stale-dist note, based on current artifact inspection; no rebuild was run here.
- **Handoff Notes for Next Step:** Verdict FAIL 1. Q5-1 and Q5-3 are closed; Q5-2 requires browser-capable runtime verification. Big 5 and final_signoff remain PENDING.

### Entry #9 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Round 2. Read the brief, QA, security and fixes reports and the gate log. The only open finding is Q5-2. No edit to `src/merge-pdf.html` or `src/_shared/pdf-core.js`. Did not run the build, commit or push. Receipt `reports/merge-pdf.json` passed the gate check (RECEIPT CHECK OK), so it was left unchanged.
- **Fixes:** None. F26 Q5-2 stays Reopened.
- **Findings:** Q5-2 is missing browser evidence (request log, Big 5 UI, theme/keyboard/overflow at 320/768/1280, file:// run), not a code defect. A source edit would not close it.
- **Rubric Findings:** all columns UNVERIFIED in this pass (nothing run).
- **Handoff Notes for Next Step:** Run the Q5-2 checks in a browser-capable environment, or have the router accept the finding with a stated reason.

### Entry #10 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 2 scoped recheck of the QA fix handoff. The round 2 fixes section reports no edits to src/merge-pdf.html or src/_shared/pdf-core.js and no new browser evidence. No newly fixed blocks exist to execute; no source/shared blocks or other pages were read or edited in this pass, and no tests, build, browser retry, commit or push were run.
- **Fixes:** None new. F27 records Q5-2 Reopened after evidence/status review only, superseding F26 without claiming a runtime retest. Q5-1 and Q5-3 retain their round 1 verified Fixed statuses; they were not retested.
- **Findings:** No new findings. Q5-2 still lacks fresh request logging, Big 5 browser paths, theme/keyboard/overflow at 320/768/1280 and saved file execution. A no-change fixer pass supplies no closure evidence.
- **Rubric Findings:** All seven rubric columns UNVERIFIED for this pass because no functional checks were run. Earlier verified results and Step 7 security round 1 CLEAN remain historical evidence, not new results.
- **Artifacts:** Appended round 2 section to reports/review/merge-pdf-qa.md ending FAIL 1. Refreshed receipt steps, complete ledger fix_log, fix_rounds=2 and QA signer. Existing dist hash retained; no distribution integrity check was rerun. Big 5 and final_signoff remain PENDING.
- **Handoff Notes for Next Step:** Verdict FAIL 1. Obtain browser-capable runtime evidence for Q5-2 before another closure recheck; no source fix is claimed or requested by this evidence-only pass.

### Entry #11 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 3 scoped evidence recheck for Q5-2 / L3-6. Read the fixes report and router browser supplement, verified all 16 merge-pdf PASS lines at reports/review/batch-02-browser-qa.txt L70-85 match the gate copy, and checked current dist stamp against the manifest. Browser actions were run by the router on current dist over 127.0.0.1 plus a saved file copy; no independent browser rerun, source edit, full-suite run, build, commit or push here.
- **Fixes:** F28 Q5-2 Fixed, including the L3-6 runtime deferral. Evidence now supplies the missing verification; no code fix was needed. Q5-1 and Q5-3 retain their round 1 verified Fixed status and were not retested.
- **Evidence:** Outside/extra requests=0; localStorage/sessionStorage/cookie writes=0; page/console errors=0 before and after inputs/run. Theme light/dark/back; first Tab focuses skip link; no overflow at 320/768/1280 in light/dark. Empty-file message, wrong-type refusal/action disabled, hostile name with no injected image/dialog, normal-file acceptance, and merged-2-files.pdf download (748 B). Saved file: page errors=0, all 3 web-only elements hidden, HTTP requests=0, theme toggle works.
- **Findings:** No new or unresolved findings; Q5-2 is closed by the supplied evidence. Existing R4 and L3-5 acceptances retain their stated reasons. Keyboard verification is limited to the router's recorded first-Tab skip-link interaction; no claim of additional unrecorded key testing.
- **Rubric Findings:** CSP/0-Net PASS; Big 5 PASS; A11y/Theme PASS for recorded interactions; scoped Sync PASS for artifact stamp/manifest integrity; Redesign PASS combining prior verified static fixes with current runtime evidence. Security and Size UNVERIFIED in this pass because those checks were not rerun; prior security and size evidence remains in the ledger.
- **Artifacts:** Appended round 3 QA section ending CLEAN; receipt big_5_tests=PASS, fallback_tests=n/a, QA signer CLEAN, current sha256_dist=d2df3f11d84464b066c52a341409dceed4f97f6efce2df3b90fb38e2c9076fec, complete fix_log and effective finding counts updated. Final_signoff remains PENDING for owner-run Step 9. Historical rows and detailed entries preserved.
- **Handoff Notes for Next Step:** Verdict CLEAN. Step 8 PR review is next; Step 9 final sign-off remains owner-run. No runtime blocker remains from Q5-2.

### Entry #12 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #2 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/2), head commit `6728ba2c7033`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-02-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #13 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read this ledger, `reports/merge-pdf.json`, `merge-pdf-fixes.md`, `batch-02-gate.txt`, `batch-02-pr.md`, `reports/token-log.tsv`, `todo/batch-02-STATUS.md` and the batch-02 lines of `nightly-2026-12-26.md`. No source read (no finding disputed); no source, dist or STATUS edits.
- **Checks:** No single row has all seven PASS from a non-fixer, but every column does. Security PASS comes from Antigravity (Gemini) Pass #6 (CLEAN); the later Step 6 edits touched only the footer and CSS, not security blocks. Size PASS comes from Codex Pass #5; current 180,404 B is far under budget. The other five columns are PASS from Codex Pass #11. 9 findings: 7 Fixed, 2 Accepted (R4 and L3-5: bookmarks and AcroForm are safely omitted; agreed by Codex). No High or Med finding is open. Gate log is the latest run: dist `d2df3f11d844` matches the snapshot, 49 tests, GATE EXIT 0, browser supplement 16/16 PASS, receipt check OK after QA round 3. Token log has the Step 2, 3, 5, 6 and 7 lines. Step 8 is `n/a` (owner skip, PR #2 open, CI passed).
- **Process:** The first Step 3 run edited `src/_shared/pdf-core.js` without approval. The runner flagged it as an integrity breach and restored the files (token log L75). The rerun had router approval (`merge-pdf-fixes.md` "Shared change (router approved)") and its integrity check was OK (gate L92). The breach is resolved, not open. Carry-over: `pdf-editor` (not in this batch) inlines the changed `pdf-core.js`. Its dist was rebuilt and passed the gate, but its ledger has no recheck of this change.
- **Snapshot fix:** The Steps marks for Step 3 (`FIXED 4`) and Step 6 (`FIXED 2; …`) did not match the receipt (`OK (FIXED 4)`, `CLEAN (FIXED 2; …)`). They now match. Status changed from `CLEAN` to `PASS`.
- **Fixes:** none. Receipt: `final_signoff` PASS, `signers.pr_reviewer` and `signers.final` added, `9_final` PASS.
- **PASS** — `merge-pdf` signed off for batch-02.
- **Handoff Notes for Next Step:** Step 10 Close. Owner: schedule a `pdf-editor` recheck of the shared `pdf-core.js` change.

### Entry #14 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff Desktop` (`2026-12-29`)
- **Action Taken:** Rebuilt `src/merge-pdf.html` for the wave rebuild (P0 profile, trust copy and features per the Wave plan). Build report: `reports/review/merge-pdf-build.md`. Built with `scripts/build_and_stamp.py`; `--verify` exit 0.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** all rows UNVERIFIED at build time; verified by the later steps.
- **Handoff Notes for Next Step:** Step 2 SECURITY review.

### Entry #15 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Freebuff Desktop subagent` (`2026-12-29`)
- **Action Taken:** Independent read-only security review of `src/merge-pdf.html`, the shared includes, the exact CSP string and the model registry. Report: `reports/review/wave-rebuild-security.md`.
- **Fixes:** none.
- **Findings:** Low items on this page: W-S1. No High or Med.
- **Rubric Findings:** CSP/0-Net PASS (exact P0 policy; no network, no storage, no HTML sinks); Security PASS; other rows UNVERIFIED (out of Step 2 scope). Verdict: CLEAN.
- **Handoff Notes for Next Step:** Step 3 LEAD review and FIX; merge Low items into the fix round.

### Entry #16 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Freebuff Desktop subagent` (`2026-12-29`)
- **Action Taken:** Independent lead review of claims vs code, trust copy, rules, manifest/index/category match and receipt match. Report: `reports/review/wave-rebuild-lead.md`.
- **Fixes:** none in this row.
- **Findings:** none on this page. Med W-L1 (fun fact contradicts the page) on the two P1 pages only.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Size PASS (dist size, sha and receipt match); Sync PASS (manifest, index and category rows match); Big 5 and A11y/Theme UNVERIFIED (browser QA is Step 5). Verdict: CLEAN.
- **Handoff Notes for Next Step:** Step 3 FIXER applies the smallest edit per finding.

### Entry #17 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Freebuff Desktop` (`2026-12-29`)
- **Action Taken:** Merged the security, lead and QA reports; applied the smallest edit per finding in the named block. Report: `reports/review/wave-rebuild-fixes.md`. Rebuilt; `--verify` exit 0.
- **Fixes:** W-S1 Low Fixed (ledger Fix Log rows 10 to 10).
- **Findings:** none open; accepted items carry their reason in the Fix Log.
- **Rubric Findings:** all rows UNVERIFIED until Step 5 QA and the gate.
- **Handoff Notes for Next Step:** Step 4 gate and Step 5 QA.

### Entry #18 — Step 5 — `TESTER` (`RE_VERIFY`) — `Freebuff Desktop subagent` (`2026-12-29`)
- **Action Taken:** Independent browser QA on the built dist over 127.0.0.1 in Chromium: generic batch 25 checks on this page (load, 0 errors, 0 extra requests, no storage, theme, 6 layouts 320/768/1280 light+dark, tiny controls, focus ring, Tab order, empty input, wrong type, hostile file name), page-specific happy path, extra batch. Full results: `reports/review/wave-rebuild-qa.md`. Full gate: 304 passed; GATE EXIT 0; hc-progress/gate-evidence/gate-2026-12-29-wave-rebuild.txt.
- **Fixes:** none in this row.
- **Findings:** none on this page.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS (main actions ran on the built dist); A11y/Theme PASS (theme, focus, keyboard, 320/768/1280); Size PASS; Sync PASS (stamp matches manifest); Redesign PASS (design B shell, footer panels, saved copy). Verdict: CLEAN.
- **Handoff Notes for Next Step:** Step 6 fix for the QA Low note where present, then Step 8 PR review.

### Entry #19 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (direct push to main) (`2026-12-29`)
- **Action Taken:** No pull request. The owner asked to deploy straight from `main` after the rebuild. Report: `reports/review/wave-rebuild-fixes.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a`.
- **Rubric Findings:** No PR review. Gate and QA results unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF.

### Entry #20 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Freebuff Desktop auditor` (`2026-12-29`)
- **Action Taken:** Read this ledger (snapshot, rubric rows, Fix Log, Entries), `reports/merge-pdf.json`, `reports/review/merge-pdf-build.md`, the three independent wave reports (`wave-rebuild-security.md`, `wave-rebuild-lead.md`, `wave-rebuild-qa.md`), `reports/review/wave-rebuild-fixes.md` and the gate log `hc-progress/gate-evidence/gate-2026-12-29-wave-rebuild.txt` (304 passed, GATE EXIT 0). No source read; no finding disputed.
- **Checks:** Step 2 security CLEAN (0 High, 0 Med); Step 3 lead CLEAN; Step 5 QA CLEAN; every fixed finding has a Fix Log row and a recheck in the gate or QA; accepted Low items carry their reason. No High or Med finding is open. Dist SHA-256 matches the snapshot. Step 8 is `n/a` (direct push to main, as the owner asked).
- **Fixes:** none. Receipt: `final_signoff` PASS, `signers.final` set, `9_final` PASS, `10_close` OK.
- **PASS** — `merge-pdf` signed off for `wave-rebuild-2026-12-29`.
- **Handoff Notes for Next Step:** Step 10 Close (done).

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/merge-pdf.json` `sha256_dist` `8733f07c0b46` -> `64c2d00c7ce4`; reason: shared pdf-render.js change (T14/T14b); never re-signed; T23 build difference: whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change. Proof and evidence: `reports/review/fix-T05c.md`, fix-T14.md (consumer note) + scripts/verify_T05c_pdf_consumers.spec.js. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/merge-pdf.json` `sha256_dist` `64c2d00c7ce4` -> `8a9b0d0cb5f8`; reason: master fix list changes in `src/merge-pdf.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
