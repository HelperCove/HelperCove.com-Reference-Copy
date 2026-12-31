# batch-31 accessibility fixes (T42 CI failure)

Date: 2026-12-31
Branch: `climb-200` (PR #27)
By: Freebuff (Buffy)

## Why

CI `build-and-verify` on PR #27 failed in `scripts/test_T42_accessibility.py`
(5 pages, 8 issues). The new batch-31 pages had these static WCAG 2.2 AA defects:

- `src/document-scanner.html`: heading level skipped `h1 -> h3` (`<h3>Pages</h3>`, `<h3 id="editorTitle">`).
- `src/photo-metadata-remover.html`: heading level skipped `h1 -> h3` (`<h3>Location</h3>` cards).
- `src/passport-photo-maker.html`: interactive `<button id="pick-btn">` and `<input id="file-input">` nested inside `<div id="drop-zone" role="button">`.
- `src/pdf-annotator.html`: Label in Name mismatch on `<div id="dropZone">` (aria-label did not match the visible text) and unnamed `<input id="fileInput">`.
- `src/pdf-redactor.html`: same as pdf-annotator.

## Changes

- `src/document-scanner.html`: added `<h2 class="sr">Editor</h2>` before `.editor-grid`.
- `src/photo-metadata-remover.html`: added `<h2 class="sr">Photo metadata summary</h2>` inside `#summary`.
- `src/passport-photo-maker.html`: removed `tabindex="0"` and `role="button"` from `#drop-zone`; the visible `#pick-btn` button and drag/drop handlers stay.
- `src/pdf-annotator.html`, `src/pdf-redactor.html`: removed the overriding `aria-label` from `#dropZone` (visible text names it) and added `aria-label="Choose a PDF file"` to `#fileInput`.
- `src/image-redactor.html`, `src/passport-photo-maker.html`: category breadcrumb now points to `image-tools.html` ("Images and design"), not the missing `index.html#text` anchor.
- `src/text-compare.html`: category breadcrumb now points to `writing-tools.html` ("Writing and text"), not the missing `index.html#file-and-text` anchor.
- Ran `scripts/fill_receipt_headers.py` to refresh the 8 batch-31 audit headers.

## Checks

Pre-fix (`python -I scripts/test_T42_accessibility.py`):

```text
FAIL document-scanner.html
FAIL passport-photo-maker.html
FAIL pdf-annotator.html
FAIL pdf-redactor.html
FAIL photo-metadata-remover.html
T42 accessibility: 165 pages checked, 5 failing
```

Post-fix:

```text
T42 accessibility: 165 pages checked, 0 failing
```

Receipts for the 5 changed pages were re-signed (new `sha256_dist` from
`scripts/build_and_stamp.py`) and AUDIT.md entries added. Status comes from
`scripts/build_and_stamp.py`.
