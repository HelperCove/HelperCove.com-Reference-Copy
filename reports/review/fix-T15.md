# T15 - PDF OCR mixed pages (HC-030)

Reproduced: yes. Work stayed on the existing `fix/T15-T19-tools` branch; no commit or push.

## Problem and before evidence

`processPdfItem` accepted a usable text layer without checking image content and discarded the renderer's notices. A generated, valid mixed PDF contains a searchable header and an image XObject. Before editing, `node scripts/test_T15_T19.cjs` returned:

```text
mixed result: {"method":"PDF text layer","text":"Searchable header","confidence":null}
FAIL T15 mixed PDF warns instead of silently returning only header
Input: '' (no warning)
```

The same regression remains reproducible against HEAD using `node scripts/test_T15_T19.cjs --baseline`, without changing the checkout.

## Change

Added a PDF reading-mode select: text layer first, or OCR all selected pages. Text-layer pages are checked for image XObjects (including nested Form resources) and inline images. The scan is conservative: unused resources can warn too. Resource traversal is capped, and an inconclusive scan produces a partial-page warning. Hard parser budget/cancel errors still stop the job.

Each PDF result retains its provenance and warning. Mixed text-layer results explain that images may contain missing scanned text and point to OCR-all. OCR results disclose the approximate renderer; renderer notices become explicit partial-page warnings on the result card. The final status asks users to review page warnings instead of showing an unqualified success.

## After evidence and checks

```text
mixed result: {"method":"PDF text layer","text":"Searchable header",
 "warning":"Partial page: this text layer excludes image content, which may contain scanned text. Choose OCR all selected pages to read images too."}
OK T15 mixed PDF warns instead of silently returning only header
OK T15 real raster-text mixed PDF and rendered page
```

The first check also selects OCR-all and verifies that the OCR route is used even when the page has a text layer, preserving a simulated `inline-image` renderer notice. OCR is stubbed in that routing check; no model download or claim about recognition accuracy is made.

A second real PDF fixture uses a canvas-rasterized `SCANNED BODY` under `Searchable header`. The real PDF reader extracts only the header, the image scan generates the partial warning, and HCRender draws both. Inspected the rendered 400 x 400 preview: both phrases are visible, with no clipping. This deliberately tests warning/coverage behavior rather than promising a faithful renderer or perfect OCR.

Focused suite: `node scripts/test_T15_T19.cjs` (18 checks, including mixed PDFs, ZIP, HEIC, audio, tax and EXIF). Existing tests were not weakened or deleted.

Design check: `npx -y @gessobuild/anti-slop check src/image-to-text.html --json` reported existing underlined text, em dashes, redundant border, nested cards and row-density advisories. No stylesheet links. Broad design rewrites are outside the user's T15-T19 scope; the new controls use the existing labeled native controls and responsive options grid.

## Files changed

- `src/image-to-text.html`
- `scripts/test_T15_T19.cjs` (shared focused checks)
- `reports/review/fix-T15.md`

## Final rebuild and gate (one requested sequence)

All commands exited 0, in the requested order:

1. `python -I scripts/test_build_deploy_gate.py`: 4 tests succeeded. Expected unsigned/stale-receipt rejection cases were enforced; only temporary fixture receipts were written. Existing ResourceWarning messages about test file handles are non-failing.
2. `python -I scripts/generate_status_report.py`: generated status for 138 tools.
3. `python -I scripts/build_and_stamp.py`: full build succeeded.
4. `python -I scripts/build_and_stamp.py --verify`: 154 pages, file list, hashes, sizes, models and licences match.
5. PowerShell equivalent of the requested final command: `$env:DIST_REPO='../HelperCove.com-Download-Copy'; npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js`: 337 tests succeeded in 1.9 minutes.

Focused final suite: 18/18 checks succeeded. The full builder regenerated `src/status.html` and `manifests/tools.json` in Reference and generated Download-Copy dist/manifests. Download-Copy was not edited by hand. Receipt JSON and audit status files remain unchanged; no statuses were manually promoted, no CSP profiles changed, and no commit/push/branch switch occurred. All seven edited implementation files have a clean scoped `git diff --check`; the build-generated manifest retains the builder's CRLF whitespace behavior.
