# Calendar Maker — Step 2 SECURITY / BLIND_AUDIT
Model: Codex · Date: 2027-01-01 · Fixes: none
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:constants]+375; reports/review/calendar-maker-build.md:10–20 | Required scoped-read tag table is incomplete: the risk table names only 7 locations, while source anchor search finds 23 unique [SEC:] anchors; no complete block ranges are supplied. Required date math, preview builders, renderer, event mutations and markup checks cannot all be completed within the mandated read scope. | Supply a complete anchor-to-line-range table in the authorized build-report handoff, then repeat the scoped security review. | Open |
Static checks: CSP line 25 matches the stated P0 policy, including connect-src 'none'; searched forbidden markup, eval, network and storage call spellings were absent.
Reviewed constants/defaults, holiday tables, parsing/normalization, state/form helpers and print/theme/controller wiring; numeric settings use Number and finite checks; visible user-text helper uses textContent.
Limitations: no runtime tests, network observation, complete sink review, full spec verification or accessibility verification; missing scope prevents a CLEAN verdict. Holiday source claims were compared only with the supplied spec; no network requests made.
Verdict: FAIL 1
