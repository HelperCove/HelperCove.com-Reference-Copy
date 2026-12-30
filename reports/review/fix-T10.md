# T10 - Markdown to PDF: accents and file index

Date: 2026-12-30. Branch: `fix/T10-markdown-pdf`. No commit or push.

## Problem and baseline

The supplied `HelperCove_Dual_Repository_Audit_and_100_Point_Improvement_Plan.docx`, finding **D-03 Markdown to PDF**, says a one-page PDF emits objects 1–7 but declares xref and `/Size` as 7, omitting object 7. Its recorded Poppler result was missing xref object/no extracted text, while pypdf recovered with a warning. The recommended verification includes 1, 2 and many pages.

Reproduced using the actual writer from `83a82d6^`, not a synthetic damaged PDF. The fixture contains normal, bold and Courier text, followed by forty `æ` characters and a bold `TAIL` to expose incorrect advance widths. The same engine generated the long-document fixture from 500 paragraphs.

| Version | First PDF text | Strict structure result |
| --- | --- | --- |
| Before patch 1 (`83a82d6^`) | `? ? ? ? ? ? ? ? — “curly” ‘quotes’` | Rejected: one page `/Size=7`, actual objects+1=8; two pages 9 vs 10; many pages 35 vs 36 |
| Patch 1 (`83a82d6`) | `é ñ ü ç à ø ß æ — “curly” ‘quotes’` | Accepted: 1, 2 and 15 pages; width regression remains |
| T10 source and locally rebuilt output | `é ñ ü ç à ø ß æ — “curly” ‘quotes’` | Accepted: 1, 2 and 15 pages; tested letter widths match independent AFM data |

Patch 1 already corrected WinAnsi mapping and xref sizing. However, its fallback width of 556 for Latin-1 letters without an ASCII NFD base is incorrect. For example `ø`, `ß`, `æ` require 611, 611, 889 respectively in both Helvetica weights. Before T10, the rendered `TAIL` visibly overlaps the repeated `æ` text; after T10 it follows the text without overlap. Inspected the MuPDF-rendered one-page before/after images; requested accents and punctuation are legible in normal, bold and Courier text.

## Change

Added two small Adobe core AFM width maps for the nine Latin-1 letters without an ASCII NFD base (`Æ Ð Ø Þ ß æ ð ø þ`), consulted before the existing decomposition fallback. Courier remains fixed-width. No xref change was needed. CSP remains P0; no network code added.

Added `scripts/verify_markdown_pdf.py`, a repeatable checker of the real source or built pure engine. It uses locally installed Node, pypdf 7.2.0 (`strict=True`), MuPDF 1.28.2 (must not repair), and independent reportlab Adobe core AFM tables; no installation or network was needed.

## Strict reader proof

The custom byte-level checker rejects missing xref entries rather than recovering. It checks every xref offset against the corresponding `N 0 obj`, object zero, actual object count plus one, trailer `/Size`, exact `startxref`, EOF, `/Root` catalog, all indirect references, exact stream `/Length`, page `/Contents` pointing to a stream, page-tree count and independent reader page counts. `/Info` is optional under PDF rules and is absent in this writer; dangling references, including `/Info` if introduced, are rejected.

Commands:

```powershell
git show 83a82d6^:src/markdown-to-pdf-converter.html > <old.html>
git show 83a82d6:src/markdown-to-pdf-converter.html > <patch1.html>
python -I scripts/verify_markdown_pdf.py --html <old.html> --out <old-output>
python -I scripts/verify_markdown_pdf.py --html <patch1.html> --out <patch1-output>
python -I scripts/verify_markdown_pdf.py
python -I scripts/verify_markdown_pdf.py --html tmp/T10-build/dist/markdown-to-pdf-converter.html --out tmp/pdfs/T10/built
```

Both current-source and locally built checks produced:

```text
one: strict structure + pypdf strict=True + MuPDF no repair OK; 1 pages
Extracted: é ñ ü ç à ø ß æ — “curly” ‘quotes’
two: strict structure + pypdf strict=True + MuPDF no repair OK; 2 pages
many: strict structure + pypdf strict=True + MuPDF no repair OK; 15 pages
All accent/ligature widths match independent Adobe core AFM tables.
```

The original files were rejected with nonzero exit status. Patch 1 passed structure and text checks but failed independent AFM comparisons. The final source and locally built output returned zero. Both independent readers extracted the full sample correctly. D-03's structural defect is resolved in the tested writer; the required sibling rebuild and browser gate remain unverified for this change because of environment restrictions below. No receipt or audit status was changed.

## Required build and gate results

- `python -I scripts/generate_status_report.py`: completed, 138 tools; no tracked status-page change.
- `python -I scripts/build_and_stamp.py`: blocked with `PermissionError: [Errno 13]` writing the first sibling Download Copy output, `dist/1099-quarterly-tax-calculator.html`. The sandbox permits writes only within the Reference Copy. No manual edit to the Download Copy was made.
- `python -I scripts/build_and_stamp.py --verify`: completed for the existing 154 sibling output files. This verifies their existing stamps, not a rebuild containing T10.
- PowerShell equivalent of the requested gate: `$env:DIST_REPO='../HelperCove.com-Download-Copy'; npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js`: selected 336 tests, then stopped before execution with worker `spawn EPERM`. No tests weakened or deleted; no passing browser-gate claim.
- Supplemental permitted build: `python -I scripts/build_and_stamp.py --dist-repo tmp/T10-build`: completed. Its `--verify` completed for all 154 outputs. Strict PDF checks against that built tool also completed as shown above. Its generated Reference manifest changes were restored to the initial contents because the sibling build was blocked and its outputs still match the original manifest.
- `git diff --check`: clean after restoring that generated manifest.

## Files changed

- `src/markdown-to-pdf-converter.html`: five-line letter-width correction.
- `scripts/verify_markdown_pdf.py`: regression fixtures, independent readers and strict structural checker.
- `reports/review/fix-T10.md`: this evidence and gate limitations.

Temporary PDFs, renders, historical HTML fixtures and logs remain under `tmp/pdfs/T10/`; supplemental build output remains under `tmp/T10-build/`. Cleanup was rejected by automatic command review with the stated reason `blocked by policy`, so these untracked evidence files were retained. Required follow-up outside this sandbox: rerun the sibling rebuild and Playwright gate in an environment permitting sibling writes and worker/browser process creation. No commits, pushes, branch changes, receipt changes or hand-edited audit statuses.

## Coordinator note

Codex ran in a sandbox that could not write the sibling Download Copy or start Playwright. The full gate was run by the coordinator after this report: see `reports/review/fix-T10-gate.txt` (exit 0, 336 passed). The `tmp/` evidence folder was removed after the gate; `scripts/verify_markdown_pdf.py` recreates its fixtures on each run.
