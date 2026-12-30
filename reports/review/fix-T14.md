Status: FOR OWNER REVIEW

Owner decision 2026-12-30: T14b supersedes the blanket export refusal below. See [fix-T14b.md](fix-T14b.md) for the narrowed supported subset and current validation. Historical T14 findings and gate results follow unchanged.

# T14 — Stop unfaithful raster PDF export

## Problem and reproduction (before editing)
Read HC-029 and traced `runContent`, image/Form handling, preview return values and `rasterizeCandidate`. The preview supports only JPEG and some raw RGB/gray images; other encodings, colour spaces, masks and size/decode limits can omit images. Forms can contain unsupported content, hit recursion/depth limits, and do not faithfully apply all group semantics. Shading/patterns/inline images are skipped; soft masks/transparency groups, annotations/appearances and Type3/substituted fonts are not faithfully rendered. Some omissions have notices; others do not. The compressor ignored both approximation and notices.

Created `reports/review/fixtures/T14-form-shading.pdf`, a valid one-page PDF with a Form XObject painting an axial red-to-blue shading. Ran `node scripts/repro-T14.cjs` before editing:
```json
{"ok":true,"notices":[],"centerPixel":[255,255,255,255]}
```
Independent MuPDF rendering (`python -c` using installed fitz) gives center RGB `(126, 0, 128)`, proving visible content was dropped. Fixture generation is reproducible with `python scripts/make-T14-fixture.py`.

## Change and after output
A faithful renderer requires a larger replacement, not a bounded patch to this approximate engine. Added a fail-closed `HCRender.assertRasterExportSupported` guard, invoked before creating any export canvas or PDF writer. Resource/page checks name images or Form XObjects (including nested content/masks), shading, patterns, graphics states/transparency, fonts, special colour spaces, groups, annotations and custom page units; a bounded content scan identifies inline images and relevant operators when no resource limit is already found. Diagnostic checks are conservative and can name unused resources. A clean scan does not certify fidelity: all raster exports are blocked until a faithful engine is installed. Preview remains approximate and available. A second guard prevents saving approximate/noticed results if the preflight contract changes later.
```text
Raster export stopped: the approximate preview renderer cannot guarantee visible content is preserved.
Page 1: images or Form XObjects (including masks and nested content).
Use Keep text selectable or Max reduction instead. No raster PDF was created.
```
Updated the visible warning, introductory/FAQ/help copy and FAQ structured data. Keep text selectable / Max reduction remain available. Limitation: raster PDF export is intentionally unavailable for all PDFs, including simple pages; there is no user-consent bypass.

## Tests and files changed
Three T14 Playwright tests passed in the seven-test focused suite: real fixture refusal, named diagnostic cases (XObjects/shading/patterns/transparency/groups/annotations/fonts/inline images and generic refusal), and full offline-file compressor UI warning with disabled Download and hidden result. No raster output produced. Synthetic diagnostic unit cases supplement the real PDF fixture.
Files: `src/_shared/pdf-render.js`, `src/compress-pdf.html`, `scripts/repro-T14.cjs`, `scripts/make-T14-fixture.py`, `reports/review/fixtures/T14-form-shading.pdf`, shared `scripts/verify_T12_T14.spec.js`, this report. Shared renderer previews in other tools are unchanged; only raster export's new contract rejects.

## Shared gate
The shared gate ran once after T12, T13 and T14, in the requested order. All five commands exited 0. Full output: `reports/review/fix-T12-T14-gate.txt`. Build-generated manifest/status changes are shared across these tasks. No receipts or audit status were manually changed; no new audit sign-off is claimed. The checked-out branch was already `fix/T12-T14-tools` and was retained. No commit, push or branch switch; Download Copy changes only through the build script.

Build-generated manifest updates (hash/size metadata for direct changes and shared-renderer consumers): `image-to-text`, `compress-pdf`, `merge-pdf`, `pdf-editor`, `bmi-calculator`, `regex-tester`, `split-pdf`. `src/status.html` was regenerated with no tracked diff.

Final shared results:
- `python -I scripts/test_build_deploy_gate.py`: 4 tests passed, exit 0 (existing ResourceWarning messages only).
- `python -I scripts/generate_status_report.py`: 138 tools, exit 0.
- `python -I scripts/build_and_stamp.py`: exit 0; regex-tester derived as P2. Changed signed tools automatically became BUILT-NOT-SIGNED; no new PASSING claims.
- `python -I scripts/build_and_stamp.py --verify`: exit 0.
- `DIST_REPO='../HelperCove.com-Download-Copy' npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js`: 337 passed (2.1 minutes), exit 0. On Windows the equivalent environment variable was supplied through subprocess env.
- Focused suite: `npx playwright test scripts/verify_T12_T14.spec.js --workers=1`: 7 passed (8.1 seconds).
- Built/minified regex file was additionally opened offline: ^$ on empty input yielded 1 match, pathological input produced the 1-second stopped message, page errors `[]`.
- Original regex ledger byte prefix preserved; no receipt JSON changed. `git -c core.whitespace=cr-at-eol diff --check` clean (the generated manifest uses existing CRLF line endings).
