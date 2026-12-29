# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Scope: full source read; brief facts/rules and build tag table only. No source edits or network requests.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:compute]+373-374 | Cancellation in pow - 1 corrupts accepted tiny-APR estimates: price 1000000000, APR .000000001, term 60 leaves about $82.72 unpaid although payoff reports 60 months. | Use a numerically stable log1p/expm1 payment formula and verify finite results and final balance. | Open |
| S2-2 | Low | [SEC:constants]+250-264; [SEC:messages]+284; [SEC:parse-field]+309 | Input length caps (HTML lines 147-168) and display zero threshold (line 464) are literals rather than named constants; MSG.tooBig hardcodes MONEY_MAX's value. | Name length/display limits and derive the maximum-money message from MONEY_MAX. | Open |
Checks: CSP line 26 matches supplied P0 policy; no active network/storage, dynamic-code or HTML-injection sinks; clipboard write is explicit and has a textarea fallback.
Checks: fixed field keys prevent user-controlled prototype keys; linear decimal regex and HTML maxlength bounds; Number()/finite, nonnegative/range/integer checks; loops capped at 120.
Checks: APR /100/12 and tax /100 factors correct; Intl currency rounds display only; $30000/6.9%/60 => $592.62, 0% => $500; malformed, infinite, negative and over-cap prices rejected in Node.
Checks: labels/descriptions and native keyboard controls wired by inspection; fixed copy title and download filename. Browser interaction not run.
Scope note: build tag table omits all 15 SEC anchors as table rows; independently enumerated anchors and read full source rather than trusting scoped coverage.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed [SEC:compute] lines 370-403 and [SEC:messages] line 284, with their constant dependencies; no other security blocks re-audited.
S2-1 / L3-1: Fixed. Node assertions confirm finite payment/schedule values, principal conservation and zero final balance for $30000/6.9%/60 ($592.62), 0% ($500), $1e9/.000000001%/60 ($16666666.667090278; interest $0.025416666666874962), and 35% at 12/120 months.
S2-2 / L3-2 (message): Fixed. MSG.tooBig derives its cap from MONEY_MAX through MONEY_FMT; exact expected $1,000,000,000 message asserted in Node. Remaining literals retain prior Accepted disposition; not re-audited.
No new findings in rechecked blocks; source unchanged. Browser/full-page checks not rerun.
CLEAN
