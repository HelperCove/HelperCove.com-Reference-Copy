# Step 2 SECURITY / BLIND_AUDIT — typing-test
Model: Codex | Date: 2026-12-26 | Profile: P0
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| — | — | — | No security findings in reviewed paths. | none | — |
Scope: all 30 [SEC:] anchors matched the build tag table; engine and controller blocks reviewed.
CSP: exact P0 literal at src/typing-test.html:25; no network or storage calls found in static scan.
DOM: textContent/value output; numeric progress style only; no HTML execution sinks or prototype-key writes (579-580, 615-657, 739-772).
Inputs: Number() plus duration allowlist rejects non-finite choices (444-449); typed text normalized and capped at 2,000; regex is linear (461-464, 858-870).
Math: 5 characters/word, seconds-to-minutes conversion, finite guards, bounded caller counts and one-decimal formatting checked (372-410, 680-689, 904-933); Intl.NumberFormat and number inputs are absent.
Exports: user-triggered clipboard only; plain-text Blob, fixed summary labels and filename, object URL revoked (523-537, 768-808).
A11y/keys: textarea label, duration aria-pressed, live status, summary focus, Enter/Escape and native button listeners inspected (148-168, 937, 974-986, 1063-1078, 1188-1202).
Verification: static review only; no browser runtime checks or full gate rerun. Fixes: none.
Verdict: CLEAN
