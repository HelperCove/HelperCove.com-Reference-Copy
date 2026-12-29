# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-27
Static review of the named security blocks and targeted sink searches; no browser/runtime checks or network requests.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-expression]+799; [SEC:evaluate]+936; [SEC:fn-inputs]+1878,1900 | MAX_EXPR_LEN is not enforced before parsing calculator or raw graph input; long pasted operator chains allocate unbounded tokens/ASTs, recursive nesting can overflow, and graph sampling repeatedly evaluates oversized trees on the UI thread. State truncation does not bound activeFunctions input. | Reject oversized raw and normalized expressions at the shared parser boundary before tokenization; enforce the named limit consistently in calculator/keypad and graph inputs. | Open |
| S2-2 | Med | [SEC:share]+1503–1509 | Untrusted share hashes have no total size cap before regex capture, URI decoding and JSON.parse; per-expression/array checks run after allocation and cannot bound large unused JSON fields. | Add a named total encoded-hash limit and reject oversized hashes before capture/decoding/parsing. | Open |
CSP line 28 has the P0 directives including connect-src 'none'; targeted searches found no executable-text, HTML-string, network or persistent-storage sinks. Clipboard and PNG/print outputs use local APIs.
Reviewed parser allowlisting, finite public results and memory overflow handling, bounded curve/root/table loops, and explicit share-field reconstruction (no prototype merge).
Scope note for Step 3: build tag table does not enumerate the 55 [SEC:] anchors; targeted anchor search and the builder handoff supplied block locations. Full canvas/UI review remains with Step 3; runtime behavior is UNVERIFIED.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
| ID | Where | Recheck | Status |
| --- | --- | --- | --- |
| S2-1 | [SEC:parse-expression]+801–804; [SEC:constants]+406 | MAX_EXPR_LEN 200 is checked before tokenize at the shared parser boundary; oversized calculator/graph expressions cannot reach token/AST creation. Normalization expansion remains bounded. | Fixed |
| S2-2 | [SEC:share]+1506–1511; [SEC:constants]+407 | SHARE_HASH_MAX 4000 rejects oversized input before regex capture, URI decoding and JSON.parse. | Fixed |
Verification: focused static source recheck against Step 3 diff and round 1 fixes; no runtime/browser tests. No receipt-only finding listed; receipt validator not applicable. No source edits.
CLEAN
