# T17 - Barcode generator empty batch crash

## Problem and existing fix

An empty batch caused `checkBatch() -> updateSheetInfo() -> validRows() -> checkBatch()` to recurse until the browser exhausted its stack. The old `validRows()` treated a cached result with zero rows as a cache miss. PR #4 (T06 merge `904c6d9`) already fixed this with `const res = page.batchState || checkBatch();`. T17 confirms that fix is complete; no source correction is needed.

## Before/after evidence

Ran Chromium through the installed Playwright library against a temporary, unmodified copy of `git show 904c6d9^1:src/barcode-generator.html`, the current source, and the rebuilt Download Copy page. The temporary file was removed afterward. Each run cleared the batch textarea, clicked Check batch, then added `400638133393` and clicked Check batch again. There is no Add row button in this UI; values are added in the textarea.

| Page | Empty batch and Check | Add one row and Check |
| --- | --- | --- |
| Before PR #4 | Two `Maximum call stack size exceeded` page errors (input and Check); batch message `Paste at least one value, one per line.`; stale sheet info still showed 4 labels | `1 valid, 0 with errors.`; 1 label; no new page errors |
| Current source | `Paste at least one value, one per line.`; `No valid batch values yet. Add at least one valid value in Batch mode to print labels.`; no page errors | `1 valid, 0 with errors.`; 1 label; no page errors |
| Rebuilt dist | Same correct empty-batch message and no-valid-values sheet info; no page errors | `1 valid, 0 with errors.`; `1 label · 3 columns · label 63.3 x 30 mm · 21 per page · 1 page on US Letter.`; no page errors |

## Related path review

`checkBatch()` assigns `page.batchState` before calling `updateSheetInfo()` on both empty and populated results. The callback therefore consumes the cached result, including an empty failure result. `validRows()` returns immediately for that failure. All-invalid populated batches filter to an empty list without rechecking. `downloadCsv()` and `downloadZip()` may recheck an empty result once, but their callbacks use the fixed cache path; both reject empty results. ZIP rejects all-invalid rows before starting its finite promise chain. `printSheet()` returns before its page/label loops when no valid rows exist. Parser, table-clearing, row-filtering, event-binding, and rendering loops have finite bounds or remove a child on each iteration. Format, check-digit and batch-input callbacks clear the cache then synchronously check and repopulate it. No further recursion defect was found.

## Change and regression test

Added `barcode batch actions survive empty, invalid and one-row lists` in `scripts/verify_content.spec.js`, using the built dist page. It captures `pageerror` events and asserts none occur while checking empty, whitespace-only and invalid batches, clicking CSV, ZIP and Print, updating sheet columns, and recovering to a valid one-row batch. It also asserts table row counts, validation messages and sheet info.

## Gate results

- `python -I scripts/generate_status_report.py`: PASS; 138 tools, generated status source unchanged.
- `python -I scripts/build_and_stamp.py`: PASS; barcode built as P0, SHA prefix `ce778ecb1c0c`.
- `python -I scripts/build_and_stamp.py --verify`: PASS; all 154 HTML pages verified.
- `DIST_REPO='../HelperCove.com-Download-Copy' npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js`: PASS, **337 passed (2.0m)**, including the new barcode regression and both barcode offline checks. On PowerShell the environment variable was set with `$env:DIST_REPO='../HelperCove.com-Download-Copy'` before invoking the same test command.
- `git diff --check`: PASS.

## Files changed

- `scripts/verify_content.spec.js`: regression test and coverage comment.
- `reports/review/fix-T17.md`: this review and evidence.

The required builder also regenerated Download Copy `dist/*.html` and `manifests/tools.json`; no Download Copy file was edited by hand. No receipts or audit statuses were edited. No commit, push or branch switch was performed.
