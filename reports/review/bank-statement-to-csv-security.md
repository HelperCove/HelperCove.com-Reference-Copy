# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-31
Static review: 58 anchors match the build report; CSP at line 26 matches P0. Own code uses textContent/value, Number and finite checks; no storage/network or HTML/evaluation sinks found. PDF loading disables evaluation at line 1855.
Scope: tagged parser/controller blocks; embedded vendor internals and browser runtime not independently verified.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:export-csv-escape]+1057; [SEC:export-tsv]+1085 | Untrusted descriptions starting with spreadsheet formula prefixes survive CSV/TSV export; isolated execution preserves =1+1 verbatim. RFC quoting does not prevent spreadsheet evaluation. | Neutralize formula-leading untrusted text cells in both export paths while preserving numeric amount cells and RFC quoting. | Open |
| S2-2 | Med | [SEC:row-model]+1589; [SEC:export-block]+2043 | Imported rows initialize dateError to null without validation. Imported 02/30/2026 is flagged but computeSummary reports errorCount 0, allowing export contrary to the invalid-date guard. | Apply the same date validation to parsed/promoted rows as manual edits before enabling export/copy. | Open |
| S2-3 | Med | [SEC:pdf-pages]+1868; [SEC:parse-round]+447; [SEC:render-raw]+1548 | Only compressed input bytes are capped; expanded pages/items/text/rows are unbounded. Main-thread extraction, quadratic line grouping and eager DOM rendering can exhaust memory or freeze the page for an accepted PDF. | Define reviewed named resource limits/messages, stop extraction before exceeding them, and bound or paginate rendered rows/raw lines. | Open |
Validation: isolated Node execution of pure parser/export functions reproduced S2-1 and S2-2; no network requests, browser execution or repository test files used.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31
- Scope: Step 3 diff and round 1 S2-1/S2-2 fixed blocks only; no source edits.
- S2-1 Fixed: [SEC:export-matrix]+997, 1023-1055 neutralizes formula-leading date/description text in all three layouts; numeric amounts remain untouched. CSV/TSV share this matrix.
- S2-2 Fixed: [SEC:row-model]+1601-1615 calls validateRowDate before returning; [SEC:row-edit]+1644-1648 sets dateError for invalid nonempty dates and allows empty dates.
- Validation: 45 isolated Node assertions passed across CSV/TSV layouts, formula prefixes, numeric amounts, and invalid/valid/empty date wiring. Unchanged date/format helpers stubbed; no browser verification or full-suite run.
- S2-3 remains Accepted per Step 3: expanded resource limits need a spec decision; unchanged block not rechecked. No receipt-only finding.
CLEAN
