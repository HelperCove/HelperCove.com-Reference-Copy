# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Static review only; no browser/runtime checks or network requests performed. Source unchanged.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:pdf-reader]+1123; [SEC:pdf-xmp]+1646 | Flate output is fully buffered without a decoded-byte budget; the XMP limit runs afterward. A compressed PDF can exhaust browser memory before rejection. | Enforce named per-stream and cumulative decoded-byte limits while consuming chunks; cancel on overflow and propagate MSG.errTooComplex without retrying the limit failure. | Open |
| S2-2 | Med | [SEC:pdf-xref]+1291 | Hybrid /XRefStm recursively calls readXrefSection without the outer chain's visited set or section budget. A self-reference or cycle recurses until stack exhaustion; long chains bypass LIMITS.xrefSections. | Share a visited-offset set and section budget across Prev and XRefStm edges; reject cycles and exhaustion through the named error. | Open |
| S2-3 | Med | [SEC:pdf-writer]+1856-1857,1889 | Output xref size follows the largest untrusted object number, not the bounded entry count. A tiny sparse PDF with a huge reachable object number causes billions of iterations and output growth when stripped. | Validate safe integer object IDs and apply a named output budget before looping, or densely renumber reachable objects and references. | Open |
Observed: CSP at line 25 matches the stated P0 profile; forbidden HTML/evaluation/network/storage sink scan had no matches; metadata rendering uses textContent; summary filename is fixed in MSG at line 352.
Scope caveat: build report's risk table omits most of the 30 SEC anchors and supplies point locations rather than complete block ranges; full-page coverage is unverified. No numeric form inputs; calculator unit-factor/Intl requirements are N/A.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
- Scope: Step 3 diff and round 1 fixes; only fixed security blocks rechecked. Static code review, no runtime tests rerun.
- S2-1 / L3-1: Fixed. [SEC:pdf-reader]+1124-1141 reads chunks, checks total before retention, cancels above LIMITS.inflateBytes and returns ok:false without trying the next format. Per-stream-only cap and generic invalid-PDF error remain documented round 1 limitations.
- S2-2 / L3-2: Fixed. [SEC:pdf-xref]+1310-1315 skips self/repeated hybrid offsets and caps the shared hybrid visited set at LIMITS.xrefSections. Separate bounded Prev budget does not restore unbounded recursion.
- S2-3 / L3-3: Fixed. [SEC:pdf-writer]+1814-1815,1841 caps reachable/root object numbers before size calculation (+1882-1883) and xref loop (+1915). Output growth is bounded by LIMITS.maxObjNum; the 10,000,000 ceiling still allows roughly 200 MB of xref text.
- No findings reopened; no source edits. No receipt-only finding listed; conditional receipt validator not applicable. Browser behavior and cumulative memory pressure were not independently tested in this pass.
CLEAN
