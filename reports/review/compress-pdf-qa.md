# compress-pdf — Step 5 TESTER / RE_VERIFY — Codex — 2026-12-26
Scope: current source + PDF core call boundaries, build/lead/fixes/security reports, ledger, schema, manifest and existing gate log; no source edits or full-suite rerun.
Execution: 19 targeted Node/VM check groups passed; controller tests used a DOM test double, not a browser. Gate evidence: 49 passed, GATE EXIT 0.
Big 5 input coverage in VM: empty/zero-byte, oversized/limit, Unicode, hostile HTML/script names, normal PDF; wrong type and renamed-text PDF also refused.
Browser blocker: both Chromium launch attempts failed with spawn EPERM. Current request log, image decoder, keyboard/theme at 320/768/1280, layout and file:// execution are UNVERIFIED.
| Row | Rubric | Result | Evidence |
| :-: | :-- | :-- | :-- |
| 1 | CSP / 0-Net | UNVERIFIED | Exact P0 and no network/storage APIs by inspection; current browser request log unavailable. |
| 2 | Security | PASS | All six fixes rechecked with actual helpers/controller/writer; details below. |
| 3 | Big 5 | UNVERIFIED | VM inputs passed; end-to-end browser compression/download still required. |
| 4 | A11y / Theme | UNVERIFIED | Static token contrast 6.82:1 minimum across 16 pairs; theme/file-only hooks pass in VM; keyboard/layout unrun. |
| 5 | Size | PASS | Manifest/dist 186,236 B raw, manifest 51,053 B gzip; below 10 MB / 3 MB. |
| 6 | Sync | PASS | Current source inlined/minified in memory matches manifest and normalized dist stamp 99146318a9528dfbaa0f9a82786defbb142a8580c83ec6b6ea83c2e939a7e7e0. |
| 7 | Redesign / Design B | FAIL | Correct shell order, hue, token-only page CSS and two closed footer panels; required ledger link missing. Browser appearance unverified; optional design detectors unavailable locally. |
S2-1 (=L3-1): synthetic baseline/progressive/APP-EXIF/restart headers accepted; non-FF, FF00, reserved and truncated headers rejected before decode. Actual JPEG decoder unrun.
S2-2 (=L3-2): both writer calls carry 200 MiB maxBytes; real stream-dictionary output refusal and candidate caller options passed.
S2-3 (=L3-3): catalog indirect Info removed on 6,420 -> 429 B PDF round trip; one page preserved; no-metadata note and both candidate metadata flags passed.
S2-4..S2-6 (=L3-4..L3-6): unsafe name characters stripped; >3 filters rejected and both ASCII prefix decoders enforce maxOut; PDF/JPG/PNG/WebP Blob MIME passed.
L3-7 remains Accepted: stale report line numbers are navigable through 38 unique stable anchors; both functions retain descriptive JSDoc. Missing parameter tags are documentation polish, not a hidden functional gap.
| ID | Severity | Where | Problem / next action | Status |
| :-- | :-- | :-- | :-- | :-- |
| Q5-1 | Med | src/compress-pdf.html Zone 2 footer L423-432 (no SEC anchor) | Footer contains no audit ledger link. Add the required audit/compress-pdf/AUDIT.md link with saved-copy handling, then recheck Design B. | Open |
Handoff: Step 6 fixes Q5-1; Step 7 rechecks it and runs the blocked browser inputs/request log/theme/keyboard/layout/file:// checks. P0 fallback n/a; final sign-off PENDING.
Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY recheck — round 1 — Codex — 2026-12-26
- Scope: Q5-1 footer fix and existing [SEC:web-only] visibility dependency only; no broader QA rerun.
- Q5-1 (Med), Zone 2 footer L423-433: Fixed. Exact audit ledger URL, View Audit Ledger label, noopener noreferrer rel, data-web-only parent and placement before both closed footer panels verified.
- Executed the actual applyWebOnly hook with a Node VM DOM test double: HTTP/HTTPS keep the new wrapper visible; file: hides it. No browser run or external link request.
- No reopened or new QA finding in this scope. Earlier browser checks remain UNVERIFIED; Big 5 and final sign-off stay PENDING. Rebuild/sync verification remains with the router.
CLEAN

## Step 6 TESTER / RE_VERIFY recheck — round 2 — Codex — 2026-12-26
- Scope: Q5-1 fixed footer and existing web-only hook only, plus the explicitly supplied router browser evidence. No source edits, full-suite rerun or external requests.
- Q5-1 remains Fixed (Fix #29, round 2): correct ledger URL/label, rel, web-only wrapper and two closed panels confirmed in source and current dist; actual source hook tested with a DOM double for HTTP/HTTPS/file protocols.
- Router evidence: reports/review/batch-02-browser-qa.txt L54-69, identical to gate log L154-169. These Chromium runs were performed by the router on current dist over 127.0.0.1 and a saved file:// copy; this recheck reviewed their recorded results.
- Requests/storage/errors: outside=0, own-extra=0; local/session/cookie=0/0/0; page errors and console errors=0, including after inputs and run.
- Theme/keyboard/layout: light -> dark -> back; first Tab focuses the skip link; no horizontal overflow at 320/768/1280 in light and dark. Prior static token contrast evidence remains applicable.
- Big 5: empty file refused with a message; wrong-type refusal has actionEnabled=false; hostile filename yields injectedImg=0/dialogs=0; normal 589 B PDF accepted. Earlier VM boundary/Unicode tests remain recorded above.
- Run/download: qa-sample_original.pdf, 589 bytes; status explicitly offers the original unchanged because it is already under 200 KB. This confirms the real run/download path without implying new image recompression coverage.
- Saved file://: pageerrors=0, web-only shown=0/3 (including the new ledger link), HTTP requests=0 and theme toggle works. Earlier runtime verification gaps are closed.
- Rubric rows 1-7: CSP/0-Net PASS; Security PASS (recorded Entry #9 round 2, not re-audited here); Big 5 PASS; A11y/Theme PASS for the recorded checks; Size PASS; Sync PASS; Redesign PASS.
- Current build: 187,308 B raw / 51,329 B gzip (manifest); source/include in-memory build digest, manifest hash and canonical stamped dist digest agree. SHA-256: dd9f50692372e8c53512d540057b16fa19cc7d5298ea72c4b422e052dff81260
- No new/reopened finding. Receipt big_5_tests PASS; final_signoff PENDING for owner-run Step 9. Next: Step 8 PR review.
CLEAN
