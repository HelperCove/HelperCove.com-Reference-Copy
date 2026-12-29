# protect-pdf — Step 3 REVIEWER / BLIND_AUDIT (Claude Sonnet, 2026-12-28)
Written before opening protect-pdf-security.md. Read: build report, engine-client 1145-1250, worker adapter 571-643, events-protect 1604-1706, file-load 1425-1518, export 1403-1423, CSP line 25.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:engine-client] 1230 | `worker.onerror` only calls `reject` of the start promise; once the worker is ready that call is a no-op. A worker crash during a job leaves the job promise pending, so the page stays busy and the engine promise is never reset. | On worker error, reject every pending job with FAILED, reset `enginePromise`/`engineRef`, revoke the worker URL | Open |
| L3-2 | Low | build report tag table | Line numbers are 1 off from the file (e.g. constants anchor at 650, not 649; owner-password at 954, not 953). | Report only; builder report is not edited | Open |
| L3-3 | Low | build report anchor table | Table lists 25 anchors; file has 27. `[SEC:worker-init]` (571) and `[SEC:worker-job]` (588) inside the worker source are missing. | Report only; read scope was widened to cover them | Open |

Checks that held: CSP equals P2 (line 25; connect-src 'none', worker-src blob:, wasm-unsafe-eval); file name, type and size checked before bytes are read; busy guard on protect and inspection; stale inspection replies dropped by inspectSeq; blob URL revoked after 5 s; verification before download blocks on mismatch; passwords cleared on success; no innerHTML found in the blocks read.
Not run (no browser here): Design B contrast, 320/768/1280 layout, theme and file:// checks. Left to Step 5 QA.
