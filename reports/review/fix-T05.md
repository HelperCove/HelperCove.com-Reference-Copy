# fix-T05: status mismatches (manifests, status page, receipts)

Date 2026-12-30. Branch fix/T05-status. Nothing committed or pushed. No status flipped by hand; every status in both manifests and on the status page came from `build_and_stamp.py` and `generate_status_report.py`.

## State before (checked first)
- Reference and Download Copy `manifests/tools.json`: identical (138 tools, same fields). 122 PASSING, 16 BUILT-NOT-SIGNED.
- Status page and dist stamps matched the manifest. The 6 tools in the task (brick, HVAC, kinetic typography, paver, solar, stair) were already PASSING in both. The old mismatch was not present at the start of this task.
- 16 unsigned, all with `sha256_dist does not match the current build (stale receipt)`: the 9 T06 tools, plus bmi-calculator, compress-pdf, image-to-text, merge-pdf, pdf-editor, regex-tester (also csp_profile P0 vs build P2), yaml-json-toml-converter.

## Problem reproduced (reports/review/fix-T05-repro.txt)
After signing receipts, the gate order (`generate_status_report` -> `build_and_stamp` -> `--verify`, all exit 0) left the status page and the stamped `dist/status.html` one build behind:
`status page: barcode-generator shows BUILT-NOT-SIGNED, manifest says PASSING` (9 tools).
So one view said unsigned, the other PASSING.

## Cause
`src/status.html` is generated FROM `manifests/tools.json`, but `build_and_stamp.py` is what WRITES the manifest (both repos, from receipts). The generator runs before the build, so it reads the previous build's statuses. The page only caught up on the next run. The Download Copy is a separate repo that only gets new files when the build runs, so any run that stops between steps leaves the two repos or the page apart.

## Change
1. `scripts/build_and_stamp.py`: after writing both manifests it regenerates `src/status.html`; if the page changed it builds once more (one extra pass, cannot loop). One build run now ends in sync.
2. `scripts/check_manifest_sync.py` (new): fails when Reference and Download manifests differ (tool list or any field), when the status page rows differ from the manifest, when a dist stamp differs from `sha256_dist`, or when a status is not what the receipts give under the strict T20 check.
3. `scripts/test_manifest_sync.py` (new, 14 tests, includes the hand-flipped-status case).
4. Sign-off of changed tools: `reports/<slug>.json` `sha256_dist` updated plus an appended `resignoffs` row; `audit/<slug>/AUDIT.md` got one appended entry. Schema got an optional `resignoffs` array; `validate_receipt.release_problems` now requires the newest row to match the receipt hash and cite a real report file.

Correct order: `build_and_stamp.py` -> `generate_status_report.py` -> `build_and_stamp.py` -> `--verify` -> `check_manifest_sync.py`. With change 1, the gate order (`generate`, `build`, `--verify`) also ends in sync. Also run `check_manifest_sync.py` after copying or pushing the Download Copy.

## Sign-off
Signed (now PASSING): barcode-generator, base64-encoder-decoder, logo-maker, markdown-to-pdf-converter, split-pdf, movie-maker, trim-video, video-converter, zip-unzip. Each passes the strict T20 check; none has an open High finding (receipts unchanged apart from the hash and the new row).
The T06 review was diff-only for base64, logo-maker, split-pdf and the drop-zone tools, so I checked the built dist in Chromium before signing: base64 no overflow at 320 px; logo caption rgb(85,85,85) on white; split-pdf dropzone has no child input, click and Enter open the file chooser, input has its own aria-label; movie-maker, trim-video, video-converter, zip-unzip drop zones have no stray aria-label and visible text. markdown-to-pdf also includes the later T10 change (fix-T10.md).
NOT signed (still BUILT-NOT-SIGNED, all stale receipt hash): bmi-calculator, compress-pdf, image-to-text, merge-pdf, pdf-editor, regex-tester, yaml-json-toml-converter. Their source changed in T11/T12/T13/T14 and fix-T06.md does not cover them; each needs its own sign-off (regex-tester also needs csp_profile P2 in the receipt). The fix list says T06 changed 11 tools; the diff has 9 tool pages (see fix-T06.md).

## State after
Both manifests: 138 tools, identical, 131 PASSING, 7 BUILT-NOT-SIGNED (the 7 above). Status page and dist stamps match.

## Tests and gate (reports/review/fix-T05-gate.txt)
- `python -I scripts/test_manifest_sync.py`: 14 tests OK, exit 0
- `python -I scripts/test_receipt_gate.py`: exit 0; `python -I scripts/test_build_deploy_gate.py` (T04): exit 0
- generate_status_report, build_and_stamp, `--verify`: exit 0
- `check_manifest_sync.py`: `[OK] ... agree for 138 tools`
- playwright verify_offline + verify_content: 337 passed, exit 0
- Convergence check: with one status-page row altered by hand-edit (test only), one `build_and_stamp.py` run regenerated the page and the check went from FAIL to OK.

## Files changed
scripts/build_and_stamp.py, scripts/validate_receipt.py, manifests/audit_log_schema.json, manifests/tools.json, src/status.html (generated), 9 reports/<slug>.json, 9 audit/<slug>/AUDIT.md (append only), new: scripts/check_manifest_sync.py, scripts/test_manifest_sync.py, reports/review/fix-T05*.{md,txt}. Download Copy dist and manifests rebuilt by the script (not hand-edited).
Not done: nothing committed; build_deploy.py not run.
