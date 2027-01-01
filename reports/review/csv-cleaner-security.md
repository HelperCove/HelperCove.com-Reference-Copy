# CSV Cleaner — Step 2 SECURITY / BLIND_AUDIT
Static audit: P0 CSP matches the stated profile; connect-src 'none'; no network/storage APIs or dynamic HTML/eval sinks found. User cells, headers and filenames reach plain-text DOM writes; maps use null prototypes.
Limits/defaults, parser state machine, BOM/CRLF export, local Blob filename, load-token guards, labels and event wiring reviewed. No numeric input controls or unit formulas; numeric-input Number()/finite checks are N/A.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:constants]+330; [SEC:compute-clean]+609-615 | NUL is accepted inside parsed CSV cells, so joining key parts with NUL is ambiguous and can discard distinct rows as duplicates; the cannot-collide claim is false. | Serialize the normalized key-parts array unambiguously, preserving arbitrary cell data. | Open |
| S2-2 | Med | [SEC:headers-union]+478; [SEC:render-dedupe]+986-987 | A real header named __all__ shares the All columns option value and cannot be selected as an individual dedupe key. | Give column choices distinct internal identities and resolve them without colliding with the required All columns sentinel. | Open |
| S2-3 | Low | [SEC:table-build]+433; [SEC:compute-clean]+593 | Spec case 2 expects rowsBefore 3 / blankRemoved 1 / rowsAfter 2; execution returns 2 / 1 / 1. The spec conflicts with its header-excluded cases; unresolved adherence discrepancy. | Obtain a spec clarification and reconcile the case without changing the other header-excluded examples. | Open |
Verification: Node execution of extracted pure logic confirmed S2-2 (two same-key rows retained) and case 2 values above; constants were 25 / 52428800 / 50000 / 200. S2-1 is a source-level finding; no adversarial payload executed.
All concrete SEC anchors are represented in the tag table; line 709 additionally contains descriptive wildcard cross-references. No browser runtime, download dialog or large-file stress test run; CSP/0-Net is statically verified only.
Fixes: none. Next: Step 3 REVIEWER / BLIND_AUDIT, then FIXER / DEPENDENT_REVIEW.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
Scope: Step 3 diff, round 1 fixes and the corresponding changed source blocks only. No source changes; static recheck, no browser or adversarial payload execution.
| Finding | Where | Recheck result | Current status |
| --- | --- | --- | --- |
| S2-1 | [SEC:compute-clean]+609-615 | JSON.stringify encodes normalized arrays without delimiter ambiguity. | Fixed |
| S2-2 / Q5-1 | [SEC:render-dedupe]+987; [SEC:compute-ui]+1004-1005 | Prefixing option values is insufficient: readOptions strips col: and passes __all__ to resolveKeyIndex, which treats it as All columns. QA already reopened this; no Step 6 fix is recorded. | Reopened |
| S2-3 / L3-2 | [SEC:table-build]+433 | Round 1 acceptance for conflicting spec counts retained; no source change claimed. | Accepted |
| L3-1 | [SEC:file-load]+791,804 | addFiles captures the token without incrementing and compares it after the read. Concurrent File reads not rerun. | Fixed |
Next blocker: Step 6 must fix S2-2 / Q5-1 and verify the real select path before another Step 7 recheck. Receipt-only validation does not apply.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-01
Scope: S2-2 / Q5-1 only; source diff r1 and [SEC:compute-ui]+1000-1016. No source changes.
| Finding | Where | Recheck result | Current status |
| --- | --- | --- | --- |
| S2-2 / Q5-1 | [SEC:compute-ui]+1004 | Direct union-header indexOf lookup separates the named __all__ column from the All columns sentinel. Extracted real readOptions executed in Node with DOM/union stubs: col:__all__ => 0; __all__ => sentinel; col:n => 1; unknown col:zzz => sentinel. All 4 assertions passed. | Fixed |
Browser check attempted but Chromium launch failed with spawn EPERM before page load; actual select interaction and end-to-end row counts remain unverified here. Prior fixed/accepted findings unchanged. Receipt-only validation does not apply. Tests ran via stdin without creating a script file.
CLEAN
