# PDF to JPG QA — 2026-12-28 — Step 5 TESTER / RE_VERIFY
Model: Codex (QA fallback; Antigravity quota)
Scope: targeted Chromium checks on source; supplied gate log reviewed, full suite not rerun.
1 CSP/0-Net: PASS — only local document, blob worker/images and file:// document; no external request or page error.
2 Security: FAIL — Q5-1 reopens S2-1; encoded-byte limit does not bound decoded full-resolution previews.
3 Big 5: PASS — empty PDF, malformed PDF, wrong type, 101-page limit, Unicode filename/download all behaved correctly.
4 A11y/Theme: PASS — light/dark at 320/768/1280, populated cards: 0 horizontal overflow; keyboard focus visible, Enter toggles theme; sampled text contrast minimum 7.90:1 light / 9.62:1 dark.
5 Size: PASS — supplied gate: 1,453,736 B raw / 398,518 B gzip, within budget.
6 Sync: UNVERIFIED — manifest hash copied; no matching dist PDF-to-JPG artifact available for independent comparison.
7 Redesign: PASS — band, workspace, .keep, prose, footer ledger link and two closed panels; hue class and token styling present; white-paper exception accepted.
Worked numbers: 612 x 792 pt -> JPG 2x 1224 x 1584 (3 pages), PNG 1x 612 x 792; PNG disables quality slider.
ZIP: Unicode name preserved; three entries and valid end-of-central-directory structure; full CRC/extraction not independently tested.
Fallback: PASS — file:// rendered and all [data-web-only] elements hidden; no page errors.
Fixed verification: L3-1 JSDoc confirmed. S2-1 encoded cap branch tested with synthetic 301 MiB Blob size: error shown, ZIP disabled; ZIP32 guard confirmed by reading.
Accepted: L3-2 white previews represent paper; L3-3 receipt awaits sign-off; L3-4 Reset supports same-file selection. Reasons accepted.
Q5-1 | Med | [SEC:limits]+303-310, [SEC:cards-ui]+1097-1111, [SEC:render]+1338-1355 | S2-1 remains open: every preview uses the full-size blob; no cumulative pixel limit or bounded thumbnail. 100 x 40 MP permits ~16 GB decoded RGBA even when compressible pages stay below 300 MiB encoded.
Required fix: bound aggregate retained preview pixels or generate bounded thumbnails, then recheck large compressible PDFs and Stop/ZIP behavior. No deliberate tab-exhaustion test run.
Counts: 5 underlying findings; 1 Fixed, 3 Accepted, 1 Reopened (S2-1, tracked as Q5-1). Fix rounds: 1.
Receipt: Step 3 ledger FIXED 5 normalized to schema-valid OK (FIXED 5); final sign-off remains PENDING.
Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY recheck round 1 — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Scope: Q5-1 (reopened S2-1), supplied r1 diff only; unrelated prior results not rerun.
Security: PASS — counter adds each viewport's rounded width x height before canvas creation; overflow stops the run and keeps completed results with ZIP disabled.
Chromium evidence: synthetic 7 x 40 MP stops before seventh canvas (6 retained); exact 25 x 10 MP completes; 26 x 10 MP stops before canvas 26 (25 retained). Page cleanup runs on rejection; rendering ends. Large viewport tests retain logical dimensions but use 1x1 backing canvases; no memory exhaustion attempted.
Render-path controls: synthetic documents with real canvases, 3 x 612x792 and 100 x 32x32 complete with ZIP enabled. Stop after first of three retains one and disables ZIP. No page errors. Parsing and ZIP extraction not rerun.
Bound: 250 MP retained previews, approximately 1 GB RGBA; does not cap total browser process memory. Error still refers to the separate 300 MB encoded limit; overflow behavior is correct.
Fix Log: Q5-1 Fixed; S2-1 Fixed (same underlying finding). Counts: 5 underlying findings, 2 Fixed, 3 Accepted, 0 open; fix rounds 2. Other rubric checks not rerun; sync remains UNVERIFIED.
Receipt updated; final sign-off PENDING. Next: dist sync verification and PR/CI/final workflow.
CLEAN
