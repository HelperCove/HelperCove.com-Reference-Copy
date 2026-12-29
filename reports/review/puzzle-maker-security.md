# puzzle-maker — Step 2 SECURITY / BLIND_AUDIT

Static audit only; no browser smoke or full suite run. Source unchanged.

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:compute-ws]+614; [SEC:parse-grid]+755; [SEC:events-cw]+1535 | parseInt accepts malformed numeric prefixes and truncates decimals (10junk -> 10; 5.9 -> 5), contrary to required strict numeric parsing. Grid bounds still constrain allocations; no unbounded allocation demonstrated. | Use Number() with finite, integer and existing range checks at all three reads; reject malformed and fractional sizes. | Open |
| S2-2 | Low | [SEC:constants]+340; [SEC:events-keys]+1587; reports/review/puzzle-maker-build.md:10-20 | Tag table lists LIMIT/SECURITY comments rather than all 24 actual SEC anchors; required scope completeness check fails. | Lead should record and reconcile the scope mapping without rewriting the builder report; include all anchors and ranges in the permitted review output. | Open |

Checks: CSP meta L25 matches the supplied P0 profile; static searches found no executable HTML-string sinks, eval/new Function, network or storage APIs. Inspected DOM helpers use text nodes; download uses a Blob URL and revokes it, with a generated fixed filename independent of user text.
Bounds: word text 20,000 characters, 30 words, 40 letters; grid 10–25 / 5–21; clues 160; titles 60. Inspected regexes are linear. No prototype-pollution path identified in inspected code/searches. Labels/aria and arrow/Escape wiring present by static inspection.
Limitations: incomplete tag mapping limits block coverage; no runtime accessibility verification. Unit factors, financial rounding and Intl.NumberFormat are not applicable to this puzzle tool.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27

- S2-1: Fixed. Source L614-615, L755-756 and L1535-1536 use Number() with integer/range guards; Number.isInteger also excludes NaN and infinities.
- Verification: 42 targeted Node checks of the actual guard expressions passed across malformed, fractional, empty, zero, negative, nonfinite, overflow, valid bounds and out-of-range values. All three conversion statements checked against source. No browser/full suite run.
- S2-2: prior Accepted status retained; unchanged documentation scope issue was not re-audited. No receipt-only finding in the round 1 fixes log.
- Scope: only the fixed security blocks; no source changes and no new findings.
CLEAN
