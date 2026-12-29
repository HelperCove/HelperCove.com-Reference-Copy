# Excel / Spreadsheet to PDF — Step 2 SECURITY / BLIND_AUDIT
Model: Codex; Date: 2026-12-27; Scope: static source audit, no network requests or runtime smoke tests.
All 31 [SEC:] anchors match the build tag table. CSP at line 25 matches the supplied P0 profile, including connect-src 'none'.
Own code has no network/storage, HTML-string, eval, or dynamic-function sinks; user values use textContent. Vendor SheetJS innerHTML at line 399 is an unused HTML-table reader; pdf-lib prototype helpers use internal library data.
CSV/XLSX report flow, numeric/range checks, A4/Letter orientation, bounded output model, PDF drawing and local Blob download reviewed. No user-keyed object merge found in own code.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-csv]+695–716; [SEC:rows-normalize]+753–767 | CSV is fully allocated/copied before caps; last-used-column detection scans fullCols × all.length. A first row of 100,000 empty fields followed by 100,000 one-cell nonempty rows is about 300 KB yet forces about 10 billion iterations before the 5,000 × 30 cap, blocking the tab. | Bound retained rows/columns during parsing; count truncation without retaining extras and find used columns by visiting existing cells, avoiding the sparse rectangle scan. | Open |
| S2-2 | Med | [SEC:file-load]+1457–1459,1495–1518 | The 25 MB compressed-file check does not bound XLSX expanded size. XLSX.read synchronously expands/parses the entire workbook, all sheets and cells, before sheet_to_json range limits apply; a highly compressed workbook can exhaust memory or freeze the tab. | Enforce named ZIP entry/total expanded-byte and sheet/cell budgets before inflation; bound workbook parsing and run it in a terminable worker with a time limit. Keep sheet extraction caps as a second layer. | Open |
Validation: source/control-flow evidence only; resource-exhaustion examples were not executed. Builder smoke claims were not adopted as independent test results.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
Scoped to S2-1/S2-2; static review plus bounded Node checks, no browser/network or source edits. Parser/guard bodies were manually mirrored from reviewed source; SheetJS ran from its actual inline block.
| ID | Severity | Where | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-csv]+734–787; [SEC:file-load]+1548–1551 | 300,001-byte sparse fixture retains 5,000 rows and <=31 fields, counts 95,001 extra rows; 51-row overflow count, far-column marker, BOM/quoted fields/CRLF checks succeed. Normalization receives a bounded rectangle. | None for original allocation/sparse-scan finding. | Fixed |
| S2-2 | Med | [SEC:file-check]+658–680; [SEC:file-load]+1528–1531 | Reopened: set a small valid XLSX EOCD total entry count to zero; guard returns 0 but actual SheetJS 0.20.3 still loads Data sheet. Count/size budgets can be bypassed. Normal load and over-budget-declaration refusal controls succeed; no large expansion executed. | Validate directory/count agreement and reject invalid preflight; enforce actual decompression budgets rather than trusting declarations. Worker omission alone is not the failure. | Open |
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-27
Only S2-2 rechecked. Step 3 diff is stale for this round; current guard/caller and latest fix notes were used. Fourteen bounded Node checks ran against a manually mirrored guard; no browser/full-page syntax check, network or source edits.
| ID | Severity | Where | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:file-check]+658–689; [SEC:file-load]+1536–1540 | Partial fix: zero count/size, mismatched or malformed directories now fail closed before XLSX.read; declared entry/size limits and ZIP64 refusals checked. Residual confirmed with bounded fixture: declared 1 byte passes, same deflate stream actually expands to 65,536 bytes. No oversized archive executed; this tests preflight, not full XLSX loading. | Enforce actual inflate-time output budgets in the decoder; declarations alone cannot bound expansion. Worker omission itself is not the finding. | Open |
S2-1 remains Fixed from round 1; not rerun. Fourteen checks include the normal ZIP budget, malformed directories, count/size mismatch, 2,001 entries, 200 MB boundary/refusal, ZIP64, short input and understated sizes. Full XLSX/browser regression remains unverified this round.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-27
S2-2 only; corrected diff-r2 plus current verifier/caller reviewed. Nine Node assertions ran the exact extracted helper; actual inline SheetJS loaded normal stored and deflated two-sheet XLSX. No browser/full-page syntax test or oversized archive run; aggregate cap exercised with a test-only 100-byte limit. S2-1 remains Fixed, not rerun.
| ID | Severity | Where | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:file-check]+712–725; [SEC:file-load]+1590–1596; inline SheetJS+388 | Streaming count closes the matching-header understated-size case. Bounded residual: central method=0, csize=usize=1 with unchanged deflated local headers returns verifier 1; actual reader reports Bad compressed size: 1 != 366. Decoder source confirms local-method inflate K(e,u) occurs before size checks, so the verifier has not bounded the stream SheetJS actually inflates. | Cross-check all local/central decoding and allocation fields, including ZIP64/descriptor overrides, before SheetJS; reject disagreement or ensure both consume exactly the validated stream under the same budget. | Open |
Checks: normal stored/deflated archives, understated size, encryption, unknown method, bad local offset, missing DecompressionStream, lowered aggregate caps; separate mismatch fixture reproduced. No source changes.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 4 — Codex — 2026-12-27
S2-2 only; Step 3 diff first, latest fixer tail and current fixed verifier/caller reviewed. Eight regression checks passed using exact extracted helpers and actual inline SheetJS under Node. All three nonempty inline scripts passed vm.Script syntax compilation (node --check equivalent). No browser, network, source edits or oversized archive execution. S2-1 remains Fixed, not rerun. This is a source fix, so receipt-only validation is inapplicable.

| ID | Severity | Where | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:file-check]+712-735; [SEC:file-load]+1692-1698; inline SheetJS+388 | Fixed-header mismatch checks work. Residual: local ZIP64 extra usize=65,536 over actual/fixed usize=834 passes verifier (1); actual inline reader allocates 65,536 bytes before throwing Bad uncompressed size: 834 != 65536. Extra-field overrides are not checked; fixed ZIP64 sentinels are unnecessary for this vendor path. | Reject ZIP64 extras in local and central headers, or validate all effective override sizes against the verified stream and downstream allocation budget before XLSX.read. | Open |

Regression checks: normal stored and deflated two-sheet workbooks verify and load; central-stored/local-deflate, local flags and both local size mismatches are refused; matching understated sizes are refused; signed data-descriptor deflated two-sheet workbook verifies and loads. Bounded residual independently reproduced, with Uint8Array constructor instrumentation observing the allocation; no large expansion run. Fix Log #22 is the current S2-2 status.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 5 — Codex — 2026-12-27
S2-2 only; previously read unchanged Step 3 diff retained, latest fixer tail and changed verifier reviewed. Exact extracted helpers and actual inline SheetJS ran under Node. All three nonempty inline scripts passed vm.Script syntax compilation; nine regression checks passed. No browser, network, source edits or oversized allocation. S2-1 remains Fixed, not rerun; receipt-only validation is inapplicable.

| ID | Severity | Where | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:file-check]+713-738; inline SheetJS+388 | ZIP64 extras now refused. Residual: descriptor flag skips local size checks; local usize=65,536 over central/actual usize=834 passes verifier (1), and actual reader loads both sheets while allocating 65,536 bytes. Also, local and central non-ZIP64 extra subheaders declaring 65,535 payload bytes inside a four-byte extra block pass (1): badExtra never rejects q advancing past end. | Bound effective local decoder allocation sizes for descriptor entries, safely handling zero placeholders; reject extra subfield payloads crossing their containing block before advancing. | Open |

Nine regressions: stored/deflated two-sheet workbooks verify and load; local/central ZIP64 extras refused; local/central truncated subheaders refused; local/central valid non-ZIP64 extras accepted; signed descriptor two-sheet workbook verifies and loads. Three bounded residual fixtures independently reproduced. Uint8Array constructor instrumentation observed the descriptor allocation; no oversized archive executed. Fix Log #24 records current S2-2 status.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 6 — Codex — 2026-12-27
S2-2 fixed blocks only; previously read unchanged Step 3 diff retained, latest fixer tail and changed verifier reviewed. Exact extracted helpers and actual inline SheetJS ran under Node. All three nonempty inline scripts passed actual node --check and vm.Script compilation. Fourteen scoped regression checks passed. No browser, network, source edits or oversized archive execution. S2-1 remains Fixed, not rerun; receipt-only validation is inapplicable.

| ID | Severity | Where | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:file-check]+713-744 | Descriptor local usize=65,536 over central/actual usize=834 and nonzero compressed-size mismatch now refused. Zero-placeholder and matching-size descriptor two-sheet workbooks verify and load. Local/central extra payload overruns now refused; ZIP64 and truncated subheader refusals retained. | None for the scoped fixed security blocks. | Fixed |

Fourteen checks: normal stored/deflated two-sheet XLSX verify and load; local/central ZIP64 extras refused; local/central truncated subheaders refused; local/central payload overruns refused; local/central valid non-ZIP64 extras accepted; zero-placeholder and matching-size descriptors verify and load; descriptor local uncompressed/compressed size mismatches refused. No residual reproduced in these fixed blocks. Fix Log #26 records current S2-2 status. Other rubric columns remain UNVERIFIED for this scoped pass; browser QA and final sign-off are not asserted.
CLEAN
