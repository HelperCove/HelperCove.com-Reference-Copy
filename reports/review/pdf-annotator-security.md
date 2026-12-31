# PDF Annotator — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-31 | Model: Codex | Method: static source audit; no runtime tests or network requests.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:selection]+2238-2260 | Pointer moves replace stored annotations before pointerup calls pushUndo, so undo restores the changed position/size rather than the original. | Snapshot the original page before the first mutation; preserve one undo step per gesture. | Open |
| S2-2 | Med | [SEC:render]+1754-1783 | Text spans use system-font widths without scaling to item.width/text advances; selection rectangles can diverge from PDF glyphs and export highlights over the wrong content. | Measure spans and apply viewport-aware advance scaling and rotation per the spec. | Open |
| S2-3 | Med | [SEC:state]+1424-1434 | drawBoxText overrides the specified minFont 7 with max(5,6*unit), and maxFont with max(6,fontPx); actual text-box rendering differs from the required layout constants. | Apply the specified font limits consistently in page units and convert to raster units. | Open |
| S2-4 | Med | [SEC:selection]+2246-2254 | Scanned-page text tools add a rectangular mark but only emit the generic Added message; MSG_SCANNED_DRAW is never used. | Emit the exact spec sentence naming the rectangular tool after a successful scanned-page draw. | Open |

Checks: P0 CSP literal at line 25; all 19 SEC anchors covered by the tag table. File size/type/header checks, Number/finite input checks, fixed download names, confirmation, metadata option, capped export raster and textContent user-data sinks inspected.
No application network/storage or dynamic-code sink found; vendor engines contain dormant sinks, with PDF.js isEvalSupported:false and P0 blocking evaluation/network. JSON snapshots are internal; page-map keys are numeric. No apparent application regex backtracking issue.
Limitations: vendor internals not exhaustively audited; runtime, malformed-PDF resource stress, visual alignment and browser compatibility unverified.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31
Scope: Step 3 diff and fixed security blocks only. Static source recheck plus Node arithmetic; no browser tests, network requests or source changes.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:model]+1846-1850; [SEC:selection]+2260-2275 | Original drag state is supplied to pushUndo; no-op gestures do not push. | None. | Fixed |
| S2-2 | Med | [SEC:render]+1789-1797 | scaleX is clamped to 0.2..5, so PDF advances outside those ratios still do not match selection widths. Natural width 100 with advance 10 produces width 20; advance 1000 produces width 500. | Match PDF advance without arbitrary truncation; verify extreme ratios and zoom/rotation in browser. | Open |
| S2-3 | Med | [SEC:state]+1428-1445 | Minimum 7 and maximum max(7, boxH x 0.62) now convert consistently from points to raster units; arithmetic verified at unit 0.5/1/2. | None. | Fixed |
| L3-1 / S2-4 | Med | [SEC:model]+1909-1926 | Successful scanned-page text-tool creation emits the specified rectangular-tool sentence. | None. | Fixed |
Browser alignment and export appearance remain unverified by this recheck. S2-2 remains the sole open security finding in scope.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-31
Scope: S2-2 only; reviewed diff-r1 and the latest fixes section, then current source lines 1789-1801.
| ID | Severity | Where | Recheck result | Status |
|---|---|---|---|---|
| S2-2 | Med | [SEC:render]+1791-1798 | Removed arbitrary scaleX clamp; uses advance / natural for positive finite ratios with advance/natural guards. Former 10/1000 advance counterexamples now produce widths 10/1000 at natural width 100. | Fixed |
Verification: Static trace plus 16 Node arithmetic/guard checks: advances 10/100/1000 at scales 0.5/1/3; zero/nonfinite natural width, nonpositive/nonfinite advance, and ratio overflow. All passed. No source edits or new files.
Limits: Browser rendering and highlight alignment across zoom/rotation not tested; this is a scoped source/arithmetic recheck, not full browser QA. No open S2 findings remain.
CLEAN
