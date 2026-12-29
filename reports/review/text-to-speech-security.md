# Step 2 SECURITY / BLIND_AUDIT — text-to-speech
Static review, Codex, 2026-12-28; no network requests or live speech run.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:voices]+605-609; [SEC:speak]+701-705,730 | All getVoices() results are offered without localService checks; remote voices can receive script text through the speech service despite connect-src none. Missing selection or swallowed voice-assignment errors also allow browser-default fallback. The nothing-leaves-device claim is not enforced. | Filter voices to localService === true; require a valid local voice at every speak call, abort on assignment failure or mismatch, and show an actionable no-local-voice message instead of default fallback. | Open |
P2 CSP matches the supplied directive profile at line 25; no direct network/storage or executable HTML sinks found.
Reviewed numeric clamps, 10,000-character input cap, bounded chunking/snippets, text-only DOM, clipboard, and local Blob export/revocation; no additional security findings.
Scope note: build tag table enumerates 7 of 21 anchors; anchor search identified the remaining logic/controller blocks for inspection.
Audio export is intentionally unavailable; local plain-text export is implemented. Browser playback/offline behavior remains unverified.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 (Codex, 2026-12-28)
Rechecked S2-1 (reopened as Q5-1) only; source unchanged in this step.
| ID | Severity | Where | Result | Required fix | Status |
|---|---|---|---|---|---|
| S2-1 / Q5-1 | Med | [SEC:voices]+606; [SEC:speak]+703-707 | Local-only filtering and assignment guards hold, but empty selection is coerced to index 0 and reaches speak with the first local voice. | Require a nonempty valid selected option/index before lookup; abort missing selection with MSG.NO_LOCAL and no speak call. | Reopened |
Verification: focused source review and six Node branch-reproduction checks (local/remote, assignment throw/mismatch, out-of-range, empty selection); no browser/native speech run.
No Step 6 correction appears in the fixes tail; this is not a receipt-only issue. No source edits or new test files.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 (Codex, 2026-12-28)
| ID | Severity | Where | Verification | Status |
|---|---|---|---|---|
| S2-1 / Q5-1 | Med | [SEC:speak]+703-708 | Selection must be a nonempty digit string before lookup; absent/non-local voices and assignment throw/mismatch stop before speak. | Fixed |
Executed extracted current speakChunk in Node with mocked controls/speech: 13 checks passed. Empty/whitespace/negative/fractional/alphabetic/out-of-range/Infinity/exponent selections, missing/remote voices and assignment throw/mismatch yielded MSG.NO_LOCAL and zero speak calls; valid local index spoke exactly once.
Scope: changed speech block only; no native/browser speech or network run, no source/receipt edits or test files. Receipt validator not applicable to this source fix.
CLEAN
