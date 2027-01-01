# blood-pressure-log — fixes (Step 3 FIXER, Claude Sonnet, 2027-01-01)

- S2-1 / L3-1 (Med, [SEC:csv-field]): csvField now prefixes string text starting with = + - @ tab or CR with an apostrophe, then applies RFC 4180 quoting. Numbers and null are untouched. Node run on the changed code: "Take with coffee, seated" -> "\"Take with coffee, seated\"" (spec case 10 unchanged); "=1+1" -> "'=1+1"; "@SUM(A1)" -> "'@SUM(A1)"; "-5 x" -> "'-5 x"; `ok "q"` -> `"ok ""q"""`; 120 -> 120; null -> empty. Fixed. Note: notes that start with those characters export with a leading apostrophe; accepted trade-off against the spec's CSV fidelity.
- L3-2 (Low): None of these shows as no symptoms; matches the spec. Accepted.
- L3-3 (Low): crisis alert live-region polish; text also shown via the Range column. Accepted.
- L3-4 (Low): spec URL (/file-and-text/) differs from the brief (/home-and-project/); not a source defect. Accepted.
- Shared changes needed: none. Build tag table: correct.
