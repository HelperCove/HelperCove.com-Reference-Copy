# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:events-controls]+914,920,926 | Numeric inputs use parseFloat rather than the required Number conversion; parseFloat accepts numeric prefixes of malformed strings. Finite checks and clamps are present. | Use Number(input.value) and retain finite checks and bounds for all three inputs. | Open |
| S2-2 | Med | [SEC:controller]+843-851,896 | captureStream and recorder.start can throw after exporting=true and buttons are disabled, leaving export locked; the constructor catch also fails to stop the created stream tracks. | Guard capture/construction/start together and restore busy state, stop any created tracks, and show MSG.unsupported on failure. | Open |

Checks: all 15 anchors match the build report; exact P0 CSP; no network/storage or HTML execution sinks; user text reaches canvas/textContent; bounded render units and linear regexes; no prototype mutation or user object merges.
Validation: Node pure-helper assertions passed for easing/progress/fade/fit/split/code-point limits/fixed filenames; static labels, native keyboard controls, MIME order and reset reviewed. Browser runtime and export failure injection not run.
Fixes: none. Source unchanged.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30
- S2-1: Fixed. [SEC:events-controls]+926-943 uses Number() with finite checks and bounds; 21 Node VM checks passed for malformed/non-finite strings, limits and valid values.
- S2-2: Fixed. [SEC:controller]+834-912 passed Node VM injection of captureStream, constructor and start exceptions: controls restored, MSG.unsupported shown, created tracks stopped; normal setup scheduled recording.
- Scope: only the fixed security blocks; no source changes, browser recording, receipt validation or full-page audit rerun. No remaining findings in this recheck.
CLEAN
