# fix-T53: small UX

Task: T53 - Small UX. Escape should not wipe forms [L1]. Check old-URL redirects for new tools [L5]. Keep real audit dates [L6] and measured CSP flags [L7].

## L1 — Escape wipes forms: NOT FIXED (stopped and listed, as the handoff directs)
**Finding confirmed.** Many tool pages attach a document-level `keydown` handler that calls `reset()` / `resetAll()` / `applySample()` / `onReset()` / `handleReset()` / `clearAll()` when Escape is pressed, with no check of the focused element. A stray Escape wipes typed numbers or text. Example: `mortgage-calculator` (`document.addEventListener("keydown", function (e) { if (e.key === "Escape") reset(); });`).

**Why it is not in this PR:** fixing it touches about 69 tool source pages. Every changed tool page gets a new dist hash, so every affected receipt becomes stale and must be re-signed (receipt `sha256_dist` + `resignoffs` row + ledger line). That is a separate, mechanical but wide change and needs a full rebuild and sign-off pass. Per the handoff rule ("if a change would affect many pages and you cannot finish a clean sign-off for all, stop and list"), the pages are listed here instead of leaving tools unsigned.

**Proposed rule (one change per page):** Escape resets only when focus is NOT in a text field, textarea, select, range input or `contenteditable` element (`document.activeElement` check, as `word-counter`, `text-to-speech`, `zip-unzip` and `xml-formatter-validator` already do), or closes an open dialog/menu. Inside a field, Escape does nothing (or blurs the field). Existing guarded pages: 22 (audio-converter, base64-encoder-decoder, case-converter, compound-interest-calculator, date-calculator, debt-payoff-calculator, excel-to-pdf, fence-calculator, gcf-calculator, gpa-calculator, html-to-pdf-converter, kinetic-typography-studio, ovulation-calculator, qr-code-generator, random-picker, regex-tester, signature-generator, text-to-speech, topsoil-calculator, uuid-generator, wallpaper-calculator, xml-formatter-validator).

**Tools whose Escape handler is unguarded (about 69; handler calls a reset/clear, no activeElement/tagName check in its handler lines):**
1099-quarterly-tax-calculator, 401k-calculator, age-calculator, angle-converter, area-calculator, barcode-generator, bmi-calculator, body-fat-calculator, brick-calculator, calorie-tdee-calculator, collage-maker, concrete-slab-calculator, cron-dst-schedule-previewer, csv-to-markdown-table-converter, due-date-calculator, electricity-cost-calculator, energy-converter, factor-calculator, flashcard-maker, flooring-calculator, flow-rate-converter, fraction-calculator, frequency-converter, gif-maker, html-tag-entity-stripper, hvac-btu-room-load-estimator, ideal-weight-calculator, image-upscaler, investment-calculator, invoice-receipt-generator, layered-image-editor, lcm-calculator, logo-maker, markdown-to-pdf-converter, mortgage-calculator, mortgage-refinance-calculator, mp4-to-mp3, number-base-converter, paint-calculator, paver-calculator, pdf-metadata-cleaner, pdf-to-word, percentage-calculator, powerpoint-to-pdf, prime-number-calculator, protect-pdf, ratio-calculator, rent-vs-buy-calculator, retirement-calculator, roth-ira-calculator, salary-calculator, sales-tax-calculator, smart-quotes-dashes-normalizer, sod-calculator, solar-array-payback-estimator, split-pdf, square-footage-calculator, stair-calculator, tip-calculator, typing-test, unix-timestamp-converter, url-encoder-decoder, video-compressor, video-converter, video-to-gif, volume-calculator, water-intake-calculator, word-counter, yaml-json-toml-converter.
- The list comes from a static scan (Escape handler + reset/clear call + no guard keyword in its window). A few pages are borderline (for example `typing-test` Escape resets the test, which is its flow; `word-counter` clears only outside the text box, which is the wanted behaviour) and need a look when the fix is done.
- No tool `src/*.html` page was changed, so no receipt changed: 138 PASSING stays.

## L5 — old-URL redirects: checked, no change needed
- The new tools from batch-28/29/30 are: brick-calculator, cron-dst-schedule-previewer, electricity-cost-calculator, fence-calculator, flooring-calculator, html-to-pdf-converter, hvac-btu-room-load-estimator, kinetic-typography-studio, markdown-to-pdf-converter, paver-calculator, sod-calculator, solar-array-payback-estimator, stair-calculator, topsoil-calculator, wallpaper-calculator, yaml-json-toml-converter.
- None of these has an entry in `deploy/_redirects`, and none existed on the v1 site: the redirect map only lists v1 `/file-and-text/...`, `/home-and-project/...`, `/money-and-insurance/...`, `/work-and-business/...` URLs. So there are no legacy URLs to redirect (confirming "genuinely new, no action").
- All 103 existing redirect targets point to a real `src/<slug>.html` page (checked).

## L6 — real audit dates: already correct
- `scripts/build_and_stamp.py` writes `built_at`/`updated_at` (build date) only into `manifests/tools.json`; it does not write `audit/<slug>/AUDIT.md` or `reports/<slug>.json` (grep: no ledger/receipt writes in the build, status or build_all scripts). Audit ledgers and receipts keep their real dates ("Entry #N — ... (date)" and `resignoffs[].date`).
- `built_at` is the build date, not an audit date; the status page "Built" column says so. For a date per tool, read the receipt/ledger.

## L7 — measured CSP flags: FIXED
- `scripts/build_and_stamp.py`: `csp_verified` in `manifests/tools.json` was a constant `True`. Now the build reads back the bytes written to `dist/<slug>.html`, parses the CSP meta again (`csp_in_head`), fails if the measured profile differs from the declared one, and stores `csp_verified = (measured == declared)`.
- `--verify` now also fails when `csp_verified` is not `True` in `tools.json` (the value is checked, not assumed).
- `scripts/generate_status_report.py`: the status page shows the CSP profile only when `csp_verified` is true; otherwise it shows `NOT VERIFIED`.
- All 138 tools still build `PASSING` with `csp_verified: true`; `--verify` and the consistency check pass.

## Gate
`reports/review/fix-T50-T53-gate.txt`.
