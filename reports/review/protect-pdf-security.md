# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-28
Static source audit; no runtime tests or network requests performed.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1477-1517 | handleFile allows overlapping arrayBuffer reads; an older completion overwrites state.bytes after state.file changes or reset clears it. Processing can use file A bytes with file B name and metadata. | Capture a selection generation before reading; discard stale success/error completions before any state mutation or inspection. | Open |
| S2-2 | Med | [SEC:engine-client]+1194,1229-1230 | worker.onerror rejects only the initialization promise. After ready, active pending jobs never settle on worker failure, leaving processing busy and reset disabled. | Reject and clear all pending jobs on worker error/messageerror; terminate/revoke the failed worker and invalidate the cached engine so retry works. | Open |
CSP line 25 matches stated P2; connect-src none; worker/WASM are embedded, with instantiateWasm overriding vendor network loader.
No executable HTML sinks, eval, persistent storage, or reachable application network calls found; vendor fallback fetch/XHR remains in glue at 567.
User-derived names, metadata and warnings use textContent; download uses a sanitized name and revocable blob URL.
File cap 150 MB precedes reads; numeric sizes and algorithm choices checked; password length capped; no evident application ReDoS or user-key prototype merge.
Owner password uses rejection-sampled getRandomValues; qpdf glue uses browser crypto; unlock requires authorization and supplied password where needed.
Scope note for Step 3: build anchor table omits worker-init (571) and worker-job (588), and controller references are shifted; both worker blocks reviewed.
Runtime behavior, malformed-PDF resource exhaustion, and embedded native engine internals remain unverified.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-28
Scoped static recheck of Step 3 changed security blocks; no runtime tests or network requests.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1495,1520-1524; [SEC:events-file]+1546 | Selection generation guards both read completion paths; reset invalidates outstanding reads. | Fixed |
| S2-2 / L3-1 / Q5-2 | Med | [SEC:engine-client]+1231-1243 | onerror drains pending jobs and clears the engine; no messageerror handler exists, leaving that failure path unresolved. Route both events through cleanup and recheck retry. | Reopened |
No Step 6/round 1 additions appear in the fixes log. Q5-1/Q5-3 are not cleared by this scoped recheck.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-28
Scope: Step 6 fixed security blocks; latest fixes section is labeled round 1. Step 3 diff predates these changes.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-2 / L3-1 / Q5-2 | Med | [SEC:engine-client]+1244-1258 | Both error/messageerror reject all pending jobs, clear engine references, terminate worker and revoke URL; fresh engine creation succeeds. | Fixed |
| Q5-3 | Med | [SEC:engine-client]+1182-1189; [SEC:inspection-state]+1052-1057; [SEC:map-error]+1109 | Missing/throwing Worker returns unsupported-engine error; static inspection routing selects mapError and explicit unsupported message. | Fixed |
Validation: actual createEngine source block tested inline in Node VM with mocked Worker/DOM/URL; both events tested with two pending jobs; missing and throwing Worker paths passed. No files created by tests.
S2-1 remains Fixed from round 1; unchanged block not reread. No source changes or network requests. Browser/WASM and reset UI not rerun; Q5-1 hue and full QA remain for TESTER.
CLEAN
