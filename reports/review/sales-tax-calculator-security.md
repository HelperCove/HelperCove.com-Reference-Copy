# Step 2 SECURITY / BLIND_AUDIT — sales-tax-calculator
Model: Codex; Date: 2026-12-26; source reviewed in full; fixes: none.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:parse-amount]+278-279 | Amount length is checked after comma removal; 100,000 commas followed by 1 is accepted despite MAX_INPUT_CHARS=32, and preprocessing is unbounded. | Check raw.length against MAX_INPUT_CHARS before replace/trim; preserve the existing tooLong message. | Open |
| S2-2 | Low | [SEC:constants]+218; all anchors through [SEC:web-only]+613 | Build report tag table lists no SEC anchors; its inventory claims 14 but source has 13, so the table cannot establish review scope. | Add all 13 SEC anchors and accurate line references to the build report tag table; correct the count. | Open |
CSP line 25 exactly matches the supplied P0 profile; no automatic network, storage, dynamic code execution, HTML-string sinks, or user-controlled property writes found.
User output uses textContent; clipboard fallback uses textarea.value; Blob download uses fixed COPY_FILE_NAME (231, 485-518).
Number parsing, finite/range guards and bounded decimal regex reviewed (276-315); rate4 is finite by bounded digit-only construction.
BigInt unit factors/half-up rounding, reverse math, safe Number conversions and Intl formatting verified (219-234, 327-381).
Node: 24 logic assertions plus exact CSP assertion passed, including add/reverse examples, caps, half-cent rounding, invalid inputs and length-bypass reproduction.
Labels, aria error wiring, native buttons/radios and Escape handlers reviewed (142-177, 445-447, 529-560); browser/clipboard/download behavior not exercised.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1
Model: Codex; Date: 2026-12-26; fixes: none; scope: fixed [SEC:parse-amount] only (268-291).
S2-1 / L3-1: Fixed — raw.length guard at 278 precedes comma removal at 279 and returns the existing MSG.tooLong.
Verification: 15 scoped Node parser cases passed (32/33-character boundary, original 100,000-comma bypass, whitespace padding, valid grouped amounts, cap and invalid inputs); throwing replace stub confirms early rejection.
S2-2 / L3-2: prior Accepted status retained; no fixed block to recheck. No browser or unrelated-block checks run.
CLEAN
