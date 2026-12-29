# trim-video — Step 3 LEAD (REVIEWER / BLIND_AUDIT), Claude Sonnet, 2026-12-28

Scope: tag table checked (45 `[SEC:]` anchors from Grep match the build report list exactly; risk tag lines not re-verified one by one). Blocks read: file-load 780, export 1117, waveform 1459, file-add 1711, export-run 1751. CSP line 25 equals P2. Grep: no innerHTML/outerHTML/document.write/eval/new Function/storage/fetch in page code. Input disposal on clip removal is present (1668). Not run: browser, contrast, 320/768/1280 px, Design B visual check (static review only).

| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:export] 1185-1188, [SEC:export-run] 1833 | Abort is checked before `muxer.finalizeBlob()` only. Cancel pressed while finalizing is ignored: the blob is returned and `runExport` shows "Done" and auto-downloads. | Re-check `o.signal.aborted` after `finalizeBlob()` and throw `abortError()`; same guard in `runExport` after `exportProject`. | Open |
| L3-2 | Med | [SEC:file-add] 1717-1738, [SEC:waveform] 1466 | No cap on clip count or total bytes across files. Each add starts a whole-track audio decode (`ensurePeaks`) that is never serialized, so many large files decode in parallel. | Add `MAX_CLIPS` and `MAX_TOTAL_BYTES` limits with MSG text, refuse beyond them in `addFiles`. Keep the per-file 2 GB limit. | Open |
| L3-3 | Low | [SEC:waveform] 1492 | If a clip is removed while its peaks decode, the result still writes to `state.peaks` (small leak, no crash). | Accept. | Open |
| L3-4 | Low | [SEC:export-run] 1813 vs 1843 | Switched-format status is overwritten by the Done text; the Done text repeats the switch, so no information is lost. | Accept. | Open |
