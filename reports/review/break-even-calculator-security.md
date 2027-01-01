# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-01

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:constants]+284; [SEC:compute-all]+550 | Invented MAX_RESULT=1e15 rejects spec-valid inputs: F=999999999999, p=100000000000, v=99999999999, T=0 returns result-too-large instead of U=999999999999 and revenue=99999999999900000000000. Spec defines 12-digit inputs and no result cap. | Remove the unsupported cap; retain finite checks and format supported results consistently with the spec. | Open |
| S2-2 | Low | [SEC:parse]+329 and the other 19 anchors; build report tag table lines 16-23 | Tag table lists risk comments only and omits all 20 [SEC:] anchors and their review ranges. | Have the report owner add every anchor and its bounded source range to the tag table. | Open |

Verification: Node ran the existing pure-engine self-tests (10/10); independently reproduced S2-1; prototype currency falls back to $, and markup input is rejected.
Static review: P0 CSP with connect-src 'none'; no network/storage, eval/new Function, or HTML-string sinks found. User results use textContent; clipboard uses plain text; fixed download name; Number() and finite checks; bounded numeric regex; own-property currency lookup; labels, aria-invalid and keyboard handlers reviewed. No source fixes made. Browser/runtime gate not run.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
- S2-1 / L3-1: Fixed confirmed. Cap, error message and exported cap removed; finite checks retained; digitsOf renders large finite results without exponent notation (source 282-299, 483-508, 540-576, 645-651).
- Scoped Node source-block harness (unchanged validation/formula dependencies supplied): S2-1 gives 999,999,999,999.00 units and $99,999,999,999,900,000,000,000.00 revenue. F=999999999999, p=0.000001, v=0, T=0 gives 999,999,999,999,000,000 whole units and $999,999,999,999.00 revenue. All assertions passed.
- Additional assertions passed: half-up 1.005/2.675, grouped 1e21, non-finite display rejection and compute rejection. No new sinks in the changed blocks; no full-page/browser rerun.
- S2-2 / L3-4: Accepted reconfirmed from round 1 fixes; omitted report anchors remain a report-owner follow-up, with no source fix to recheck. No receipt-only finding listed. No source edits or reopened findings.
CLEAN
