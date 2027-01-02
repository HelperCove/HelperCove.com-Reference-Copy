# SQL Formatter — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2027-01-02 | Fixes: none
Static review: all 46 anchors match the index; exact P0 CSP at line 25 (build report incorrectly says 32); text-only DOM sinks, no network/storage/evaluation APIs; clipboard and fixed-name Blob download are click-wired.
Defaults, input cap/message, debounce, option allowlists, labels and keyboard wiring checked. Runtime/browser checks not run.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:format-sql]+738; [SEC:format-subquery]+885 | Input length is bounded but nested subquery indentation grows with depth across all output lines, allowing quadratic output allocation and a stalled page before the diff cap applies. | Bound generated output/work before allocating indentation; preserve prior output and report a named limit message. | Open |
| S2-2 | Med | [SEC:format-merge]+617; [SEC:keywords]+322 | FOR UPDATE is required in PHRASES/CLAUSE_HEADS, but FOR is absent from KEYWORDS; mergePhrases requires every word to have kw, making this clause unreachable and formatting UPDATE as a separate clause. | Recognize the required FOR UPDATE phrase without broadening casing of unrelated identifiers. | Open |
| S2-3 | Med | [SEC:lint-statements]+1035 | Missing-WHERE scan stops only at semicolon, not the next statement; a later statement WHERE can suppress the required UPDATE/DELETE warning, and only semicolon boundaries enable another check. | Track top-level statement boundaries and stop WHERE searches at the next statement as required by the spec. | Open |
| S2-4 | Med | [SEC:line-diff]+1134 | Above the cell cap, all middle lines are reported removed/added, including unchanged lines; this silently substitutes an approximate diff for the specified LCS and gives incorrect counts. | Preserve exact LCS semantics with bounded-memory computation, or obtain an explicit spec change for a clearly disclosed fallback. | Open |
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02
Scope: Step 3 diff, round 1 fixes and changed security blocks only; static recheck, no runtime/browser tests. Fixes: none.
| ID | Severity | Where | Recheck result | Required action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:limits]+320; [SEC:format-subquery]+874 | MAX_NESTING guard precedes stack growth; nesting and resulting indentation are bounded. | None for original resource-growth finding; new limit is an implementation policy. | Fixed |
| S2-2 | Med | [SEC:keywords]+326 | FOR now has kw, enabling the existing FOR UPDATE merge and clause head. | None for original unreachable-phrase finding. | Fixed |
| S2-3 | Med | [SEC:lint-statements]+1039-1062 | atStart only discovers later verbs during a no-WHERE UPDATE/DELETE scan. After WHERE it exits before discovering subsequent statements; after SELECT it never enters that scan. Thus DELETE FROM a WHERE id=1 DELETE FROM b misses the second DELETE warning, as does SELECT 1 DELETE FROM b. Static control-flow finding, not runtime-tested. | Discover top-level statement starts independently of whether an earlier statement has WHERE or is UPDATE/DELETE. | Open |
| S2-4 | Med | [SEC:line-diff]+1145; [SEC:render-diff]+1299 | Approximation is disclosed safely with textContent, but unchanged middle lines are still counted as removed/added. The fix notes explicitly say the spec decision remains pending; disclosure alone does not close the original requirement. | Implement exact LCS with suitable bounds or document an approved spec amendment before accepting the fallback. | Open |
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-02
Scope: diff r1, round 2 fix notes and changed [SEC:lint-statements] only. Fixes: none. No receipt-only issue; receipt validator not applicable.
| ID | Severity | Where | Recheck result | Status |
| :--- | :--- | :--- | :--- | :--- |
| S2-3 | Med | [SEC:lint-statements]+1028-1075 | Fixed: one-pass statement discovery continues after WHERE and non-mutating statements. Node 12/12 isolated current-block token-fixture checks passed, including both prior counterexamples, adjacent DELETEs, DELETE followed by SELECT, valid WHERE, semicolon-separated mutations, FOR UPDATE, duplicate-key update, CREATE/trigger/grant contexts and ignored inner WHERE. Not an end-to-end tokenizer/process test. | Fixed |
| S2-4 | Med | [SEC:line-diff] prior +1145 | Still Open: round 2 notes explicitly report no source change and no approved spec amendment; approximation disclosure alone does not satisfy exact LCS. Unchanged source not reread. Owner decision or exact implementation remains required. | Open |
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2027-01-02
Scope: S2-4 owner acceptance and spec amendment only; no source change. Previously reviewed Step 3 diff and diff/render blocks retained without rereading unchanged code. No runtime tests run.
| ID | Severity | Where | Recheck result | Status |
| :--- | :--- | :--- | :--- | :--- |
| S2-4 | Med | [SEC:line-diff]+1156; [SEC:render-diff]+1309 | Build spec line 32 now explicitly permits the disclosed fallback above 4,000,000 line pairs, with the existing MSG.diffApprox wording. Round 3 fix notes and ledger Fix #15 / Entry #9 document owner acceptance dated 2027-01-02. Original exact-LCS discrepancy is closed by the approved amendment; no source edit required. | Accepted |
S2-1 and S2-2 remain Fixed from round 1; S2-3 remains Fixed from round 2. No open findings. Receipt validator not applicable (no RECEIPT-n issue).
CLEAN
