# Grammar Checker — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-27 | Scope: static security review and targeted Node timing.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:skip-ranges]+500 | Unanchored email prefix retries a greedy scan at every position when no @ exists: 10k/25k/50k letters took 172/1032/4285 ms in Node. checkNow (1128-1134) scans again for preview; input handler (1531-1539) repeats synchronously, freezing the UI within the allowed cap. | Scan bounded address tokens once and validate each token without repeated suffix scanning; regression-check 50,000 letters and malformed addresses for near-linear runtime. | Open |
CSP at line 27 uses P0 directives including connect-src 'none'; no network/storage or forbidden HTML/evaluation sink matched the static scan.
Reviewed local dictionary decoding, fixed rule tables, plain-language messages, textContent before/after rows, custom-word limits and null-prototype user-word maps; no additional confirmed security finding.
Scope note: build tag table lists risk tags rather than every SEC anchor; anchor grep and named handoff blocks supplied navigation. No browser or full gate run.
Fixes: none.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
Scope: S2-1, [SEC:skip-ranges]+498-533 only; Step 3 diff and fixes reviewed. Source unchanged.
| ID | Severity | Where | Result | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:skip-ranges]+498-533 | Bounded outward scans remove the quadratic email regex. Node on a faithful transcription: 11 address cases + 2,000 deterministic mixed strings matched prior spans; 50k letters / repeated a@ / malformed address max of five runs: 0.03 / 6.11 / 2.27 ms. | Fixed |
No new finding in the rechecked block. No browser or full gate rerun; other security blocks were outside this recheck.
CLEAN
