# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-31
Static review: all 22 anchors match the tag table; reviewed tagged logic/controller ranges and targeted CSP/input/sink matches. No browser or full gate run.
CSP matches P0; no network/storage API or executable DOM sink found. User text is escaped in HTML exports/clipboard and rendered through textContent/createTextNode; fixed export callers use txt/html. No prototype-key writes or unbounded user regex construction found.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:normalize]+419-435; [SEC:edition-and-links]+984-995 | Numeric parsing uses parseInt without Number/finite checks; a 500-digit numeric edition becomes Infinityth. Date fields are also silently capped at 12 rather than the specified 500 characters. | Use Number with finite checks, retain invalid edition text safely, and apply the specified field cap consistently. | Open |
| S2-2 | Med | [SEC:titles]+927-933 | sentenceCase only uppercases sentence starts; The Design Of Everyday Things remains title case with auto-case enabled, violating APA/Harvard sentence case. | Lowercase ordinary noninitial words while preserving names/acronyms; verify APA/Harvard auto-case and keep-case behavior. | Open |
| S2-3 | Low | [SEC:names]+713-734 | Chicago name formatters leave single-letter first/middle names without periods, contrary to the explicit initials rule. | Apply the existing single-letter token normalization to Chicago given names in bibliography and notes. | Open |
| S2-4 | Med | [SEC:app-controller]+1952,1964; [SEC:validate]+1474-1487 | Every contributor can be removed or changed to Editor/Translator; no author-row invariant or warning remains, despite the required author row for every type. | Preserve at least one Author row when removing/changing roles and validate the invariant. | Open |
| S2-5 | Low | [SEC:validate]+1477-1486; [SEC:constants]+335-363 | Validation warning strings live outside MSG, violating the one-message-object/named-message rule. | Move all warning strings into MSG and reference its named entries. | Open |
| S2-6 | Med | [SEC:constants]+325; [SEC:normalize]+387; [SEC:events-boot]+2493-2496 | A 50-contributor cap is invented; the spec defines field/edit/saved limits but no contributor-row limit, so additional authors are refused or silently dropped. | Remove the unsupported cap or obtain an explicit source-of-truth spec amendment before enforcing one. | Open |
Verdict: FAIL 6

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31
Scope: claimed fixed S2-1/S2-3/S2-4/S2-5; Step 3 diff first, round 1 fix records, bounded changed source blocks. No source edits, browser/full gate or receipt run; receipt-only condition did not apply.
| ID | Severity | Where | Recheck result | Required next action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:edition-and-links]+993-1005; [SEC:normalize] unchanged date code | Five Node assertions against the actual ordinal function pass, including 500-digit text preservation. Date parseInt/no explicit finite checks and 12-character caps remain unchanged per diff and fix record; original finding only partially resolved. | Resolve the original date parsing/cap requirements or explicitly disposition those remaining subparts against the controlling rules. | Open |
| S2-3 | Low | [SEC:names]+722-744 | Both Chicago name functions now pass first/middle names through mlaToken. Static verification confirms the intended initials correction. | None. | Fixed |
| S2-4 | Med | [SEC:app-controller]+1961,1973-1982,1995-1997 | Actual removal-listener test with DOM fixtures blocks direct last-Author deletion, but changing that row to Editor then removing it succeeds. Role selection remains unrestricted. | Preserve at least one Author row on role changes as well as removal; verify both paths. | Open |
| S2-5 | Low | [SEC:constants]+364-371; [SEC:validate]+1483-1496 | All eight warnings are named MSG entries and validator references; wording preserved. Static verification complete. | None. | Fixed |
S2-2/S2-6 remain Accepted from Step 3; outside this fixed-block recheck. Tests ran via stdin with no temporary files. Verdict for round 1: two unresolved findings.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-31
Scope: S2-1/S2-4 only; r1 diff first, round 2 fix records, bounded changed source and targeted S2-1 input attributes. Source unchanged; receipt-only condition did not apply.
| ID | Severity | Where | Recheck result | Required next action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:normalize]+382-446; date input markup +198-200,207-209 | Number/finite checks and 500-character normalization verified: 20 numeric cases and 18 length assertions passed. However, all six date inputs still enforce maxlength=12, leaving the original field-cap mismatch unresolved in the user form. | Set the six date/accessed-date input maxlength attributes to the specified 500-character field cap; recheck. | Open |
| S2-4 | Med | [SEC:app-controller]+1996-2009 | Actual role-change listener passed 8 DOM-fixture assertions: last Author cannot change to Editor/Translator, changes with a second Author succeed, repeated attempts/role round trips remain guarded. Removal guard unchanged in diff and previously verified. | None. | Fixed |
Tests executed actual bounded source through Node stdin; no test files created. Browser/full gate/network/storage/receipt checks not run. Other findings retain their prior Fixed/Accepted statuses and were not re-audited.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-31
Scope: S2-1 remaining date-input attributes only; read r2 diff first, round 3 fix notes and source lines 198-200/207-209. No source edits.
| ID | Severity | Where | Recheck result | Required next action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | date input markup +198-200,207-209 | All six actual date/accessed-date inputs now use maxlength=500. HTMLParser verified 18 attributes: maxlength=500, type=text and inputmode=numeric for each input. The remaining field-cap mismatch is closed. | None. | Fixed |
Prior numeric/normalization verification remains applicable: r2 diff changes only the six maxlength attributes. Other findings retain prior Fixed/Accepted statuses. No browser warning/crash, full gate, network/storage, size/sync or receipt rerun; receipt-only condition did not apply. Checks ran through stdin without test files.
CLEAN
