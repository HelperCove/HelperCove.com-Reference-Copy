# PowerPoint to PDF — Step 5 TESTER / RE_VERIFY — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Scope: lead, fixes, security reports; gate tail; named table/image blocks; no source edits or full-suite rerun.
Q5-1 | Med | [SEC:images] loadImages +2747-2750; mimeForPath +849-851 | S2-2 not fully closed: BMP/SVG/TIFF are accepted but unrecognized headers reach createImageBitmap before the pixel check. | Refuse unbounded formats before decode or implement validated pre-decode dimensions. | Reopened
Evidence: isolated VM stub recorded one decoder invocation for unrecognized BMP bytes, then closed the simulated 100 MP bitmap; this proves check ordering, not actual memory allocation.
S2-1 confirmed Fixed: parser clamps whole spans 1..100 and caps grid/cells; renderer caps columns at 200; VM span=4294967295 returns with one stroke.
S2-2 partial: sequential decode and aggregate accounting exist; synthetic 10000x10000 PNG header causes zero decoder calls. Unsupported-format gap remains (Q5-1).
L3-1 Accepted: white slide paper is intentional in both themes; agree.
L3-2 Accepted: receipt placeholders belong to later stamping/signoff; agree, final signoff pending.
L3-3 Accepted: no-op rethrow has no behavior effect; agree.
Rubric 1 CSP/0-Net: UNVERIFIED — prior gate reports offline/request checks passed; no fresh request log (browser blocked).
Rubric 2 Security: FAIL — Q5-1; all three inline script blocks compile with Node vm.Script.
Rubric 3 Big 5: UNVERIFIED — browser launch failed spawn EPERM before empty/invalid/valid/boundary/hostile input runs.
Rubric 4 A11y/Theme: UNVERIFIED — 320/768/1280 and keyboard/theme checks could not start.
Rubric 5 Size: PASS — manifest 648653 B raw / 246781 B gzip below budgets.
Rubric 6 Sync: N/A — no twin.
Rubric 7 Redesign: UNVERIFIED — shell/body/keep/footer observed in scoped markup; responsive/contrast checks not run.
Worked numbers: 12192000/12700 = 960 pt; 6858000/12700 = 540 pt (16:9); generated PDF page dimensions not browser-verified.
Anti-slop detector unavailable locally; outside package request forbidden; no detector result claimed.
Gate evidence: batch-24-gate.txt reports 260 passed and GATE EXIT 0; full suite not rerun.
Handoff: Step 6 close Q5-1/S2-2; Step 7 run Big 5, actual hostile image/table decks, request log, theme/keyboard/contrast at all three widths and PDF worked example with browser access.
Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY — round 1 — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Q5-1 and S2-2: Fixed. Named diff and current image block confirm refusal of unrecognized headers before createImageBitmap.
Node VM decoder-stub probes: BMP/SVG/TIFF/empty and oversized PNG zero decoder calls; in-budget PNG retained; maximum decoder concurrency one; fourth 36 MP image refused; oversized returned bitmap closed and discarded.
Scope: image fix only; no actual image decoder/browser run. Prior browser Big 5, request logging, responsive/theme/keyboard/contrast evidence remains UNVERIFIED.
Receipt: python -I scripts/validate_receipt.py reports/powerpoint-to-pdf.json — OK (schema validation passed).
CLEAN

## Step 6 TESTER / RE_VERIFY — round 2 — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Scope: owner F9-1 handoff; pending Chromium QA completed on file://. No round 2 fixer lines exist in the fix tail; current round 1 image fix tested.
Q5-1 / S2-2 Fixed: actual PPTX decks with huge PNG header (10000x10000), BMP, SVG and TIFF make zero createImageBitmap calls; conversion completes with placeholders. Canvas-generated 2x2 PNG decodes successfully during conversion.
S2-1 remains Fixed: actual PPTX gridSpan=4294967295 parses as span 100, one table object, no slide error; conversion completes without a hang.
Q5-2 | High | [SEC:parse-shapes]+1576-1577; [SEC:render]+2451 and renderSlide | Valid nonempty slides export blank: geometry remains in EMUs while rendering uses points. Shape x=914400 should be 72 pt. | Normalize geometry consistently across shapes/groups/pictures/tables/connectors before point-space rendering; verify visible output. | Reopened (new open QA issue)
Q5-2 evidence: normal 16:9 deck with text at 1 inch produces 0 nonwhite pixels in converted preview and direct 960x540 render. Diagnostic copy with x/y/w/h divided by 12700 renders 1086 nonwhite pixels; production source untouched.
Big 5: empty PASS (initial state, zero-byte file, zero-slide presentation); invalid PASS (non-ZIP and old .ppt rejected); valid FAIL (downloads readable PDF but slide content blank); boundary PASS (100 slides accepted, 101 refused); hostile PASS for bounded execution and pre-decode refusal (table/image decks above).
Worked PDF: downloaded one-page PDF parsed by pdf-lib: 960x540 pt, Title qa, Creator PowerPoint to PDF. Page dimensions PASS; visible-content check FAIL (Q5-2).
Request log: exactly one request, file:///this repo/src/powerpoint-to-pdf.html; zero external requests, runtime errors or CSP violations throughout the final browser session.
Theme/responsive: light and dark at 320/768/1280, initial and loaded states, no horizontal overflow. Visible enabled text contrast minimum 7.908:1 light / 9.628:1 dark using computed colors and ancestor backgrounds (4.5:1 threshold).
Keyboard: theme Enter and checkbox Space at each width/theme; picker Enter, quality ArrowDown, Convert Enter, Cancel Enter, Escape reset and Download Enter pass.
Design B: hue-text, one H1, band/workspace/keep/prose/footer order, both keep links, ledger link and two closed footer panels verified; file:// web-only blocks hidden. No loaded web fonts, visible gradients or shadows. Mobile result screenshot inspected.
Rubric 1 CSP/0-Net PASS; 2 Security PASS (rechecked hostile bounds); 3 Big 5 FAIL; 4 A11y/Theme PASS; 5 Size PASS (recorded manifest 648656 B / 246793 B); 6 Sync N/A; 7 Redesign PASS.
F9-1 browser-evidence blocker resolved by this run; final signoff remains FAIL pending Q5-2 fix and reviewer rerun. Keep Step 7 Recheck CLEAN.
Harness notes: initial combined harness timed out; rerun in smaller checks. Initial fixture missing Content_Types corrected; invalid embedded PNG replaced with browser-generated PNG before successful decoder check. These are fixture/harness issues, not page findings.
Receipt: big_5_tests FAIL; fallback_tests n/a; final signoff retained; python -I scripts/validate_receipt.py reports/powerpoint-to-pdf.json returned [OK].
Handoff: Step 6 FIXER resolve Q5-2; recheck real slide pixels and PDF content, then rerun Step 9. Q5-1 remains Fixed.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 3 — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Scope: Q5-2 only, diff-r2 and latest round 2 fixer notes (no round 3 fixer section exists); targeted browser regressions. No source changes.
Q5-2 Fixed: identityMap now returns points. Normal text shape x/y=914400 EMU becomes 72/72 pt. Group child x/y=216/216 pt; table/picture/connector frame positions verified in point space.
Normal 16:9 text PPTX converts: 240x135 preview has 76 nonwhite pixels. Downloaded PDF: one 960x540 pt page; Title round3-text; Creator PowerPoint to PDF.
Actual PDF image extracted with pdf-lib: DCT JPEG 2000x1125, 4088 nonwhite pixels. Visually inspected extracted image: readable text QA 960 by 540 at the expected upper-left position. PDF remains rasterized; selectable text is not claimed.
Targeted Big 5 PASS: picker initial/empty file refused; non-ZIP invalid file refused; valid nonempty deck visibly rendered; 100-slide deck accepted / 101 refused; hostile gridSpan=4294967295 capped at 100 and composite conversion completes; unsupported BMP makes zero decoder calls.
Unchanged round 2 hostile PNG/SVG/TIFF and full light/dark 320/768/1280 keyboard/contrast/Design B PASS evidence retained; not rerun outside changed geometry scope.
Network: main conversion session one local file request; isolated picker session five local file navigations. Zero external requests and runtime errors; zero CSP violations in instrumented conversion session.
Rubric this round: CSP/0-Net PASS; Security PASS for tested hostile bounds; Big 5 PASS; A11y/Theme UNVERIFIED (prior round 2 PASS); Size PASS (current manifest); Sync N/A; Redesign UNVERIFIED (prior round 2 PASS).
Harness notes: initial node session required fresh imports; rejection assertions initially targeted hidden picker alerts while editor was active. Correct picker-state rerun confirms visible messages and disabled Convert for empty/invalid/101-slide inputs.
Receipt: big_5_tests PASS; fallback_tests n/a; Q5-2 latest status Fixed; QA signer/Step 6/fix_log synchronized; final_signoff unchanged. python -I scripts/validate_receipt.py reports/powerpoint-to-pdf.json returned [OK].
Handoff: no open QA findings remain; rerun Step 9 FINAL_SIGNOFF. Keep 7 Recheck CLEAN.
CLEAN
