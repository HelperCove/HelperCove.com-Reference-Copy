# Step 2 SECURITY / BLIND_AUDIT — Hash Generator
Date: 2027-01-01 · Model: Codex
Scope: spec, build tag table, named source blocks; static review plus isolated Node controller reproduction.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:controller]+809-817 | Rejecting an oversized file clears results but does not invalidate an earlier pending hash; that operation later renders the previous file's digests and replaces the rejection with success. | Increment state.seq before returning on rejection so pending operations cannot publish results. | Open |
| S2-2 | Low | [SEC:format]+359; reports/review/hash-generator-build.md tag table | Tag table omits the format anchor; page has 14 unique anchors rather than the reported 13. | Correct the tag table and anchor count in the permitted reporting step; include lines 359-373. | Open |
Evidence S2-1: Node executed source lines 715-823 with a deferred valid-file read, then selected a 104857601-byte file; observed ready, clear, too big, RENDER, hashed.
Static checks: P0 CSP at line 25; no executable network/storage, HTML injection, eval, dynamic-code or prototype-assignment sinks found. Clipboard receives generated hex; download names are fixed.
Inputs/defaults, UTF-8 encoding, algorithm selection, compare normalization, legacy guidance, base64 and file cap match the spec; no user numeric inputs or vulnerable regex parsing found.
Limits: text has no explicit cap in the spec or implementation; hashing runs on the main thread. Browser/runtime QA and independent digest-vector execution were not run in this step.
Fixes: none
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
- Scope: Step 3 diff and round 1 fixes; S2-1, [SEC:controller] lines 809-824. No source edits.
- S2-1: Fixed. The rejection increments state.seq before clearing the file and results.
- Node executed source controller lines 715-824 with mocked DOM/digest dependencies: pending read resolve, pending read reject, and pending digest resolve each produced ready, clear, toobig after selecting a 104857601-byte file. No stale render or status overwrite; state.file null and state.seq 2 asserted in all three cases.
- S2-2: prior Accepted disposition retained; no source fix to recheck. Other categories and browser QA were not rerun.
CLEAN
