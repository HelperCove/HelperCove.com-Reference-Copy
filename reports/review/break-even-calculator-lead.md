# Lead review — break-even-calculator (batch-37 Step 3 REVIEWER / BLIND_AUDIT)

Read: brief, spec, build report, Zone 3 (279-646), Zone 4 (648-923), head/CSP/title/meta. Security report not opened when this was written.

Checked OK: P0 CSP exact; title and meta match spec; formulas, EPS ceil, half-up rounding, exact vs whole revenue rows, messages, 10 worked cases (by code reading); textContent only; no storage/network; 20 [SEC:] anchors all in the code; JSDoc on functions; Escape reset ignores fields; web-only hiding on file://.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:constants] 284, [SEC:compute-all] 550 | `MAX_RESULT = 1e15` refuses spec-valid input (limit in spec is only "12 digits"; e.g. F=999999999999, p=0.01, v=0 gives 1e14 units but p=0.000001 gives >1e15 and is refused). The cap is not in the spec. | Remove the cap and message; keep the finite check; make format2/formatWhole print large values as plain digits (no "1e+21"). | Open |
| L3-2 | Low | [SEC:compute-all] 543 | Whole units show 0 when exact units are positive but below 1e-9 (for example F=0.000001, p=1e9, v=0). | Accept: needs more than 12 digits of range in practice; spec fixes `ceil(U - 1e-9)`. | Open |
| L3-3 | Low | page/spec | Spec header says URL `/work-and-business/...` and hub Work & Business; brief says `/money-and-insurance/...` and the band link goes to `money-tools.html`. | Accept: brief is the current routing; not a source defect. | Open |
| L3-4 | Low | build report tag table | Table lists 6 tags only and no `[SEC:]` anchor ranges (same as S2-2 seen later if present). | Accept: builder report is not edited in this step. | Open |
