# PowerPoint to PDF — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-27 | Model: Codex | Fixes: none
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:parse-shapes]+1804; [SEC:render]+2561-2571 | Untrusted gridSpan has no integer/upper bound. A single cell with gridSpan=4294967295 drives billions of column allocations on the main thread, bypassing ZIP/slide/canvas caps and blocking Cancel. | Reject non-safe-integer spans and enforce bounded columns/cells and aggregate spans before rendering; defensively bound renderer loops. | Open |
| S2-2 | Med | [SEC:images]+2726-2741 | Promise.all decodes every referenced image at original dimensions and retains all bitmaps. ZIP byte limits and the 4096 slide canvas cap do not bound decoded pixels, allowing a small deck with compressed large images to exhaust memory. | Validate image dimensions/pixel budgets before decode, bound aggregate decoded memory and concurrency, and release images per slide; refuse unsupported unbounded formats. | Open |
Checks: all 20 SEC anchors match the build inventory; CSP at line 25 has connect-src none and the stated P0 directives; sink scan found no HTML-string execution, network or storage calls.
Reviewed: ZIP bounds/local-central consistency, inert XML parsing, relationship targets, map keys, text/shape/table layout, page size/canvas cap, controller downloads and inline library presence.
Evidence S2-1: isolated drawTable VM probe with one span=4294967295 stopped deliberately after 1001 column pushes; no full allocation attempted. Initial uninstrumented empty-column probe hit its 1000 ms VM timeout.
Evidence S2-2: static call-path review; no image bomb executed. Browser conversion/zero-network behavior and vendor provenance were not independently rerun/verified.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
| ID | Severity | Where | Recheck result | Required fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:parse-shapes]+1795-1809; [SEC:render]+2569-2572 | Grid/cell/span caps present; huge-span VM renderer completes with 200 allocated columns. | None for original finding. | Fixed |
| S2-2 | Med | [SEC:images]+2747-2752 | Unknown headers bypass pre-decode budget; BMP decoder stub called once, then oversized bitmap closed. Recognized oversized PNG makes zero decoder calls. | Bound every accepted image before decode, or refuse unknown/unbounded formats. | Reopened |
| Q5-1 | Med | [SEC:images]+2747-2752 | Same remaining issue as S2-2; counted once in verdict. | Complete pre-decode bounds/refusal fix. | Reopened |
Scope: Step 3 diff and round 1 fixes only; no Step 6 fix recorded. No source edits, browser run or actual oversized image decode. Receipt-only condition does not apply.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-27
| ID | Severity | Where | Recheck result | Status |
| --- | --- | --- | --- | --- |
| Q5-1 | Med | [SEC:images]+2747-2749 | Unknown BMP/SVG/TIFF/empty/truncated headers make zero decoder calls; oversized PNG refused before decode. | Fixed |
| S2-2 | Med | [SEC:images]+2747-2757 | Duplicate gap closed. In-budget PNG/GIF/JPEG/WebP headers reach decoder; maximum concurrency one; fourth 36 MP image refused under 120 MP aggregate cap; oversized returned bitmap closed and not retained. | Fixed |
Evidence: isolated Node VM execution of current image loader/header helpers; synthetic headers and decoder stub, no actual oversized allocation. S2-1 unchanged and not rerun this round.
Scope: round 2 security fixes only. Browser conversion/request/theme/keyboard/contrast/responsive checks remain unverified; no receipt-only fix exists. No source changes.
CLEAN
