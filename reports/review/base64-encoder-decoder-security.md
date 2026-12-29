# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Scope: P0 CSP, codec/controller blocks, API/DOM sinks, parsing, limits, labels and keyboard wiring.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:decode]+638-652 | Decode never enforces MAX_FILE_BYTES; 2,097,153 decoded bytes succeed despite the documented 2 MB byte cap. | Check predicted decoded byte length before allocation and enforce MAX_FILE_BYTES with the named error message. | Open |
| S2-2 | Med | [SEC:render]+762-765; [SEC:labels]+325-327 | countCodePoints runs before size rejection and allocates a match array for every surrogate pair; the textarea has no maxlength, so oversized pasted input bypasses bounded preprocessing. | Reject input exceeding the mode-specific named limit before counting or allocating matches; show the existing size message. | Open |
Verification: isolated Node execution of the actual pure engine; QUFB repeated 699051 times returns ok=true, byteLength=2097153 (cap=2097152).
Controls: over-limit encode/decode character inputs, invalid UTF-8 and odd hex all rejected as expected.
Static: CSP matches P0; no network/storage APIs, HTML sinks, eval/new Function or prototype-key writes; dynamic output uses value/textContent.
File size checked before FileReader; clipboard copies output only; Blob is text/plain with constant download name and URL revocation.
Labels/status regions and native button keyboard activation present; Escape excludes fields. No numeric inputs/unit formulas; counts use finite checks and Intl.NumberFormat.
Scope note: build report lists risk tags and zone ranges but does not enumerate all 25 SEC anchors; anchor search supplied the cross-check. Lead should correct the table through its permitted workflow.
Browser/network checks not run; fixes: none.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — Round 1 — Codex — 2026-12-26
| ID | Where | Recheck result | Current status |
| --- | --- | --- | --- |
| S2-1 | [SEC:decode]+641-661 | Cap-1 and cap accepted; cap+1 rejected with named size error for Base64, Base64URL and data URI. Character cap bounds allocation before byte rejection. | Fixed |
| S2-2 | [SEC:labels]+325-335 | Match array removed; constant auxiliary space. Empty, ASCII, emoji, lone surrogates and 4,000,002 UTF-16 units counted correctly. | Fixed |
Verification: 17 focused Node checks, zero failures; actual changed functions, Node Buffer adapters for unchanged decoders. Over-limit text rejected before decoder invocation.
Scope: Step 3 diff and round 1 security fixes only; no source changes, full-page execution, browser/network checks or receipt-only finding.
CLEAN
