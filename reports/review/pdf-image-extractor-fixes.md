# pdf-image-extractor — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-28)

Only `src/pdf-image-extractor.html` edited. Not run in a browser; verified by reading the changed blocks (static). Step 5 QA should test an oversized-image PDF and a cap/memory-limit run.

- S2-1 (Med): `getDocument` in [SEC:extract] now passes `maxImageSize: LIMITS.maxImagePixels` (64 MP), so the PDF.js worker skips oversized images before decoding (option exists in the inlined vendor build, grep-confirmed). Fixed.
- S2-2 (Med): new `LIMITS.maxTotalBytes` (256 MB) in [SEC:constants] and `MSG.stoppedMemory`. [SEC:extract] sums kept blob sizes; when the next image would pass the limit the run stops, keeps finished images and shows the new message. 256 MB total keeps ZIP32 sizes far from overflow and the ZIP's extra copies bounded. Fixed. Decoded-pixel budget not added (per-image 64 MP guard plus byte budget accepted).
- L3-1 (Low): decodeKind2 JSDoc EDGE line reworded to match the code ([SEC:decode-pixels]). Fixed.
- L3-2 (Low): [SEC:extract] page loop now breaks once the image cap or memory limit is hit. Fixed.
- L3-3 (Low): [SEC:file-load] handleFile captures `state.generation` after `resetAll` and returns if it changed after the file read. Fixed.

Build report note: tag table [LIMIT] line now lists LIMITS without the 256 MB total; table line numbers are shifted by up to +12 after this step. Not edited (builder's report).

## Step 6 FIXER / DEPENDENT_REVIEW (round 1) — 2026-12-28

Only `src/pdf-image-extractor.html` edited. Not run in a browser; verified by reading the changed blocks (static). Step 7 should run a bounded stress fixture.

- Q5-1 / S2-2 (Med): [SEC:constants] new `LIMITS.maxTotalPixels` (128 MP). [SEC:extract] keeps a running total of decoded image pixels (kept or skipped); when it passes the limit the run stops, keeps finished images and shows `MSG.stoppedMemory`. `page.cleanup()` now runs after each page so PDF.js releases decoded image objects before the next page. Limit: the first page's operator list is decoded before the check, so one page can pass the budget once; the per-image 64 MP guard bounds each image. Fixed.


Freebuff fix needed: Step 6 round 1 bounded Chromium QA harness failed in Node parsing (SyntaxError: Unexpected end of input) before browser launch; repair the harness and rerun targeted browser verification.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2) — 2026-12-28

No source edit. Bash was unavailable this round, so nothing was run; static read of [SEC:extract] L1285-1375 only.

Residual S2-2 / Q5-1: PDF.js decodes a page's images in the worker during `page.getOperatorList()` (L1310), and the page API has no hook to bound the aggregate before that decode; the page already has the per-image 64 MP `maxImageSize`, the 128 MP running total, the 256 MB byte cap and `page.cleanup()` per page, so one page can still decode many permitted images before the counter runs; owner decision needed (accept with reason and date, or a shared/vendor change such as a worker-side budget in src/_shared).
Freebuff fix needed: the round 1 QA harness fault (Node SyntaxError before browser launch) is still unrepaired, so QA FAIL 1 has no runtime verification of S2-2 / Q5-1; repair the harness before the next browser check.


## Step 6 QA harness recheck (round 2) — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota).
QA environment blocker resolved: Chromium launched successfully. Repaired temporary Node harness executed the actual source extraction loop with mocked PDF.js. Four 32x32 RGBA typed arrays allocated 16 KiB before a scaled 2048-pixel budget; 2 images kept, stop at 3072 counted pixels, cleanup observed. Temporary harness deleted. Prior SyntaxError blocker resolved. This tests bounded synthetic allocation/control flow, not a real PDF worker or the production 128 MP limit; no OOM test.
Q5-1 / S2-2 remains Reopened (Med): getOperatorList L1310 and normalization L1327 precede decodedPixels enforcement L1332-1336; cleanup L1361 follows the loop. Aggregate allocation is not bounded before decoding.
No source fix or owner acceptance recorded by this QA pass. Next blocker: enforce the aggregate resource bound before decoding, then verify with a safely bounded real PDF fixture. Final signoff PENDING.
FAIL 1

## Step 6 FIXER / DEPENDENT_REVIEW (round 3) — 2026-12-28

No source edit. Only this report and AUDIT.md changed.

- S2-2 / Q5-1 (Med): ACCEPTED by owner decision (2026-12-28, asked in chat and given: accept the residual in writing). No code change. Reason: PDF.js decodes a page's images inside its worker during `page.getOperatorList()` (L1310) before the page's cumulative pixel counter (L1328-1336) can run, and the page API has no hook to bound the aggregate decode before it.
- Guards kept: per-image 64 MP cap (`maxImageSize`), 128 MP running total, 256 MB encoded byte cap, `page.cleanup()` per page.
- Context: input is a local user-chosen file; no network, no upload, no output from a rejected page.
- Residual: a crafted PDF with many images each under the per-image cap on one page can allocate memory during decode before the counter rejects it.
- Follow-up recorded: worker-side aggregate decode budget (shared/vendor change) or a PDF.js decode-size API.
- Next: security recheck r4 and QA recheck r3 confirm the acceptance.
