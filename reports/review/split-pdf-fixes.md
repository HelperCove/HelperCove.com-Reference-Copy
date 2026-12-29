# Split PDF — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-27)

- S2-1 (Med) [SEC:range-parse]: input over 2000 chars is refused; whitespace normalization is now `\s+` then ` ?- ?` (linear); expansion work budget 2,000,000 page numbers; new `MSG.errRangeLong`. Checked by reading only (no shell this session). Fixed.
- S2-2 (Med) [SEC:compute-zip]: cumulative single-page PDF bytes capped at 256 MB (`MAX_EXPORT_BYTES`); throws `ExportTooBigError` before `zipSync`; `explainPdfError` maps it to new `MSG.errExportBig`. Not run on a large PDF. Fixed.
- L3-1 Accepted: `errSaveFailed` stays as an unused fallback; split-time errors show the damaged text.
- L3-2 Accepted: cosmetic wording.
- L3-3 Accepted: grid keeps last valid selection during a range error; buttons are disabled, same as live tool.
- L3-4 Accepted: double parse kept; QA to check memory on a large PDF.
- Build report tag table: lines are now stale by about +3 to +30 after the edits above; the `[SEC:]` names are unchanged. Shared files: none needed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1)

- Q5-1 (Med) [SEC:theme]/[SEC:web-only]: Open, no source change. It is an environment blocker (Chromium spawn EPERM), not a page defect, and no edit to `src/split-pdf.html` can produce the missing browser evidence. Needs a browser-capable run. Nothing was executed this session (no shell). Shared files: none needed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2)

- Q5-1 (Med) [SEC:theme]/[SEC:web-only]: Open, no source change. Still the Chromium spawn EPERM environment blocker; no edit to `src/split-pdf.html` can produce the missing browser evidence. Receipt `reports/split-pdf.json` is valid (gate log RECEIPT CHECK: OK), not edited. No shell this session; nothing was run. Shared files: none needed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 3)

- Q5-1 (Med) [SEC:theme]/[SEC:web-only]: Open, no source change. Same Chromium spawn EPERM environment blocker; no edit to `src/split-pdf.html` can produce the missing browser evidence. Receipt not edited (not reported invalid). No shell this session (Bash disabled); nothing was run. Shared files: none needed.
