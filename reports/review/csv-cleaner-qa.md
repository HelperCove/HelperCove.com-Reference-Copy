# CSV Cleaner and Merger — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2027-01-01)

## Scope & Checks Run
- Node (Zone 3): constants (25 / 52428800 / 50000 / 200 / `__all__`), spec cases 1-9 & 11, S2-1 NUL-byte dedupe (rowsAfter 2, dups 0), unclosed quote warning, merge-off notes (1 and 2 ignored files). All pass.
- Playwright (`file://` on `src/csv-cleaner.html`): SEO title/description, Design B (`hue-text`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden), 0 px overflow at 320/768/1280 px, theme toggle, case 10 sample stats (11/3/1/7, 6 headers, first row exact), Clear disables download, Big 5 (empty CSV, non-CSV rejected, XSS `<b>`/`<img>` neutralized, overlapping file picks L3-1), 0 network requests, 0 console/page errors, 0 storage.
- Build verify: `python -I scripts/build_and_stamp.py --verify` OK (`sha256_dist` `64bb32bccab831961011ec54ded041ac3336b6c3134e4e67111fc6e464e50313`).

## Prior Findings Verification
- L3-1 (Med, Fixed): Confirmed in browser — overlapping file picks merge both files (rowsBefore 4).
- S2-1 (Med, Fixed): Confirmed in Node — NUL-byte cells stay distinct (rowsAfter 2, duplicatesRemoved 0).
- S2-2 (Med, Fixed -> **Reopened as Q5-1**): Failed in browser. Selecting `col:__all__` in `#dedupe-key` still yields `dupRem 0, rowsAfter 4` (expected `1, 3`).
- S2-3 / L3-2 (Low, Accepted): Agreed — spec case 2 conflicts with header-excluded cases 4, 8, 10.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| Q5-1 | Med | `[SEC:compute-ui]` 1005 | `readOptions` strips `col:` to `"__all__"` and passes it to `resolveKeyIndex`, which returns `-1` for `ALL_COLUMNS`, so a real `__all__` column silently falls back to All columns (S2-2 not closed in UI). | Look up the stripped header directly with `union.indexOf(picked.slice(DEDUPE_COL_PREFIX.length))` instead of `resolveKeyIndex`. | Open |

## Rubric (1-7)
CSP/0-Net: PASS | Security: FAIL | Big 5: PASS | A11y/Theme: PASS | Size: PASS | Sync: PASS | Redesign: PASS

Verdict: FAIL 1

## Round 1 Recheck — Step 6 (`TESTER` / `RE_VERIFY`, `Antigravity (Gemini)`, `2027-01-01`)
- Scope: Q5-1 / S2-2 (`[SEC:compute-ui]` line 1004, `readOptions` direct `unionHeaders(...).indexOf(...)` lookup).
- Playwright Chromium (`file://` on `src/csv-cleaner.html`, CSV `__all__,n / a,1 / a,2 / b,3 / c,4`):
  - Default `__all__` (All columns): `4 / 0 / 4`.
  - Selected `col:__all__`: `4 / 1 / 3` (dedupes on the real `__all__` column).
  - Selected `col:n`: `4 / 0 / 4`.
  - Switched back to `__all__`: `4 / 0 / 4`.
  - 0 console/page errors, 0 network requests.
- Status: Q5-1 / S2-2 **Fixed**.

CLEAN
