# Lead review — json-to-csv (batch-34 Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet)

Scope: spec, build tag table, Zone 3 (250-455), Zone 4 (458-657), grep of sinks/CSP. Security report not opened until this file was written.

Checked OK: 20 `[SEC:` anchors match the tag table; CSP is the exact P0 string; no innerHTML/outerHTML/document.write/eval/new Function/storage/network; all spec messages and limits present in `MSG` and constants; spec test cases 1-11 match the code by reading (CRLF join, quote rule, union columns, wrap, `value` column, arrays-of-arrays padded, no header).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:file-read] 622-636 | Bad type, over-5MB and read-error paths only call `showErrors`. The old CSV stays in `state.csv`, `#csvOut` and Copy/Download stay enabled, so stale data can be exported beside an error. Spec: buttons disabled while invalid. | Call `renderInvalid([msg])` in those three paths. | Open |
| L3-2 | Low | [SEC:flatten] 327-356 | `out` is a plain `{}`, so a JSON key `"__proto__"` is dropped (object value sets the prototype, primitive is ignored). Data loss in a column. | Use `Object.create(null)` for `out` in flattenRow and the wrap object. | Open |
| L3-3 | Low | [SEC:convert] 400-453 | Output cap is checked after the whole CSV string is built (peak memory). Input is capped at 5 MB so growth is bounded by columns x rows. | Accept; cheap running-size check optional. | Open |

Not checked: Design B visuals, contrast, responsive widths (build report smoke only; Step 5 QA owns them). Lines 1-249 and 658-776 not read.
