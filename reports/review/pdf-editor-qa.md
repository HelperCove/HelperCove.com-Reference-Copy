# PDF Editor — Step 5 TESTER / RE_VERIFY
Model: Codex | Date: 2026-12-26 | Batch: batch-03 | Scope: requested reports, source/shared blocks, stamped dist; no source changes.
Gate evidence: batch-03-gate.txt records 49 passed / GATE EXIT 0; full suite not rerun.
Rubric: 1 CSP/0-Net UNVERIFIED; 2 Security FAIL; 3 Big 5 UNVERIFIED; 4 A11y/Theme UNVERIFIED; 5 Size PASS; 6 Sync UNVERIFIED; 7 Redesign FAIL.
Browser attempts via Node REPL and shell both failed: Chromium spawn EPERM; Big 5, request log, keyboard/themes at 320/768/1280, contrast and file:// runtime remain UNVERIFIED; receipt Big 5 PENDING.
Static CSP equals P0; no network/storage/unsafe DOM sinks found. Size 248,487 B raw / 67,306 B gzip (manifest); canonical dist stamp matches 23541a897ca2f9f339a43847f6260603c9703647e3f179c48f88b5346aabf6da.
Design B static: hue-pdf, band → workspace → keep → prose → footer and two closed footer panels present; footer ledger link absent. Visual/token/contrast checks incomplete.
Anti-slop detector UNVERIFIED: package unavailable locally; task prohibits installation network requests; no detector findings claimed.
F3 / S2-4 / L3-1 Fixed confirmed by source/dist inspection: session checks after awaits and before catch cleanup; endJob ignores stale tokens. Browser race not run.
F5 / S2-5 / L3-3 Fixed: null-prototype maps inspected; isolated source helper uses /HCFont1 for constructor and clamps 2,001 characters to 2,000.
Writer refusal passed with maxBytes=32 and custom budget message; source and stamped-dist export fixtures independently reproduced the catalog/link losses below.
| ID | Severity | Location | Evidence / required action |
|---|---|---|---|
| Q5-1 | High | S2-1; shared pdf-core.js:616,1699; pdf-render.js:335 | Still open: ambiguous numeric regex remains in source and dist; authorize shared linear-regex fix. |
| Q5-2 | Med | S2-3; [SEC:render-reader-value], pdf-render.js:183-339 | Still open: isolated reader accepted 8,388,609-character word with zero budget ticks and nesting depth 65; add token, budget and depth guards. |
| Q5-3 | High | F4 / S2-2 / L3-2; [SEC:export], src/pdf-editor.html:2641,2865 | Reopened: maxBytes is fixed 1 GB, export never consults/reserves session remaining, writer scratch is separate; enforce combined live session/export allocation budget. Absolute writer cap alone works. |
| Q5-4 | Med | F1 / R4; [SEC:export], src/pdf-editor.html:2730-2733 | Reopened: real two-page input has Outlines and AcroForm; both source and dist export catalog contains only Type/Pages. Carry retained-page bookmarks and forms safely. |
| Q5-5 | Low | F2 / R5 and F6 / S2-2 dedupe; [SEC:export], src/pdf-editor.html:2642 | Reopened: link from page 1 to retained page 2 disappears in source/dist export (only Widget remains). Reject F6: loop rewrite cost does not justify breaking kept-page links; batch copying/remapping required. |
| Q5-6 | Low | F7 / L3-4; [SEC:pointer]:2352 and [SEC:overlay-stream]:1032 | Reopened: UI appends points without length cap, stream builder allocates all point strings before writer cap. Reject acceptance rationale; bound UI points and builder work before allocation. |
| Q5-7 | Med | Zone 2 footer; src/pdf-editor.html:439-449 | Required Design B ledger link missing; add footer link to this tool audit ledger. |
No Accepted findings upheld; 2 fixes confirmed, 7 current unresolved findings (aliases deduplicated). Receipt preserves historical rows, normalizing legacy F8/F9 Open to schema-valid Reopened.
Next: Step 6 authorized fixes (including shared approval), rebuild/gate as required, then Step 7 browser recheck in an environment that can launch Chromium.
Verdict: FAIL 7

## Step 6 TESTER / RE_VERIFY — round 1 (Codex, 2026-12-26)
Scope: only Q5-3, Q5-5, Q5-6 and Q5-7 fixed blocks; actual isolated source and current stamped-dist functions tested. This is tester round 1; the fixer ledger calls this code-fix round 2.

- Q5-3 Fixed: writer maxBytes/maxScratchBytes captured at 1 GB, 10 MB and 2,162,688 B remaining; combined limits plus 64 KB fit remaining allowance. At 2,162,687 B and 64 KB remaining, export refuses before writer invocation. Source/dist results agree.
- Q5-5 Fixed: real two-page PDF exports kept [0,1], reordered [1,0], deleted-target [0], and duplicated [0,1,0] cases. Links target the retained page after reorder/duplication; deleted-target links disappear. One copyPages call per source; shared content uses one stream reference. The duplicated page alone retains its 90-degree rotation and added overlay. Source/dist results agree.
- Q5-6 Fixed: actual pointer handler grows 19,999 points to 20,000 and rejects the next point; builder emits one move plus 19,999 segments and never reads index 20,000 in a 20,001-point proxy array. Source/dist results agree.
- Q5-7 Fixed: source/dist footer contains the correct audit/pdf-editor/AUDIT.md link inside data-web-only markup; both footer panels remain closed. No external link request made.

Unfixed carry-forward, not re-audited: Q5-1 High (numeric regex), Q5-2 Med (ContentReader bounds), Q5-4 Med (Outlines/AcroForm export). Four rechecked fixes confirmed; three QA findings remain unresolved.
No browser/full-suite rerun, source edits, commit or push. Prior Big 5/request-log/responsive/theme/keyboard/file:// browser checks remain UNVERIFIED; isolated handler tests do not replace them. Final signoff and Big 5 remain PENDING.
Current dist canonical hash matches manifests/tools.json: 79fb6c1b7612cad7806a312b88a224d1104847ba241e7d9716371bb3fae9f6fd. Receipt refreshed from all ledger rows; historical Open statuses normalized to Reopened as before.
FAIL 3

## Step 6 TESTER / RE_VERIFY — round 2 (Codex, 2026-12-26)
Scope: latest Step 6 fixer round 2 handoff and current ledger. The fixer reports no source edits and no newly fixed QA blocks; no implementation tests were eligible for this fixed-block-only recheck. No source/shared blocks were re-audited, and no unchanged tests were rerun.
Status-only recheck: Q5-1 / S2-1 High, Q5-2 / S2-3 Med, and Q5-4 / R4 Med remain Reopened, based on the fixer report and ledger; F46–F48 explicitly record this documentary evidence without claiming implementation verification.
Q5-3, Q5-5, Q5-6 and Q5-7 remain Fixed on tester round 1 evidence, not a new round 2 execution. Findings remain 9 total / 6 fixed / 0 accepted / 3 unresolved; no code-fix round added by this recheck.
All seven rubric columns are UNVERIFIED for this status-only pass. Existing Big 5, request-log, responsive/theme/keyboard, contrast and file:// browser gaps remain UNVERIFIED; Big 5 and final signoff stay PENDING.
Receipt synchronized with every ledger Fix Log row and latest Step 6/7 statuses; legacy Open statuses normalized to Reopened as before. No source edits, suite/browser rerun, build, network request, commit or push.
Next blocker: authorized shared fixes for Q5-1/Q5-2/Q5-4, followed by rebuild/gate and focused QA/security rechecks.
FAIL 3

## Step 6 TESTER / RE_VERIFY — round 3 (Codex, 2026-12-26)
Scope: Q5-1, Q5-2 and Q5-4 newly changed shared/parser/export blocks only. Read fixes report; ledger Entry #14 records shared fixes applied after the no-edit fixer round 3 notes. Tested actual isolated source and current stamped-dist functions; prior closed blocks were not rerun.

- Q5-1 Fixed: all three numeric regex sites are linear and accept 1, -1, +1.25, .5 and 1.; each rejects 2 MiB digits followed by x in 5–14 ms. Actual source/dist ContentReader rejects the same numeric-like operator in 29/22 ms.
- Q5-2 Reopened (Med): word/name/literal/hex tokens over 8 MiB refuse with budget errors and 2,049 ticks; nesting 64 accepts and nesting 66 refuses; injected cancellation propagates. However, a literal containing 40,000 backslash-a escapes returns 40,000 characters with only one tick, while cancellation on tick 2 never runs. Ordinary literal control cancels on tick 2. readLiteral checks p modulo 4096, but two-character escapes keep p odd and skip periodic checks (pdf-render.js:255-289, :262). Source/dist agree. Replace position-modulo charging with a counter or crossed-threshold accounting.
- Q5-4 Reopened (Med): keep/reorder/delete fixtures preserve flat-field FT/T/V and remap/prune bookmarks; deleting the widget page drops its form. An inherited-field fixture loses FT=Tx, T=H inherited customer and V=Alice: Parent is stripped and AcroForm.Fields contains a nameless, typeless Widget. A two-source merge preserves bookmark destinations but both source-B top-level bookmarks retain Parent pointing to the old source outline root (not the catalog root). Source/dist agree. Safely preserve inherited field data and reparent all spliced outline siblings.

Fix Log F54–F56: Q5-1 Fixed; Q5-2 and Q5-4 Reopened. Findings: 9 distinct total / 7 fixed / 0 accepted / 2 unresolved. Prior Q5-3/Q5-5/Q5-6/Q5-7 closures remain on tester round 1 evidence.
Rubric for this focused recheck: 1 CSP/0-Net UNVERIFIED; 2 Security FAIL (Q5-2 budget charging); 3 Big 5 UNVERIFIED; 4 A11y/Theme UNVERIFIED; 5 Size UNVERIFIED; 6 Sync UNVERIFIED; 7 Redesign UNVERIFIED. No browser or full-suite rerun; existing browser gaps and Big 5 PENDING remain.
Current dist canonical SHA-256 matches manifest: 91a3a560de46748ca769efa6f91a9357990a600147eee0863ec7bb6b1fbde267. Receipt includes all historical Fix Log rows (legacy Open serialized Reopened), latest QA FAIL 2 and historical security CLEAN signer status. Final signoff PENDING.
No source edits, build, network request, commit or push. Next: fix Q5-2 escaped-literal charging and Q5-4 inherited forms/merged outline parents, rebuild/gate as required, then focused rechecks and remaining browser QA.
FAIL 2

## Step 6 TESTER / RE_VERIFY — round 4 (Codex, 2026-12-26)
Scope: Q5-2 escaped-literal charging and Q5-4 inherited-field/merged-outline blocks only. Read latest fixes report; it still records pending shared work, but current source and rebuilt dist contain the step-counter, field-inheritance and sibling-reparent changes. Verified implementation directly; no prior closed blocks or full suite rerun.

- Q5-2 Fixed: actual source/dist readLiteral decodes 40,000 ordinary units, two-character escapes, octal escapes and CRLF continuations correctly. Each case charges 10 budget ticks and propagates injected cancellation on tick 2, closing the round 3 escaped-literal bypass.
- Q5-4 Fixed: six real source/dist export cases cover inherited fields kept, reordered, extracted, widget-page deleted, two-source merged, and multi-level field names/local overrides. FT/T/V/DV/Ff/DA/Q survive; root.customer.leaf is preserved, local V wins, nearest-parent Q wins, and retained field references remain attached to retained page annotations. Deleting the widget page removes its field. Merged outline destinations are 0/1/2/3; all Parent and Prev/Next links, root Last and Count=4 are correct.

Fix Log F59–F60: both findings Fixed. All 9 distinct findings now Fixed, 0 Accepted, 0 unresolved; previous closures remain on their recorded earlier evidence. CLEAN applies to this focused finding recheck, not final signoff.
Rubric for this focused pass: 1 CSP/0-Net UNVERIFIED; 2 Security PASS (rechecked budget-control block); 3 Big 5 UNVERIFIED; 4 A11y/Theme UNVERIFIED; 5 Size UNVERIFIED; 6 Sync UNVERIFIED; 7 Redesign UNVERIFIED. No browser/full-suite rerun; existing browser checks remain UNVERIFIED and Big 5 PENDING.
Current canonical dist SHA-256 matches manifests/tools.json: 80e1e75017c0c74a883226e8b20b8e3cbe7a4986316a4cf54a23fe35c28678a7. Receipt refreshed with all Fix Log rows (historical Open serialized Reopened), QA CLEAN and final_signoff PENDING; historical security signer preserved.
No source edits, build, network request, commit or push. Next: independent security recheck of the latest shared changes and outstanding browser QA before PR/final signoff.
CLEAN

## Step 6 TESTER / RE_VERIFY — round 5 (Codex, 2026-12-26)
Full final-source QA evidence review: read the original QA and rounds 1–4, ledger Entries #19–#21, reports/review/batch-03-browser-qa.txt, pdf-editor gate records, and receipt. The router (Freebuff Desktop) ran Chromium and the gate; Codex reviewed the recorded results and did not rerun those browser/gate checks. Earlier Codex real parser/export fixtures remain applicable to the unchanged final artifact.

| Rubric row | Result | Final-source evidence |
|---|---|---|
| 1 CSP/0-Net | PASS | Source/dist CSP exactly P0; router HTTP requests outside=0, own-extra=0; file:// HTTP requests=0; localStorage/sessionStorage/cookies=0; no page/console errors. |
| 2 Security | FAIL | Independent Antigravity round 5, Entry #21 / F64, reports FAIL 1: S7-1 reopens Q5-4/R4 for uncapped inherited T-name expansion. Q5-2/S2-3 and outline reparenting remain Fixed; previous rounds cover other security closures. |
| 3 Big 5 | PASS | Router real Chromium: empty PDF refusal, invalid .txt refusal with export disabled, hostile-name valid two-page PDF shown literally (injectedImg=0, dialogs=0), normal two-page PDF opened, and real helpercove-edited-qa-sample.pdf download (771 B). Earlier actual parser/export fixtures cover valid PDF output, caps, cancellation, inheritance and bookmark/link remapping. |
| 4 A11y/Theme | PASS | Router first Tab focuses a.skip#main; light→dark→back toggle works; no overflow at 320/768/1280 in both themes; file:// theme light→dark works. |
| 5 Size | PASS | Final manifest/gate: 259,206 B raw / 69,945 B gzip, within the tool budget. |
| 6 Sync | PASS | Router rebuilt and verified final source (49 Playwright tests passed, GATE EXIT 0); unchanged canonical dist hash independently matches manifest: 80e1e75017c0c74a883226e8b20b8e3cbe7a4986316a4cf54a23fe35c28678a7. |
| 7 Redesign | PASS | Previously confirmed Design B shell order and Q5-7 footer ledger link; router verifies both themes, no responsive overflow, and saved file:// web-only shown=0/3 (all three hidden), zero HTTP requests and working theme. |

The 17 pdf-editor browser PASS lines match their copies in the gate log. Browser evidence now closes the earlier runtime-UNVERIFIED gaps; it does not close the new security regression. Shared-edit attribution is recorded by router FIXER Entry #20 / F61-F62. The independent security recheck has run, but its actual result is FAIL 1, not CLEAN.
Q5-4/R4 (S7-1, Med) remains open: bounded source and stamped-dist fixtures each turn a 1,356-byte PDF sharing one 4,096-character T across 64 parents and two widgets into two 262,207-character qualified names (524,414 retained characters). No multi-GB test was run. This confirms unbounded cumulative name construction inside copyPages before copyTally/writePdf maxBytes; cap the qualified name before concatenation/allocation.
Fix Log F65 confirms reopening on QA evidence. Findings remain 9 distinct aliases: 8 Fixed, 0 Accepted, 1 Reopened; no code-fix round added. Receipt big_5_tests PASS; security signer FAIL 1; QA FAIL 1. Preserve the original steps.9_final and final_signoff FAIL record from Entry #19.
No source/dist/script/gate/browser-log edits, network requests, build, commit, push or deploy. Next blocker: router-approved S7-1 shared fix, rebuild/gate, independent security R6 and focused QA recheck, then Step 9 final signoff again.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 6 (Codex, 2026-12-26)
Focused S7-1 verification on final source and rebuilt dist. Read router FIXER Entry #23/F66, independent security Entry #24/F67, current browser supplement and 10:31 gate record. The router ran the gate/browser checks and source-equal-copy node suites; Antigravity ran security R6. Codex reviewed those recorded results and independently exercised actual source/dist copyPages fixtures; browser/gate/security checks were not rerun by Codex.

- S7-1 / Q5-4 / R4 Fixed: MAX_FIELD_NAME_CHARS=4096 and nameRoom bound collected parent parts and joined qualified T. The same 1,356-byte input with 64 distinct parents sharing a 4,096-character T and two widgets now yields name lengths [4096,4096], replacing round 5 lengths [262207,262207].
- Seven focused cases pass independently in source and dist: original regression; local T lengths 4094, 4095, 4096 and 8192; 64 empty parent names; normal hierarchy. Every resulting T is at most 4096 characters, local-name precedence is retained within the cap, and customer.name.local is unchanged. Source/dist results agree.
- Independent Antigravity security R6 is CLEAN. Router test_s7_1.cjs reports 3 passed and test_round4.mjs 14 passed, with no failures; router gate rebuilt/verified final dist with 49 Playwright tests passed and GATE EXIT 0. Router browser supplement rerun reports 68 PASS / 0 FAIL, including all 17 pdf-editor lines, matching the post-10:31 gate-log copy.

| Rubric row | Result | Current-artifact evidence |
|---|---|---|
| 1 CSP/0-Net | PASS | Exact P0; router HTTP outside/own-extra requests 0/0, storage ls/ss/cookie 0/0/0, file:// HTTP requests 0 and no page/console errors. |
| 2 Security | PASS | Independent Antigravity R6 CLEAN verifies S7-1; Codex current source/dist regression confirms closure. Earlier recorded security closures remain valid. |
| 3 Big 5 | PASS | Router rebuilt-dist empty/wrong-type/hostile-name/normal PDF cases and real 771-byte export pass; earlier real parser/export fixtures retained. |
| 4 A11y/Theme | PASS | Router first-Tab skip link, theme toggle/back, 320/768/1280 light/dark no overflow, saved file:// theme pass. |
| 5 Size | PASS | Current manifest/gate: 259,540 B raw / 70,037 B gzip, within budget. |
| 6 Sync | PASS | Router rebuilt and verified; Codex independently confirms canonical current-dist hash matches manifest: 2fd582f2c760ab3c04b05c31dbb5f69c188be174c9b04942a991db6f924893e2. |
| 7 Redesign | PASS | Previously verified Design B shell/footer link; latest router themes, viewport widths, file:// web-only shown=0/3 and zero HTTP requests pass. |

F68 records S7-1 Fixed for QA round 6. All 9 distinct findings Fixed, 0 Accepted, none open; fix_rounds 5. Snapshot Status PASS means findings/checks pass with Step 9 final signoff still pending; this Step 6 verdict is CLEAN.
Receipt big_5_tests PASS, QA signer CLEAN (Step 6 round 6; S7-1 fix verified on final source), security signer CLEAN. Snapshot Step 6 FIXED 1 is encoded as CLEAN (FIXED 1; ...) in the receipt because FIXED is not an allowed receipt status prefix. Original steps.9_final, final signer and final_signoff FAIL from the first Step 9 record remain unchanged.
No source/dist/script/gate/browser-log edits, network request, build, commit, push or deploy. Next: repeat Step 9 FINAL_SIGNOFF; only that step can issue final PASS.
CLEAN
