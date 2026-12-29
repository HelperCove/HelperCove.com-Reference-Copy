# Step 2 SECURITY / BLIND_AUDIT — due-date-calculator
Model: Codex | Date: 2026-12-26 | Static source audit; no browser execution.
All 17 [SEC:] anchors match the build report scope.
P0 CSP at line 28 matches the supplied profile; no automatic network, storage, dynamic code execution or HTML injection sinks found.
Date/cycle conversion uses Number() after bounded digit regexes; these conversions necessarily produce finite integers. Calendar validation and UTC day arithmetic bound reachable calculations; Intl.NumberFormat is not needed for integer day counts.
Labels, alert/live regions, native controls and Escape wiring reviewed; fixed text export name and plain-text Blob verified.

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Low | [SEC:copy]+871-884 | If select() or execCommand("copy") throws, catch returns false before ta.remove(); the pregnancy summary remains in an appended off-screen textarea, contrary to the documented always-removed guarantee. | Keep the textarea reference outside try and remove it in finally on both success and failure. | Open |

Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
- Scope: Step 3 diff and round 1 S2-1 fix only; reviewed current [SEC:copy]+871-887.
- S2-1: Fixed. The textarea reference now survives into finally; removal runs after successful copy, false return, missing execCommand, or exceptions from selection/copy.
- Verification: 7/7 isolated Node stub cases passed using a transcription of the reviewed function: success, false, missing command, select throws, copy throws, append throws, create throws. Boolean outcomes and zero retained nodes checked; no browser run.
- No new findings in the changed block. Earlier audit entries remain historical; S2-1 is closed by this recheck.
CLEAN
