# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:zone-format]+665–676 | Offset sampling around the UTC-shaped wall time misses DST offsets: New York 2026-03-08 03:30 resolves to 08:30 UTC (04:30 local), skipping valid runs; London gap 01:30 resolves to 02:30 local despite the claimed first-valid-instant policy. | Resolve against offsets surrounding the actual zone transition; verify round trips and implement an explicit gap policy. | Open |
| S2-2 | Med | [SEC:compute-runs]+711–713 | Repeat detection compares only the immediately preceding run. With */15 * * * * on London 2026-10-25, all second 01:00–01:45 occurrences lack the required repeated-hour note. | Track prior local timestamps across the repeated interval and label each second occurrence. | Open |
| S2-3 | Med | [SEC:constants]+344; [SEC:parse-start]+850–861 | The invented 2000–2099 start-year restriction rejects otherwise valid dates; Node confirms 2100-01-01 is rejected, although the spec sets no year limit. | Remove the unsupported restriction or obtain an explicit spec amendment; keep date validity and finite checks. | Open |
| S2-4 | Low | [SEC:messages]+304; [SEC:theme]+1266; [SEC:web-only]+1315 | The build tag table omits the SEC anchor inventory and does not scope messages, markup, theme or saved-copy blocks, preventing complete range-authorized review of messages, labels and download wiring. | Complete the tag table with every SEC anchor and relevant markup ranges; review those blocks in Step 3. | Open |
Static checks: P0 CSP matches the specified literal; sink search found no innerHTML/eval/document.write, network or storage APIs. Reviewed outputs use textContent/value; clipboard text is plain text; macro lookup uses own-property checks and zones are whitelisted.
Parser checks: bounded field expansion, fixed regular expressions, Number() conversions and range checks; no user-key object assignment found. Debounced scan is capped at 400 days / 50 results.
Validation: in-memory Node checks confirmed S2-1 through S2-3; no test files created. Labels/aria, saved-copy wiring and unlisted blocks remain unverified under the required tag-table read scope.
Spec conflict: test row 1 contradicts its London jump fact; retain the UTC-minute rule pending lead clarification, rather than inventing a skipped 02:30 run.
Fixes: none. Existing unrelated workspace changes left untouched.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30
- Scope: Fixed S2-1, S2-2 and S2-3 blocks from the Step 3 diff and round 1 fixes only; no receipt-only fix was listed.
- S2-1 Fixed: current zonedToUtc (662–683) passed five NY/London conversion assertions: NY valid 03:30 → 07:30 UTC; NY gap → 07:00 UTC; London gap → 01:00 UTC; London and NY repeated starts choose the earlier occurrence.
- S2-2 Fixed: current findRuns (695–731) labels all four second 01:00–01:45 runs for London and NY quarter-hour fall-back fixtures; the original daily London repeat still labels the third run.
- S2-3 Fixed: current parseStart (862–876) accepts 1999-12-31, 2100-01-01 and 2400-02-29; rejects seven invalid date/time/count fixtures. Search confirms former year constants and prose are absent.
- Method: Node executed the three current functions in memory with an independent Intl adapter and fixture/stub dependencies; unchanged parser, DST-note rendering, browser UI, CSP and network behavior were not rerun. No test files created.
- S2-4, L3-1 and L3-2 retain prior Accepted dispositions. No new finding in the fixed blocks. Fixes: none.
CLEAN
