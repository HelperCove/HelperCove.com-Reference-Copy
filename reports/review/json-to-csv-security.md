# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-01
Static review of tagged blocks; all 20 SEC anchors match the build report. No browser checks run.
CSP has connect-src 'none'; no network/storage APIs or HTML/eval sinks found. User data uses value/textContent; copy and fixed data.csv download are local.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:flatten]+331,333,353 | Ordinary output maps invoke the __proto__ setter: with flatten off, an object value changes the row prototype; primitive __proto__ keys disappear in either mode. Node: [{"__proto__":7}] returns No columns to convert instead of a __proto__ column containing 7. | Use null-prototype maps for every flat/wrapped row and own-key-safe reads. | Open |
| S2-2 | Med | [SEC:convert]+423-450 | MAX_OUTPUT is checked only after every padded row and the joined CSV are allocated. Small sparse JSON with many distinct columns expands as rows times columns, so the cap does not bound work/memory and the page can freeze before returning the limit message. | Track UTF-8 output bytes while constructing records, including delimiters and CRLF, and stop at MAX_OUTPUT before allocating the complete output. | Open |
| S2-3 | Med | [SEC:file-read]+628-635; [SEC:events-input]+646-648 | Wrong-type, oversized, failed or aborted file reads only show errors; old state.csv and enabled Copy/Download remain. During invalid text debounce, stale exports also remain enabled. This contradicts disabled exports while invalid. | Invalidate export state immediately on input changes and file rejection/read failure; enable only after successful current conversion. | Open |
Evidence: Node ran extracted pure functions in an isolated VM; __proto__ primitive-key case reproduced. Resource expansion and export-state findings established by control flow; no stress test run.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
| ID | Recheck evidence | Status |
|---|---|---|
| S2-1 / L3-2 | Node: primitive __proto__ gives header and 7; nested key preserved; flatten-off map has null prototype. | Fixed |
| S2-2 / L3-3 | Node: 4000 sparse rows succeed; 6000 return output limit. UTF-8/CRLF: 7-byte output fails test-only cap 6, succeeds cap 7. Running cap checked before final join. | Fixed |
| S2-3 / L3-1 | Node controller harness: wrong type, oversize, read error, abort and input debounce invalidate exports. renderInvalid stubbed; no browser rerun. | Fixed |
Changed security blocks only. No new findings. Initial controller extraction syntax error corrected; all targeted assertions passed. No source edits or temporary files.
CLEAN
