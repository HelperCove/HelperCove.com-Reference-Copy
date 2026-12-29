# Step 2 SECURITY / BLIND_AUDIT — url-encoder-decoder
Date: 2026-12-26; Model: Codex; Fixes: none.
Static audit of named blocks plus targeted anchor, sink, control and event searches; no browser tests run.
CSP at src/url-encoder-decoder.html:25 matches the stated P0 profile; no network/storage or dynamic-code sinks found.
User data reaches textarea.value/textContent, clipboard, or a text/plain Blob with a fixed filename.
Action/mode allowlists, input cap, URIError handling and simple linear replacements checked; no prototype mutation found.
Labels, status/alert hooks and Escape/IME wiring checked statically. Numeric input/formula checks: N/A; counts derive from string lengths.
Scope limitation: build tag table omits most of the 21 [SEC:] anchors and gives individual lines rather than block ranges; Step 3 should repair it.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:export-text] src/url-encoder-decoder.html:448; [SEC:download]:605 | Summary exceeds MAX_DOWNLOAD_CHARS: truncation appends the marker beyond the cap, then download adds a newline. | Reserve space for the marker and final newline within the named cap. | Open |
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
- Scope: S2-1 only; Step 3 diff, fixes tail and changed [SEC:export-text] lines 440-450 inspected.
- S2-1: Fixed. Lines 447-449 reserve marker, separator and final download newline within MAX_DOWNLOAD_CHARS.
- Validation: 7 Node arithmetic boundary checks passed (lengths 0, 1, 1,999,998, 1,999,999, 2,000,000, 2,000,001, 2,700,000); truncated results including final newline equal 2,000,000 characters.
- Arithmetic harness only; no browser run or full-page re-audit. Fixes: none. No receipt-only fix listed.
CLEAN
