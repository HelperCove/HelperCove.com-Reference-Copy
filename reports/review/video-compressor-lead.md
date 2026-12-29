# video-compressor — Step 3 lead findings (BLIND_AUDIT, Claude Sonnet, 2026-12-28)

Read: build report, blocks engine-load, file-load, download, export-run, events-wire. Not a full read; Design B visual checks not run (no browser in this step).
Tag table check: 34 `[SEC:]` anchors found by Grep, all match the build report list and line numbers. Table risk-tag lines were not re-verified one by one.
No innerHTML/outerHTML/document.write/eval/new Function seen in the blocks read. File name and error text go through textContent.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:file-load] 2018 (addFile) | While an export runs, a drop or picked file calls addFile, which replaces state.source, bumps speedToken and hides the result box. The running export keeps the old source and later shows a result for a file that is no longer the loaded one. | Return early from addFile when state.exporting, with the existing MSG.keepOpen status. | Open |
| L3-2 | Low | [SEC:file-load] 2018 | Loading a new file does not revoke state.lastResultUrl, so the old result Blob stays in memory until reset or the next export. | Revoke and clear it in addFile on success. | Open |
| L3-3 | Low | [SEC:events-wire] 2205 | A file dropped outside the drop zone is not prevented, so the browser can navigate away from the page. beforeunload asks first when a file is loaded. | Accept; page-level drop handler would be a new behaviour. | Open |

Notes are true for the blocks read (JSDoc present, anchors match). No High findings.

Merged after the blind part (security report S2-1, Med): confirmed at [SEC:export] 1589-1592, no abort check after muxToBlob.
Outcome: S2-1, L3-1, L3-2 Fixed; L3-3 Accepted. Details in video-compressor-fixes.md. Not run in a browser.
