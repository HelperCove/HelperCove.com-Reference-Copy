# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-31

Static audit: all 23 SEC anchors match the tag table; P0 CSP is present; no network/storage or prohibited HTML/evaluation sinks found. User names reach textContent/download attributes only; numeric options use Number() and finite checks. No browser execution performed.

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+875–887 | getSize/getRotation and preview run outside the load try/catch; malformed page dictionaries can reject handleFile without an inline error, after state.bytes/name have already changed. | Inspect and validate all pages inside a guarded block before committing state; catch preview failures and show the named damaged message. | Open |
| S2-2 | Med | [SEC:render-preview]+744–748; [SEC:layout]+512–513 | Only canvas width is capped. Untrusted PDF height/width can produce an enormous or non-finite canvas height; page dimensions lack finite checks. | Validate positive finite PDF dimensions and bound both preview dimensions with a named canvas limit while preserving aspect ratio. | Open |
| S2-3 | Med | [SEC:layout]+522–538 | On pages narrower than twice the selected margin, maxWidth is forced to 1 but x remains at least margin; e.g. width 100, margin 120 places the stamp outside the page. Very short pages similarly produce negative top baselines. The 0.1 pt floor can also defeat width scaling. | Define safe effective margins for undersized pages and scale without a floor that exceeds available space; verify all six positions stay inside finite page bounds. | Open |

Fixes: none. Spec defines no file-size/page-count cap; none was invented. Header scan is bounded; own-code regexes have no nested quantifiers; options use fixed keys without dynamic prototype writes. Source and metadata are copied for stamping; encrypted input is rejected.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31

| ID | Severity | Where | Recheck result | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+879-906 | Page inspection is guarded before state commit; initial preview errors show MSG.damaged. Static verification. | None for the original exception-handling finding. | Fixed |
| S2-2 | Med | [SEC:file-load]+885; [SEC:state]+629-631; [SEC:render-preview]+750-754 | Positive finite dimensions required; canvas width/height capped. Isolated equations bounded 100x1e308 and 1e308x100 inputs to 48x640 and 360x48. | None for the original resource-bound finding. | Fixed |
| S2-3 | Med | [SEC:layout]+512-513,525-538 | Still overflows tiny pages: isolated reproduction using documented fallback width, label Page 99999 of 99999 on 1x1 pt, margin 120/font 72, gives x=0.4 and right edge 1.3405 in all six positions. maxWidth minimum 1 exceeds usable 0.2; positive font floor remains. Dimensions below 1 are also expanded beyond the source page. | Use actual usable dimensions; remove floors that defeat fitting; verify real Helvetica at tiny sizes, all positions and rotations. | Open |

Scope: Step 3 diff, fixes tail and fixed security blocks only. No source edits, browser integration run or receipt-only fix. Equation checks ran via stdin without test files; 100x100 pt layout passed all six positions. S2-1 verified statically; real-font output remains to be tested.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-31

| ID | Severity | Where | Recheck result | Status |
| --- | --- | --- | --- | --- |
| S2-3 | Med | [SEC:layout]+511-548 | Positive sub-1 pt dimensions preserved; usable width and font scaling have no oversized floors. All 288 isolated layout cases fit within displayed and transformed page bounds. | Fixed |

Verification: current block transcribed into Node with minimal helper stubs; sizes 1x1, 0.1x0.01, 0.001x0.5, 100x100, 300x400 and 595x842 pt; all six positions and four rotations; margin 120/font 72; label Page 99999 of 99999. Used local ReportLab Helvetica AFM width 9.563 at 1 pt and documented fallback measurement. Checked finite outputs, positive font sizes, preserved dimensions and all label rectangle corners. On 1x1 pt, Helvetica label ends at x=0.5998, within width 1.
Scope: only S2-3 changed; S2-1/S2-2 remain Fixed from round 1. No receipt-only fix applies. No source edits, browser/PDF serialization test or build/QA rerun; no test files created. All pre-existing ledger table rows preserved.
CLEAN
