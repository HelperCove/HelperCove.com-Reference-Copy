# merge-pdf fixes (Step 3 FIXER, DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)

Verification note: this session had no shell, so no test, build or `node --check` was run. Each fix was checked by reading the edited block. Steps 4/5 must run the gate and QA.

## Shared change (router approved)
`src/_shared/pdf-core.js`, blocks `[SEC:core-cmap]`, `[SEC:copy-clone-value]`, `[SEC:copy-annotation]` only. The file is inlined into **merge-pdf.html, compress-pdf.html and pdf-editor.html**. Those pages pick up the change on their next build; I did not touch them.

- S2-1 / L3-1 (High) `[SEC:core-cmap]`: block search now uses `indexOf` (linear; a missing end tag stops the scan), every regex match is charged to the budget before any `continue`, hex runs are bounded ({1,256}, {1,16}) and `[...]` arrays to 16,384 characters. Read the block back; behaviour for normal CMaps is the same. Fixed.
- S2-2 / L3-2 (High) `[SEC:copy-clone-value]`: dicts with `/Type /Filespec` or `/EmbeddedFile` return null; keys `AF`, `EF`, `EmbeddedFiles` are skipped in the generic clone; streams typed `/EmbeddedFile` are dropped; `F`, `FFilter`, `FDecodeParms` are removed from copied stream dicts. Fixed.
- S2-3 / L3-3 (Med) `[SEC:copy-annotation]`: the object read by `getObj` is dropped when it is a `PdfRef` or `PdfName`; keys `AF`, `EF`, `JavaScript`, `RichMediaContent`, `3DD`, `Rendition`, `Sound`, `Movie` are no longer copied. The full subtype/key allowlist rewrite was not done: the smallest safe edit was kept. Fixed (partial hardening, rest Accepted: other keys are still cloned through the filtered generic path, and actions and destinations already go through the allowlist).

## Page change
- S2-4 / L3-4 (High by lead, Med by security) `src/merge-pdf.html` `[SEC:page-ranges]`: range text over 2,000 characters or over 500 tokens is refused with a plain message; whitespace and dashes are folded with `/\s+/` then `/ ?- ?/` (linear). Fixed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1, Claude Sonnet, 2026-12-26)
No shared change this round: `src/_shared/pdf-core.js` was not edited (compress-pdf and pdf-editor are unaffected). No build, test or shell run; fixes checked by reading the edit. Receipt `reports/merge-pdf.json` is valid per the gate log; unchanged.
- Q5-1 (Med) `src/merge-pdf.html` footer: added `<p data-web-only>` link "View Audit Ledger" to `audit/merge-pdf/AUDIT.md`, same markup as compress-pdf. Fixed.
- Q5-2 (Med) deferred runtime checks: needs a browser; none in this session. No change. Open (Reopened in the Fix Log).
- Q5-3 (Low) `.page-sheet` / `::after`: `#ffffff` and `#111111` (x2) replaced by `var(--bg)` and `var(--line)`. Fixed.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2, Claude Sonnet, 2026-12-26)
No shared change this round: `src/_shared/pdf-core.js` not edited (compress-pdf and pdf-editor unaffected). `src/merge-pdf.html` not edited. No build, test or shell run. Receipt `reports/merge-pdf.json` is valid per the gate log (RECEIPT CHECK OK); unchanged.
- Q5-2 (Med) deferred runtime checks: still needs a browser (request log, Big 5 UI, theme/keyboard/overflow at 320/768/1280, file://). No code defect to fix, so no edit. Open (Reopened, Fix Log F26).

## Not code
- L3-5 (Low): ledger F1 says bookmarks and /AcroForm carry over. The source writes a catalog with only `/Type` and `/Pages`, so neither exists. No code change (omitting them is the safe side). Accepted; the Fix Log row says F1 does not match the source.
- L3-6 (Low): Design B runtime checks (contrast, 320/768/1280 px, file:// copy) not run in this step. Accepted, left to Steps 4/5.
