# Step 2 SECURITY / BLIND_AUDIT — movie-maker
Date: 2026-12-26 | Model: Codex | Scope: P0 static audit within supplied tag-table references.

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:constants]+270 through [SEC:init]+1808; reports/review/movie-maker-build.md tag table | Tag table omits all 33 [SEC:] anchors and supplies point references rather than block ranges. Required DOM, numeric event, formatting and keyboard blocks cannot be fully audited under the mandated read scope. | Add all [SEC:] anchors with complete block ranges to the authorized read-scope table, then complete the security audit. | Open |

Inspected: CSP declaration, cited numeric parsing, preset units, frame/byte formulas, filename cleaning, plan construction, clipboard/download and image intake blocks.
Observed: Number() plus finite checks for decimal text; bounded durations/count/bytes/pixels; fixed plain-text filename; clipboard text and local FileReader/data-URL image decoding.
Static sink search found no listed HTML/evaluation/network/storage APIs; this is not a runtime zero-network verification.
Unverified: remaining DOM data paths, Intl.NumberFormat, numeric event wiring, labels/ARIA and keyboard behavior because the read-scope table is incomplete.
Fixes: none. No source changes or runtime/network checks performed.
Verdict: FAIL 1
