# JWT Decoder — Step 2 SECURITY / BLIND_AUDIT
Static source review against the build spec; no runtime or browser tests run.
CSP: exact P0 at L25, including connect-src 'none'. No network/storage/logging calls or HTML/eval sinks found; claim output uses textContent and HMAC uses WebCrypto.
Parsing: JSON objects required, fatal UTF-8 decoding, finite numeric-date checks, own-property algorithm allowlist; no prototype merges found.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:copy]+L944-957; [SEC:verify-ui]+L869-872; [SEC:init]+L1042-1043 | Token/secret input edits leave the previous signature result visible. Secret edits never increment seq, so pending checks for an earlier secret can publish against the current input; concurrent checks share seq. | Immediately reset verification on either input edit, advance a verification generation for every edit/check, and publish only when generation and captured token/secret still match. | Open |
| S2-2 | Low | [SEC:verify-ui]+L870,880,883; [SEC:claims-status]+L555-556; [SEC:claims-table]+L597-601 | User-facing verification, expiry and claim-status strings bypass MSG despite the required single message object. | Move these strings/templates into MSG without changing specified wording. | Open |
| S2-3 | Low | [SEC:constants]+L287; [SEC:base64url]+L383 | Build report says 19 anchors, but source has 20; index places base64url at L370 rather than L383, and CSP is L25 rather than L32. | Record corrected count and source references in the Step 3 review; preserve the builder report per write rules. | Open |
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 (2027-01-02, Codex)
Scope: Step 3 diff, round 1 fixes and changed blocks only; static review, no runtime/browser tests.
| ID | Severity | Where | Recheck | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:copy]+L967-984; [SEC:verify-ui]+L858-895 | Secret edit guard works, but token edits retain decodeState.current during debounce. A new verification can use that prior token, and the completion guard still accepts its unchanged current object. | Invalidate decoded current on token edits or require a matching token/input revision before starting and publishing verification; verify pending-decode behavior. | Open |
| S2-2 | Low | [SEC:messages]+L301-352; [SEC:claims-status]+L577-578; [SEC:claims-table]+L619-623; [SEC:verify-ui]+L893-906 | Named strings now use MSG/fillMsg. | None. | Fixed |
| S2-3 | Low | Build report references | Reference corrections are recorded in round 1 fixes; builder report remains immutable. | None. | Accepted |
L3-1 secret-edit generation fix confirmed; L3-2 far-future status confirmed; L3-3 duplicate reference correction remains Accepted. Ledger Fix #7-12 records current statuses.
CLEAN requires closure of residual S2-1. No source edits or receipt validation performed.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 (2027-01-02, Codex)
Scope: diff-r1, latest S2-1 fix entry and scheduleDecode L967-973 only; static review, no runtime/browser tests.
| ID | Severity | Where | Recheck | Status |
|---|---|---|---|---|
| S2-1 | Med | [SEC:copy]+L967-973 | Token edits now immediately null decodeState.current, increment seq and reset the badge. Previously reviewed verification entry points stop on null current; pending results fail the generation/current guards. The prior-token pending-decode gap is closed. | Fixed |
No new finding in the changed block. Other prior Fixed/Accepted dispositions unchanged. Ledger Pass #8 / Entry #8 and Fix #14 record this round. Receipt-only condition does not apply; no receipt validation run.
CLEAN
