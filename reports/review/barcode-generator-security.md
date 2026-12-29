# Barcode Generator — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26 | Model: Codex | Static audit; no browser or network execution.

| ID | Severity | Where | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| S2-1 | Med | [SEC:batch-check] L1557; [SEC:batch] L1059-L1067 | checkBatch passes the raw textarea instead of sanitized s.batch. parseBatch splits and scans the entire input before/after its 500-row cap, bypassing the named 20,000-character limit and allowing excessive allocation and UI blocking. | Pass s.batch and enforce LIMITS.batchTextMaxChars before splitting in parseBatch; report truncation with a named MSG constant. | Open |

Checks: CSP at L28 has default-src none, inline script/style only, self/data/blob images, font-src none and connect-src none; no prohibited execution, network or storage sinks found.
Checks: SVG text/attributes XML-escaped; DOMParser receives generated SVG; table cells use textContent; CSV formula prefixes guarded; filenames exclude path separators.
Checks: numeric controls use Number, finite fallback and clamps through sanitizeState/clampInt; geometry and sheet dimensions bounded; labels, live statuses and keyboard event wiring present. Intl.NumberFormat is unused.
Scope note: build tag table does not enumerate all 47 SEC anchors and some descriptions point at unrelated blocks; anchor search supplied the relevant security block boundaries. Lead should repair the review map.
Limitations: static review only; browser behavior, printing and full barcode parity not independently executed.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
| ID | Where | Recheck | Status |
| :-- | :-- | :-- | :-- |
| S2-1 | [SEC:batch] L1058-L1075 | Input sliced at LIMITS.batchTextMaxChars before split; cutText included in truncated. Actual parser executed in Node with validator stub: six focused cases passed, including million-character input, boundaries, row cap, CRLF and empty input. | Fixed |
Scope: changed batch parser only; no source edits or full-page/browser tests. Q5-1 checksum finding remains open outside this security recheck; no fix supplied for it.
CLEAN
