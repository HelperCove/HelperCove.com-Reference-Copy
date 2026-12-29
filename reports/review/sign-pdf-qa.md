# sign-pdf — Step 5 TESTER / RE_VERIFY — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Scope: named fixes/acceptances, targeted isolated source-function checks; existing gate reused (260 passed, exit 0).
Browser blocker: Playwright Chromium launch failed with spawn EPERM; no runtime requests, screenshots or browser assertions were collected.
| Rubric row | Result | Evidence |
|---|---|---|
| 1 CSP/0-Net | UNVERIFIED | Static P2/local worker review; live request log unavailable. |
| 2 Security | FAIL | Q5-1: aggregate canvas budget remains absent. |
| 3 Big 5 | UNVERIFIED | Browser empty, normal, invalid, boundary and hostile-input flows not completed. |
| 4 A11y/Theme | UNVERIFIED | Keyboard, contrast and light/dark at 320/768/1280 blocked by browser launch. |
| 5 Size | PASS | Gate/manifest: 2,365,672 B raw, 754,855 B gzip; no suite rerun. |
| 6 Sync | N/A | No AI twin. |
| 7 Redesign | UNVERIFIED | Static hue-pdf/band/workspace/keep shell present; browser layout/file-copy behavior untested. |
S2-2 confirmed in isolated actual handleFile/resetDocumentState code with mocked DOM/PDF engine: slow A then fast B kept B name/pages/bytes; remove during pending read left doc/bytes null. Browser engine-stage races still unverified.
S2-1 partial checks: actual source functions refused 15,000-pt page, refused 250 MiB + 1 byte, accepted 80 pages, capped a square render to 5,792 x 5,792 = 33,547,264 pixels <= 33,554,432. These are isolated checks, not PDF/browser rendering.
Q5-1 | Med | [SEC:viewer] L1752-1790, L1846-1884; [SEC:file-load] L1695-1717 | Reopen S2-1: pages/canvases accumulate without aggregate budget or offscreen release. Lazy serialized rendering limits concurrency, not retained memory; 250 MB input limit does not bound decoded canvas memory. | Add aggregate/page-count and canvas-side bounds or release offscreen backing stores; verify many-page/extreme-aspect PDFs in browser. | Open
Worked numbers: 80 retained canvases at the tested per-canvas dimensions imply 10,237.8 MiB of RGBA backing storage alone; theoretical calculation, not measured allocation.
L3-1 Accepted: stale builder tag offsets are documented; named anchors locate the blocks. Builder report remains unchanged.
L3-2 Accepted: pixel refusal safely rejects input; reused size wording is cosmetic. Pixel decoding itself not browser-tested.
Fallback: PENDING; missing-worker/engine-failure UI and file:// saved-copy flow not exercised. Worked export/reopen/placement counts remain UNVERIFIED.
Handoff: Step 6 address Q5-1/S2-1; Step 7 run pending browser Big 5, request log, fallback, theme/keyboard/layout/contrast and export worked example in an environment that can launch Chromium.
Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY — round 1 — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Scope: Q5-1/S2-1 only; round 1 diff read first; fixed page-count/observer/release/render blocks rechecked. These IDs track one issue.
PASS (isolated actual source, stubbed page/canvas): near-page render cap 5792x5792 <= 32 MP; queued-away skip; successful offscreen render completion releases to 1x1.
FAIL (same harness): leave view while getPage is pending, then reject or cancel rendering; both retain 5792x5792 offscreen canvas dimensions. No pixel allocation or browser/PDF-engine run.
Static page-count predicate: 0 and 1001 rejected; 1 and 1000 accepted. Offscreen observer release is present.
Q5-1 / S2-1 | Med | [SEC:viewer] L1849-1905 | Reopened: no near recheck after getPage; failure/cancellation skips success-only cleanup. | Recheck near before allocation and guarantee cleanup on all exit paths.
Rubric: CSP/0-Net UNVERIFIED; Security FAIL; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync N/A; Redesign UNVERIFIED. Browser QA and fallback remain pending.
Handoff: Step 6 repair failure/cancellation cleanup, then Step 7 security round 3; receipt validator result follows.
Receipt validation: `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 2 — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Scope: Q5-1/S2-1 only; round 2 diff read first; changed releaseCanvas/queueRender block inspected.
Validation: 8/8 isolated actual-source checks with inert page/canvas stubs passed: visible pixel cap; queued-away skip; leave during getPage without allocation; offscreen render success/failure/cancellation cleanup; visible render failure/cancellation cleanup.
Worked dimensions: successful visible render 5792x5792 <= 32 MP; every tested release 1x1. No real pixel allocation, browser or PDF engine.
Q5-1 / S2-1 | Med | [SEC:viewer] L1849-1907 | Fixed: near recheck after getPage prevents offscreen allocation; catch frees rejected/cancelled render backing stores; successful offscreen release retained. One issue, two IDs.
Rubric: CSP/0-Net UNVERIFIED; Security PASS for scoped findings; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync N/A; Redesign UNVERIFIED. Unchanged prior guards not reread.
Receipt validation: `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
Handoff: pending browser/PDF-engine QA and gate freshness before PR/final signoff. Big 5/fallback and final_signoff remain PENDING.
CLEAN

## Step 6 TESTER / RE_VERIFY — round 3 browser QA — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Owner/F9-1 handoff executed in Chromium; no round 3 fixer section exists (latest source repair round 2). No source edits or full-suite rerun.
Big 5 PASS: empty workspace; two-page normal PDF; damaged PDF and wrong MIME refused; 15000-pt/1001-page boundaries refused; hostile text stays literal (zero injected images).
Fallback PASS: Worker unavailable and constructor failure each show engine-failed status, no page errors; actual Download this tool file:// copy opens two pages, hides web-only sections, makes no outside requests. Temp copy removed.
Q5-1/S2-1 Fixed: real 80-page document has 2 active canvases at start/end; first backing store releases to 1x1 after scrolling away.
Extreme cases: 14400x30-pt page renders 3600x7; 14400-pt square at 300% renders 5792x5792 = 33547264 pixels <=33554432 cap.
Worked example: 1066-byte two-page input + text, typed signature, checkmark (3 items) exports 26365-byte helpercove-signed PDF; exported document reopens/renders as two pages.
Race: delayed slow.pdf then fast.pdf retains fast.pdf/1 page; Remove PDF during delayed open leaves hidden workspace/No PDF.
Network/CSP: zero external requests, zero page errors, zero observed CSP violations; local-only test HTTP server used for actual saved-copy download and stopped.
320/768/1280: light/dark document scrollWidth equals viewport; theme toggles via Enter and Tab traversal works at each width; Ctrl+Z/Y restores text; two footer details closed; local/session storage lengths zero.
Visible DOM text contrast minima: light 7.275:1, dark 9.179:1. Image previews require separate inspection; dark preview fails below.
Q6-1 | High | CSS L155-156; #currentSigImg L307; [SEC:sig-image] L1296 | New open: current signature ink RGB(17,24,39) on dark preview RGB(18,18,18) has 1.056:1 contrast; selected signature nearly invisible. | Use contrasting preview backing while preserving exported signature ink. | Open (receipt status Reopened)
Repro: open PDF; Type QA Signer; Use this signature; switch dark; inspect Current signature preview. Confirmed screenshot and opaque ink pixels vs computed backing color.
F9-1 Fixed: pending browser QA completed; Q6-1 is a distinct newly observed UI defect.
Rubric: CSP/0-Net PASS; Security PASS for scoped findings; Big 5 PASS; A11y/Theme FAIL; Size UNVERIFIED this pass; Sync N/A; Redesign FAIL.
Receipt: big_5_tests PASS, fallback_tests PASS; QA FAIL 1. Keep 7 Recheck CLEAN and historical Step 9 FAIL pending final reviewer rerun.
Receipt validation: `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
Handoff: Step 6 fix Q6-1, targeted contrast recheck, then Step 9 rerun. Source unchanged; no commit/push.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 4 — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Scope: Q6-1 only. Read sign-pdf-diff-r3.md first and latest fixes (repair labeled round 3; no round 4 fixer section); CSS-only preview backing changed to white.
Browser repro completed: open PDF, dark theme, Type QA Signer, Use this signature; sample opaque current-preview ink and computed backing; repeat light.
Dark: ink RGB(17,24,39), backing RGB(255,255,255), contrast 17.739717:1 >=4.5:1 — PASS.
Light: same ink/backing, contrast 17.739717:1 >=4.5:1 — PASS. Signature image data URL identical across theme toggle.
Export: signature placed and PDF exported in both themes, each 19547 bytes. Decoded DeviceRGB stream 291264 bytes; 22572 exact RGB(17,24,39) pixels; checksum 4199349988. Alpha stream 97088 bytes, checksum 1347428119. Both themes match; signature ink preserved.
Q6-1 | High | CSS L155-156; #currentSigImg L307; [SEC:sig-image] L1296 | Fixed: light preview backing restores contrast in both themes without changing signature data or exported ink.
Network: zero external requests and zero page errors during scoped browser flow.
Rubric: CSP/0-Net PASS; Security UNVERIFIED this pass; Big 5 UNVERIFIED this pass; A11y/Theme PASS for repaired contrast; Size UNVERIFIED this pass; Sync N/A; Redesign PASS for repaired preview with round 3 checks retained.
Receipt Big 5/fallback remain PASS from round 3; current QA/Step 6 CLEAN; Step 7 remains CLEAN. final_signoff and historical final signer unchanged.
Receipt validation: `python -I scripts/validate_receipt.py reports/sign-pdf.json` returned `[OK] reports/sign-pdf.json` (exit 0).
Handoff: Step 9 final signoff rerun. No source edits, full-suite rerun, commit or push.
CLEAN
