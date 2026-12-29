# PDF to Excel — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-28. Model: Codex. Static audit; no browser execution or network requests.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:columns]+735–783; [SEC:analyze-pages]+858–860; [SEC:extract]+1485–1510 | Untrusted PDF text is collected without item/character budgets; the full rows × seed-columns grid is allocated and copied before 200-column/2,000-row truncation, and the table cap is checked after conversion. A dense or compressed PDF below 250 MB can exhaust memory or block the UI before caps apply. | Bound extracted items/characters and total cells; enforce row/column/table budgets before allocation and conversion; stop with a text error and restore controls. | Open |
| S2-2 | Low | [SEC:constants]+386; [SEC:events-wire]+1928 | Build report tag references are uniformly 105 lines late (491/2033 reported versus 386/1928 actual), so prescribed audit ranges miss intended blocks. All 35 anchors exist. | Refresh the build report tag table and anchor references to the current source. | Open |
CSP at line 25 has the stated P2 directives, including connect-src 'none', wasm-unsafe-eval, blob workers and blob media; no independent canonical template comparison was authorized.
Reviewed own-code paths use textContent/value for PDF data, in-memory state, fixed/generated property keys, local blob downloads and an inline worker; no own-code network/storage API or HTML/eval sink identified.
XLSX uses string/finite-number values with one generated sheet name per table; CSV formula guard defaults on. Page-range expansion occurs before its 30-page slice (541–545), another pre-cap allocation path to bound with S2-1.
Vendor internals were outside the tagged read scope; runtime zero-network and malicious-PDF behavior remain unverified.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-28
Scoped to the Step 3 diff and round 1 fixes; no Step 6 repair record was available. Source unchanged.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 / Q5-1 | Med | [SEC:normalize-items]+560–598; [SEC:columns]+737–790; [SEC:analyze-pages]+859–861 | Node: a single 50,002-token item yields 50,002 normalized items, exceeding 50,000. Inner split loop has no cap; character/aggregate budgets remain absent. Early grid caps work: 2,001 × 201 becomes 2,000 × 200, both flags true; table cap precedes conversion. Enforce budgets inside splitting and before text/grid accumulation. | Open |
| S2-2 / L3-1 | Low | build report tag table | Retained Step 3 documented acceptance; no source change claimed. | Accepted |
Fixes: none. No receipt-only condition: validator not run. Q5-2 rationale correction remains a Step 6 handoff, outside the fixed security source blocks rechecked here.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-28
Scope: diff-r2 and round 2 fixed security blocks only; source unchanged; five in-memory Node cases, no new files.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 / Q5-1 | Low (residual) | [SEC:normalize-items]+566–577; [SEC:extract]+1499–1501,1535 | Inner item cap fixed (49,999 + split returns 50,000, flagged); oversized-item slicing works (30,000 becomes 20,000, flagged). Exact page cap plus extra stops and flags. Crossing final item returns 2,019,999 characters with truncated false: 99 × 20,000 + 19,999 + 20,000. Clip to remaining page budget and set flag immediately when skipping text. Existing warning propagation cannot display a warning without that flag. | Open |
| Q5-2 / L3-4 | Low | CSV guard rationale, round 2 fix notes | Correction matches prior evidence: trimStart guards tab/CR formulas; unchanged source not reread. | Fixed |
The original 50,002-token case now returns 6,667 items and truncated true due to the per-item character slice. Residual overshoot is bounded, reducing severity to Low; stated page limit and warning remain incorrect.
Fixes: none. Receipt-only condition does not apply; validator not run. Next: round 3 remaining-budget fix and boundary recheck.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-28
Scope: diff-r3 remaining-page-budget repair and current normalizeItems function only. Source unchanged; six in-memory Node tests passed; no test files created.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 / Q5-1 | Low | [SEC:normalize-items]+563–608; remaining-budget clip at 574–575 | Crossing final item now returns exactly 2,000,000 characters with truncated true. Exact fit returns 2,000,000 with false; extra item flags true. Prior caps remain effective: 50,002 split tokens produce 6,667 items/true; 30,000 characters become 20,000/true; 49,999 items plus split input stops at 50,000/true. | Fixed |
Unchanged warning propagation was verified in round 2 and was not reread; no browser preview rerun. Q5-2 remains previously verified Fixed; accepted findings unchanged.
Fixes: none. Receipt-only condition does not apply; validator not run. Continue remaining workflow checks; this is scoped security clearance, not final signoff.
CLEAN
