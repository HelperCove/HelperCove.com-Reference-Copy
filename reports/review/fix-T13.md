# T13 — Regex worker timeout and empty sample

## Problem and reproduction (before editing)
Read HC-024/025, AUD-06, I03 and the existing ledger's S2-1 acceptance. Ran `node scripts/repro-T13.cjs` against the original engine:
```text
empty ^$: 0
ERR_SCRIPT_EXECUTION_TIMEOUT: Script execution timed out after 1000ms
```
The timed call used `^(a+)+$` against 32 a characters plus `!`. The original controller called that engine synchronously. Both issues reproduced.

## Change and after output
The controller sends values to a local blob Web Worker containing only the static engine source. Compilation, exec and replacement all run there. A parent-side 1000 ms timer terminates it; edits, Clear, completion, errors and pagehide release the worker, timer and object URL. No synchronous fallback runs user patterns. Worker-unavailable browsers get a clear stopped message. Stale results cannot restore export buttons. Timeout does not automatically retry.
Canonical P2 CSP permits `worker-src blob:` and retains `connect-src 'none'`; no self worker is needed because the only worker is a blob. The build script derives `csp_profile` in the manifest. Ledger history preserved with an appended remediation entry.
Empty sample strings are now valid. Global zero-length matches advance lastIndex and are displayed as ∅ plus index/zero-length labels. Empty pattern remains the initial prompt.
```text
^$ on empty sample: 1 match, index 0, zero-length, ∅
abc on 'abc abc': 2 matches; replacement X: 'X X'
Pathological expression: Regex test timed out after 1 second and was stopped.
Next expression a+: 1 match; UI responds during the pathological run.
Unavailable Worker: This browser cannot start a local regex worker ... testing is stopped.
```
The isolated engine repro still hits its VM timeout after the fix by design; the page now runs that work only inside a terminable worker.

## Tests and files changed
Two T13 Playwright tests passed in the seven-test focused suite. Offline file:// normal match/replacement, ^$/^/$ on empty strings, (?=.) on nonempty text, zero-length markers, catastrophic timeout, responsiveness, recovery, Clear cancellation, no HTTP requests, and unavailable-worker fallback were checked.
Files: `src/regex-tester.html`, appended `audit/regex-tester/AUDIT.md`, `scripts/repro-T13.cjs`, shared `scripts/verify_T12_T14.spec.js`, this report; build-generated `manifests/tools.json` profile and status artifacts.

## Shared gate
The shared gate ran once after T12, T13 and T14, in the requested order. All five commands exited 0. Full output: `reports/review/fix-T12-T14-gate.txt`. Build-generated manifest/status changes are shared across these tasks. No receipts or audit status were manually changed; no new audit sign-off is claimed. The checked-out branch was already `fix/T12-T14-tools` and was retained. No commit, push or branch switch; Download Copy changes only through the build script.

Build-generated manifest updates (hash/size metadata for direct changes and shared-renderer consumers): `image-to-text`, `compress-pdf`, `merge-pdf`, `pdf-editor`, `bmi-calculator`, `regex-tester`, `split-pdf`. `src/status.html` was regenerated with no tracked diff.

Final shared results:
- `python -I scripts/test_build_deploy_gate.py`: 4 tests passed, exit 0 (existing ResourceWarning messages only).
- `python -I scripts/generate_status_report.py`: 138 tools, exit 0.
- `python -I scripts/build_and_stamp.py`: exit 0; regex-tester derived as P2. Changed signed tools automatically became BUILT-NOT-SIGNED; no new PASSING claims.
- `python -I scripts/build_and_stamp.py --verify`: exit 0.
- `DIST_REPO='../HelperCove.com-Download-Copy' npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js`: 337 passed (2.1 minutes), exit 0. On Windows the equivalent environment variable was supplied through subprocess env.
- Focused suite: `npx playwright test scripts/verify_T12_T14.spec.js --workers=1`: 7 passed (8.1 seconds).
- Built/minified regex file was additionally opened offline: ^$ on empty input yielded 1 match, pathological input produced the 1-second stopped message, page errors `[]`.
- Original regex ledger byte prefix preserved; no receipt JSON changed. `git -c core.whitespace=cr-at-eol diff --check` clean (the generated manifest uses existing CRLF line endings).
