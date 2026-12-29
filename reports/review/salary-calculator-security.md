# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Static review of scoped engine/controller blocks, CSP meta, input/label hooks and sink searches; no browser or network tests run.
No executable HTML/eval, network/storage calls or attacker-controlled property writes found. Output uses textContent, clipboard text and a local Blob with a fixed filename.
Money/rate/count regexes are bounded and finite-checked; integer cents/ppm and BigInt rounding avoid floating-point drift. Parsers use parseInt/parseFloat rather than the requested Number().
CSP at source line 25 has connect-src 'none'; exact P0 equality is UNVERIFIED because the supplied digest does not include the canonical policy.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:compute-offer]+854-855 | Offer FICA uses grossAfterPre although pre-tax deductions are documented as income-tax-only; $75,000 gross/$10,000 pre-tax understates FICA by $765 and overstates net. | Calculate offer Social Security and Medicare on gross, preserving the SS cap. | Open |
| S2-2 | Med | [SEC:compute-offer]+851-852 | Offer federal tax always uses brackets, ignoring effective mode/rate despite the same-settings comparison promise; $75,000/$10,000 pre-tax at 15% uses $5,620 federal instead of $9,750. | Honor taxMode/effectiveRate in offers with the same validation and ppm calculation as computeModel. | Open |
| S2-3 | Low | [SEC:constants]+355-358; [SEC:compute-convert]+773-782; [SEC:parse-money]+541 | Schedule limits are literals, HTML maxlength values differ from MAX_FIELD_CHARS despite its comment, and numeric parsers do not use the required Number(). | Name schedule/field limits, make comments accurately describe HTML caps, and use Number() after strict syntax validation with finite checks. | Open |
| S2-4 | Low | [SEC:constants]+350 through [SEC:web-only]+1473; build report tag table lines 12-27 | Tag table lists risk tags but none of the 28 SEC anchors, so it cannot establish the required scoped read coverage. | Step 3 should record the table defect and provide an accurate SEC anchor/range map in its permitted report. | Open |
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
- Scope: Step 3 diff, round 1 fixes tail and only current [SEC:compute-offer] lines 829-872; unchanged blocks not reopened.
- S2-1 Fixed: lines 856-858 use gross for Social Security (cap retained) and Medicare. $75,000/$10,000 pre-tax yields FICA $5,737.50; $200,000 gross yields capped SS plus Medicare $14,339.
- S2-2 Fixed: lines 850-854 parse/validate the effective rate and choose effective ppm calculation or brackets. At $75,000/$10,000 pre-tax and 15%, federal is $9,750 and net is $49,512.50.
- Validation: eight isolated Node cases passed using the actual current computeOffer body and test adapters for unchanged helpers; bracket helper used the known $5,620 fixture. Cases covered bracket/effective selection, four invalid effective rates, SS cap with blank rate, and 100% rate. No browser/full-page/helper regression claim.
- S2-3/S2-4 retain prior Accepted status; not rechecked because they had no source fix. No new findings in the changed block; no source edits.
CLEAN
