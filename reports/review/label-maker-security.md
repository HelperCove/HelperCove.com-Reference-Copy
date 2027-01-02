# Step 2 SECURITY / BLIND_AUDIT — label-maker
2027-01-01 | Model: Codex | Static audit; no runtime/browser or adversarial testing.
Checked all 29 anchors against the tag table; exact P0 meta at line 25; no network/storage or forbidden execution sinks found by static scan. XML escaping and textContent protect user-text DOM paths; numeric controls use Number and finite checks. No prototype-merging writes found.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:settings]+533–534 | Normalization rounds label dimensions to two decimals, changing the specified return-label height 66.675 mm to 66.68 mm before layout/export. The spec rounds geometry totals, not preset dimensions. | Preserve preset/input dimension precision through layout; round only the specified geometry outputs. | Open |
| S2-2 | Med | [SEC:csv-parse]+601–610 | Delimiter detection counts separators inside quoted header fields and reads only the first physical line; valid quoted or multiline headers can select the wrong delimiter. | Detect separators outside RFC-style quoted fields over the complete logical header record. | Open |
| S2-3 | Med | [SEC:events-csv]+1832; [SEC:project]+1004,1039 | Mapping selection and project round trips clamp column indexes to 100 although the UI offers every parsed column and the spec sets no column cap; later columns map to the wrong data. | Validate indexes against actual parsed headers consistently without the invented cap. | Open |
| S2-4 | Med | [SEC:actions-project]+1684; [SEC:events-csv]+1812; [SEC:project]+1026 | CSV and project uploads are fully materialized before any size check; project JSON has no pre-parse bound. The CSV character slice does not bound file-read allocation. | Define documented import byte limits and named messages; reject oversized files before file.text(), and bound project text before JSON.parse. | Open |
Limitations: static review only; browser keyboard behavior, zero-request runtime, vendored-library internals and visual rendering remain unverified.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
- Scope: Step 3 diff and S2-1–S2-4 fixed security blocks only; no source edits.
- S2-1 Fixed: normalizeSettings retains 66.675 mm through repeated normalization; inputs use step 0.001 (169–170, 551–552).
- S2-2 Fixed: detectDelimiter passes quoted, escaped-quote, multiline, comma, semicolon and tab cases; parseCSV preserves quoted headers (619–642).
- S2-3 Fixed: mapping yields c149/c120/blank/c101; project round trip preserves [149,120,-1,101]; change handler retains 149 (1034,1069,1870).
- S2-4 Fixed: upload handlers reject oversized File stubs before text() (zero reads); named messages match and CSV picker clears (1714,1844–1847). Project parsing is bounded through its upload caller.
- All Node assertions passed; system-temp script deleted. No browser/full-suite rerun. Receipt-only condition did not apply.
CLEAN
