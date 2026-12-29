# signature-generator lead review (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)

Scope: build report tag table (35 [SEC:] anchors, all listed, matches Grep); blocks constants, styles, inks, messages, file-name, parse-name, parse-size, export-png, copy-summary read in full. Greps for innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR: no hits. Only external URLs are the two GitHub links (Inspect, Audit ledger), both outside code paths.

Checks: JSDoc present on each function read; limits in named constants ([LIMIT] 4096/2048/200/12000, name 60, pen 1-12, sizes 32/48/64/96); inputs read with Number() + Number.isFinite; messages from one MSG object; fixed download name `helpercove-signature-<slug>-<UTC>.png`; no storage; no network; textContent only. Not run: browser checks (contrast, 320/768/1280, theme, file://), covered by the builder self-check and the gate.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:export-png] 1124-1126 | Blob URL from the last download stays alive until the next save or page close (revoked only at the next savePng). | None needed: single small blob, revoked on the next save; revoking right after click can cancel the download in some browsers. | Accepted |
| L3-2 | Low | [SEC:copy-summary] 1210-1211 | Fallback textarea sets inline `style` through CSSOM. | None needed: CSSOM writes are not blocked by the P0 CSP; element removed at once. | Accepted |

No High or Medium findings. Tag table is accurate.
