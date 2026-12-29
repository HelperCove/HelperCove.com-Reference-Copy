# Mind Map Maker — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-27 | Scope: static security review; no browser or network requests.
| ID | Severity | Location | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:tree-edit]+595-614; [SEC:import-parse]+1107 | addChild checks MAX_NODES but never MAX_DEPTH; repeatedly adding children creates a depth-61 map whose exported JSON is rejected on reimport. | Check parent depth before adding a child; refuse depths above MAX_DEPTH with a named MSG message and preserve map/history on refusal. | Open |
Checks: P0 CSP at L25; no executable HTML sinks, eval/new Function, network or storage APIs found by static scan.
Checks: import rebuilds allowlisted fields, caps JSON bytes/nodes/depth, validates font sizes/colors/ids; no object merge or dynamic regex.
Checks: textContent SVG rendering, fixed dated download names, bounded search, PNG side cap, labels and keyboard input guards reviewed.
Numeric fields/unit conversions/Intl.NumberFormat: N/A; no numeric input controls; export scales are fixed 1 or 2.
Scope note: tag table lists all 49 SEC anchors, but viewport-input is L2269, not L275; used actual anchor. Runtime behavior unverified.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
| ID | Location | Recheck | Status |
| :--- | :--- | :--- | :--- |
| S2-1 | [SEC:tree-edit]+596-619; [SEC:messages]+376; [SEC:node-actions]+1823-1842 | Depth 60 allowed; depth 61 refused before tree mutation; named message and temporary undo removal confirmed. | Fixed |
Targeted static review only; browser boundary/round-trip tests not rerun. No source edits.
CLEAN
