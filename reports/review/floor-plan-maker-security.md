# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-02
Static review against the spec; 88 anchors match. CSP is exact P0 at L25 (build report says L32). API scan found no network/storage or prohibited DOM calls in app code; text uses DOM nodes. Browser tests and vendor internals unverified.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:project-parse-rooms]+1322 | Furniture lookup accepts inherited properties, admitting unknown kinds with invalid default dimensions. | Require string kinds from the fixed own-key allowlist before lookup, including addItem. | Open |
| S2-2 | Med | [SEC:opening-ops]+936; [SEC:project-parse-rooms]+1308 | Addition/import bypass LIMITS.openingsPerWall; import also repeatedly scans IDs as openings accumulate. | Enforce the named per-wall limit on all paths and bound import processing. | Open |
| S2-3 | Med | [SEC:export-json]+2851 | FileReader reads the entire file before the parser checks length; advertised 2 MB cap does not bound read memory. | Check file.size against a named byte limit before readAsText; retain parser validation. | Open |
| S2-4 | Med | [SEC:units-parse]+469; [SEC:furniture-ops]+996 | Explicit feet/inches branches accept positive non-finite results; non-finite rotations become NaN. | Require finite lengths and rotations before rounding/modulo, with consistent invalid-value handling. | Open |
| S2-5 | Med | [SEC:project-parse-rooms]+1301; [SEC:bounds-layout]+1361; [SEC:export-png-draw]+2698 | Imported finite coordinates can overflow derived bounds; PNG height/pixel area is uncapped even for tall valid layouts. | Define documented coordinate bounds, validate derived bounds, and cap both raster dimensions and total pixels before allocation. | Open |
| S2-6 | Low | [SEC:messages]+394; [SEC:export-png-draw]+2708 | PNG failure paths use absent MSG.pngFail, leaving error status empty. | Add the named PNG failure message. | Open |
| S2-7 | Low | [SEC:keyboard]+2490 | Plan undo/redo runs before the typing guard, overriding native text-field undo. | Apply the typing guard before plan shortcuts. | Open |
Fixes: none. Static findings only; no reproduction payloads or runtime exploit tests. Step 3 must independently review and resolve findings.
Verdict: FAIL 7


## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02

Scoped static recheck of Step 3 diff and the current fixed security blocks; no browser/runtime tests rerun.

| Finding | Current source | Recheck result | Status |
| --- | --- | --- | --- |
| L3-1 / S2-1 | [SEC:furniture] L459; [SEC:project-parse-rooms] L1354 | Own-key string allowlist used by addItem/import; room lookup is own-key guarded | Fixed |
| L3-2 / S2-2 | [SEC:opening-ops] L952; [SEC:project-parse-rooms] L1336 | Per-wall cap enforced for additions/import; import iteration bounded | Fixed |
| S2-3 | [SEC:export-json] L2889 | Named byte limit checked before FileReader construction/read | Fixed |
| L3-3 / S2-4 | [SEC:units-parse] L483; [SEC:furniture-ops] L1014 | Feet/inches require finite results; non-finite normalized rotation returns zero | Fixed |
| L3-4 / S2-5 | [SEC:project-parse-rooms] L1328; [SEC:export-png-draw] L2729 | Imported coordinates bounded to +/-1000000 mm; raster bounded to 1600 by 8000 pixels | Fixed |
| S2-6 | [SEC:messages] L431 | PNG failure message defined and used on failure paths | Fixed |
| S2-7 | [SEC:keyboard] L2522 | Typing guard excludes text editing from plan undo/redo | Fixed |

All seven security findings are closed within this recheck scope. Source/receipt unchanged; no receipt-only finding required validation.
CLEAN
