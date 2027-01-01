# PDF to PowerPoint — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2027-01-01 | Fixes: none
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:notes]+761 | Unanchored `[ ]*\n[ ]*` retries across a space run: PDF notes with 10000/20000/40000 interior spaces took 87/337/1355 ms in Node; larger text blocks the main thread and Cancel. | Use linear whitespace cleanup preserving the specified output; test long runs with and without newlines. | Open |
| S2-2 | Med | [SEC:parse-range]+604; [SEC:limit]+1100 | Range mode enumerates every page before the 100-page check; `1-1000000`, total 1000000, allocates 1000000 entries (65 ms); repeated overlapping ranges repeat the work, with no input bound. | Validate range tokens/endpoints first, then use bounded interval union/counting and enforce the existing cap before materializing pages; preserve sorted unique results and exact messages. | Open |
| S2-3 | Med | [SEC:events-file]+1463; [SEC:file-load]+1005; [SEC:render-queue]+1343 | Drop accepts a replacement during conversion: handleFile increments gen but never clears converting; the old finally skips cleanup on gen mismatch, leaving later Convert and Download again inert. | Block replacement while converting, or finish cancellation and reset conversion state before loading; test drop during rendering and during PPTX writing, then convert again. | Open |
| S2-4 | Low | [SEC:constants]+436; [SEC:web-only]+1682 | Build tag table lists all 34 anchors nine lines later than actual source (445/1691 instead of 436/1682); scoped reads can miss block starts. | Record corrected references in the authorized Step 3 handoff/fix log; leave the immutable builder report unchanged. | Open |
Checks: exact P2 CSP at line 26; own-property embedded resource lookup, isEvalSupported:false, local bytes, textContent DOM output, escaped deck subject, fixed download name, memory-only controller; numeric spec examples matched in Node.
Limits: static controller review and pure-helper execution only; vendor bundles contain dormant network/code-generation fallbacks, constrained by CSP/configuration; no browser, encrypted-PDF or JPX runtime test.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
- S2-1 Fixed: actual cleanNotes output examples matched; 10000/20000/40000/1000000 spaces, with and without newlines, took 1.57/0.25/0.37/9.42 ms; linear implementation confirmed at [SEC:notes]+766-783.
- S2-2 / L3-2 Fixed: actual parser lists at most 101 pages; million-page and 10000 overlapping-span tests preserve count 1000000; two examples, six error messages and 200 randomized interval unions passed; selectedPages propagates count at [SEC:limit]+1128.
- S2-3 / L3-1 Fixed: actual handleFile [SEC:file-load]+1022-1108 tested with mocked DOM/engine for replacement during rendering and writing; clears converting, disables Cancel before close, cancels active render, loads replacement and enables Convert. Initial missing-factory mock corrected; both phases passed.
- S2-4 / L3-3 Accepted: immutable builder report remains untouched; actual anchors now constants 436, parse-range 571, notes 758, file-load 1013, limit 1110, web-only 1708.
- Scope: only fixed security blocks and accepted reference bookkeeping rechecked; no browser/vendor runtime claim. No source edits or script files created. Ledger Entry #6 and Fix Log #5–#8 record current statuses.
CLEAN
