# Compress Image — Step 2 SECURITY / BLIND_AUDIT
Static source audit, Codex, 2026-12-26; no browser run or network requests.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:drop-read]+1435-1464; [SEC:events]+1722-1725 | Depth 8 and per-folder 400/600 limits do not cap the whole traversal; every file is collected before addFiles applies batch limits, so a branching folder tree can exhaust memory or stall the tab. | Share a total entry/file/byte budget across all dropped roots; stop enumeration and collection when exhausted and report truncation. | Open |
| S2-2 | Med | [SEC:run-queue]+1282-1290; [SEC:row-cleanup]+1133; [SEC:run-queue]+1156-1158 | Retained output blobs are never reserved against HCImg.memory; 300 small compressed inputs can expand into gigabytes of retained PNG outputs despite the 256 MB input cap. ZIP limits run only after outputs already exist. | Reserve retained output bytes before storing each blob; reject over-budget results and release reservations on replacement, removal and Clear. Include previews in the retained-byte budget. | Open |
CSP L34 matches the supplied P0 profile; no network/storage calls, HTML injection sinks, eval or prototype-writing paths found in the page and includes.
MIME gate L615-619 rejects conflicting real MIME; addFiles L1387-1391 checks supported types, 50 MiB/file, 300 files and 256 MiB/batch before decoding.
HCImg.load validates signatures and bounded headers before decode (image-io.js L630-676); preview/output dimensions are bounded and surfaces closed/freed (page L1172-1219).
EXIF uses from-image decoding; canvas re-encoding strips source metadata. Downloads sanitize names; ZIP names are deduplicated and output bytes capped by shared helpers.
Generation tokens discard stale queue/ZIP results; each queue is sequential, but retained output memory lacks the budget enforcement above.
Tag-table coverage is incomplete: 42 page [SEC:] anchors versus no literal anchor entries in the build table; the full page and both named shared includes were inspected instead of trusting its scope.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scoped static recheck of fixed security blocks only; no browser run or source edits.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 / L3-1 | Med | [SEC:drop-read]+1451-1485; [SEC:events]+1740-1742 | Shared collected array carries out.seen across roots; processing stops after 2000 entries. Existing depth/per-folder bounds remain. The branching collection problem is bounded. | None for the original resource-exhaustion finding. | Fixed |
| S2-2 / L3-2 | Med | [SEC:run-queue]+1232-1233,+1293-1299; [SEC:convert-row]+1207-1208 | Output sum is capped at 256 MiB, but previews are omitted and retained bytes never enter HCImg.memory. Near-cap outputs plus subsequent decoded source/canvas allocations can exceed the intended shared allowance. | Use existing HCImg.memory.reserve/release for outputs and previews, with balanced cleanup on replacement/removal/Clear and rejection before retention. | Reopened |
The separate output cap is a partial mitigation; a shared-helper edit is not required to call the already exposed memory API. Previous QA Fixed status for S2-2 is superseded by this recheck.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
Scope: S2-2 / L3-2 fixed reservation/retention/cleanup blocks only; no source edits or browser run. S2-1 remains Fixed from round 1; Q5-1 / R6 was not rechecked.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-2 / L3-2 | Med | [SEC:convert-row]+1222-1228; [SEC:remove-row]+1558-1572; [SEC:run-queue]+1321-1322 | Outputs/previews now reserve shared bytes, but removing an active row during preview encoding cleans it before the late preview reservation. With another row remaining, its generation remains valid until the debounce runs; late retention creates an orphan reservation/URL and onDone ignores the removed row. | Check live row membership and generation after awaited preview work before reserving/storing; discard removed results and balance any post-reservation failure cleanup. | Reopened |
Focused Node check executed exact extracted page functions with controlled async preview and mocked APIs: remove active row while preview awaits, resolve before next run; result removed=true, heldBytes=1024, orphanPreviewUrl=blob:test, gen=1. No test files written. Ordinary output-cap rejection and counter-reset paths were inspected statically; this was not a browser memory-profile test.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-26
Scope: fixed S2-2 / L3-2 late-preview guard and related reservation/cleanup paths only. No source edits or browser run; S2-1 remains Fixed from round 1, and QA findings were not rechecked.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-2 / L3-2 | Med | [SEC:convert-row]+1222-1228; [SEC:row-cleanup]+1144-1178 | Generation and live-row membership checked after preview await, before reservation/retention/URL creation; removed/stale results return null with handle closed in finally. Reservation counters reset during cleanup. | None for this finding. | Fixed |
Focused in-memory Node checks ran exact extracted page functions with controlled async preview and mocked APIs: removal before debounce with another row remaining; stale generation; live retention then repeated cleanup; reservation failure. All 4 passed: zero held bytes and live URLs after completion/cleanup, one handle close. No test files written; browser decoding and peak process memory were not measured.
CLEAN
