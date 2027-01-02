# Step 2 SECURITY / BLIND_AUDIT — Codex

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Low | [SEC:messages]+633 | hiddenNote says hidden styles do not map every letter; compute hides only styles mapping fewer than half of Unicode letters. Styles missing some letters can remain visible. | Describe the fewer-than-half threshold in hiddenNote. | Open |

Static review: P0 CSP exact; no network/storage APIs, HTML parsing sinks, eval or dynamic code construction found. User output uses textContent; clipboard fallback uses textarea.value. Fixed download name and native labelled controls present.
Reviewed all 45 unique SEC anchors within the reported zone ranges. The build report lists zone ranges and risk tags but omits a per-anchor tag table; Step 3 should reconcile that documentation.
Limit: compute caps styled output at 2,000 code points and reports original count; input counting is linear in raw input size. Regexes have no nested repetition; no user-keyed object writes. Numeric formulas/rounding are not applicable to this text tool.
Verification: static source/spec comparison only; browser and executable tests not run in this step. No source fixes.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02
- S2-1 — Fixed: [SEC:messages] L632 now says hidden styles map fewer than half of your letters, matching the partial threshold.
- L3-1 — Fixed: [SEC:table-subscript] L389-398 has 62 slots; slot 49 (x) is U+2093 and slot 50 (y) is null.
- Verification: static read-back of the changed blocks against the Step 3 diff and round 1 fix notes. No new sinks or network/storage APIs in these edits. Runtime tests and unrelated blocks not rerun. No source edits.
CLEAN
