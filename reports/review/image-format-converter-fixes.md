# image-format-converter - fixes (Step 3 FIXER, Claude Sonnet, 2026-12-26)
Verification: code read only. No shell was available, so `node --check`, build and browser runs were NOT done (UNVERIFIED).
Shared files (src/_shared) untouched.

- S2-1 / L3-1 (High) Fixed: `[SEC:add-files]` no blob URL for rows that fail type/size checks; new `[SEC:vet-thumb]` `vetThumb` reads at most 256 KB, needs accepted signature and header size within 16.7 MP before `thumbOk`; `[SEC:item-row]` sets `img.src` only when `thumbOk` and not error. Verified by reading the code paths (add, render, remove, reset revoke an empty `srcUrl` safely). Thumbnails now appear a moment after adding, and not for huge or unreadable files.
- S2-2 / L3-2 (Med) Fixed: `[SEC:parse-number]` length cap 32 before the regex, regex changed to `\d+(?:\.\d*)?`; `maxlength="10"` on #maxW and #maxH. Verified by reading; "16,384" and "1200.5" still match.
- S2-3 / L3-3 (Med) Fixed: `[SEC:convert-all]` passes `isCancelled` (state.cancelled or stale token) to `HCImg.runQueue`; skipped files end as "canceled" through the existing onDone path.
- S2-4 / L3-4 (Low) Fixed: `[SEC:mime-for-format]` and `[SEC:normalize-format]` use own-property checks.
- S2-5 / L3-5 (Low) Accepted: GIF encoder boxed arrays; fix needs an encoder rewrite beyond a smallest-safe edit, output is still capped by 16.7 MP and the 256 MB pool. Follow-up: typed-array buffers and a higher `estimateScratchBytes("gif")`.
- L3-6 (Med) Fixed: footer ledger link added (`data-web-only`, hidden in a saved copy).
- L3-7 (Low) Fixed: guide prose now says JPG, BMP, and GIF flatten transparency.
- L3-8 (Low) Accepted: receipt `<model>` placeholders are stamped at Step 9.
- L3-9 (Low) Accepted: #template has no maxlength; the name is capped at 140 characters by `sanitizeFileName` and the pattern checks are linear.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1, Claude Sonnet, 2026-12-26)
Verification: code read only; no shell, build or browser run (UNVERIFIED). `src/_shared` untouched. Receipt `reports/image-format-converter.json` passes the gate (RECEIPT CHECK OK), so it was not edited.
- Q5-1 / L3-9 (Med) Fixed: `[SEC:validate-template]` now rejects patterns over `TEMPLATE_MAX_CHARS` (120) with new `MSG.TPL_TOO_LONG` before either regex scan runs, so the quadratic backtracking on repeated unclosed braces is bounded to 120 characters; `#template` has `maxlength="120"`. The default pattern (22 chars) is unaffected, and `formatFileName` falls back to the default for an over-long pattern. The earlier L3-9 acceptance is withdrawn. Step 7 should re-time `validateTemplate("{".repeat(n))`.
