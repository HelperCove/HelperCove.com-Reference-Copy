# protect-pdf — Step 3 FIXER / DEPENDENT_REVIEW (Claude Sonnet, 2026-12-28)
Only `src/protect-pdf.html` edited. Checked by reading the changed code; nothing was run.
- S2-1 (Med): added `state.loadSeq`; `handleFile` takes `loadId = ++state.loadSeq`, `resetAll` bumps it; a stale read result or error is dropped before state changes. Fixed.
- S2-2 / L3-1 (Med): `worker.onerror` now rejects all pending jobs with FAILED, clears `enginePromise` and `engineRef`, terminates the worker and revokes its URL, so a retry starts a fresh engine. Fixed.
- L3-2 (Low): build report tag table lines are 1 off. Builder report is not edited. Accepted.
- L3-3 (Low): build report anchor table omits `[SEC:worker-init]` (571) and `[SEC:worker-job]` (588). Both were read in this step. Accepted.
No shared-file change needed.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet, 2026-12-28)
Only `src/protect-pdf.html` edited. Checked by reading the changed code; nothing was run.
- Q5-1 (Med): `<body class="tool hue-text">` changed to `hue-pdf`. Fixed.
- Q5-2 / S2-2 / L3-1 (Med): worker cleanup moved into one `failWorker` used by `onerror` and a new `onmessageerror`, so an unreadable message rejects pending jobs and resets the engine. Fixed.
- Q5-3 (Med): `createEngine` rejects with "Web Workers are unavailable" when `Worker` is missing or fails to construct; `mapError` and `inspectionState` show the new `MSG.errEngineUnsupported` instead of the damaged-file text. Fixed.
No shared-file change needed.

## Step 6 FIXER / DEPENDENT_REVIEW round 2 (Claude Sonnet, 2026-12-28)
Only `src/protect-pdf.html` edited. Checked by reading the changed code; nothing was run.
- Q5-2 / S2-2 / L3-1 (Med): Worker has no `onmessageerror` property in Chromium 161, so the handler never fired. Replaced with `worker.addEventListener("messageerror", ...)` calling the same `failWorker`. Fixed.
No shared-file change needed.


## Step 6 TESTER / RE_VERIFY round 3 (Codex (QA fallback; Antigravity quota), 2026-12-28)
- Q5-2 / S2-2 / L3-1: Reopened; browser verification blocked before page load. No source changes.
Freebuff fix needed: Playwright Chromium launch fails with spawn EPERM; restore launch capability and rerun active-job messageerror cleanup and fresh-worker downloadable retry.


## Step 6 TESTER / RE_VERIFY recheck round 4 (2026-12-28)

Codex (QA fallback; Antigravity quota): Q5-2 / S2-2 / L3-1 Fixed by real Chromium 161 messageerror/recovery and fresh-worker encrypted download checks. No source fix needed; prior spawn EPERM environment blocker resolved. See protect-pdf-qa.md round 4 and AUDIT.md Fix Log #23.
CLEAN
