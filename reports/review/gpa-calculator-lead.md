# gpa-calculator — Step 3 lead (REVIEWER, BLIND_AUDIT, Sonnet low, 2026-12-27)

Read: build report, [SEC:] grep (24 anchors, tag table matches), blocks constants/rational/parse-decimal L500-635, csv L1076-1129, actions L1483-1575.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| (none) | - | - | No High/Med/Low finding in the blocks read. | - | - |

Checks:
- Inputs: parseDec/parseLimited use anchored digit regex, length 14, max 6 decimals, finite and non-negative; return null, never NaN. PASS (read).
- No eval/new Function/innerHTML in blocks read; results use textContent; Copy/Print use textContent. PASS (read).
- CSV: formula guard on = + - @ tab CR, quotes doubled, fixed name helpercove-gpa-grades-YYYYMMDD.csv, blob URL revoked. PASS.
- Limits in named constants L505-514; messages via MSG. PASS.
- JSDoc and [SEC:] anchors in the read blocks match code.
- Not run: browser, contrast, 320/768/1280 layout, file:// copy (build report claims them; I did not re-verify). UNVERIFIED by me.
