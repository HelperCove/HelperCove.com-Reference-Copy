# PDF Redactor — Step 2 SECURITY / BLIND_AUDIT
Static audit against the build spec; no browser tests or network requests performed.
All 14 SEC anchors match the tag table. CSP has the stated P0 directives, including connect-src 'none'.
Controller uses textContent and memory-only state; no network/storage/eval/HTML injection sinks found in controller code. PDF engine evaluation is disabled.
Export creates a fresh PDF with updateMetadata:false and JPEG-only pages; password retries copy the input bytes. Runtime output verification remains UNVERIFIED.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:file-load]+1050-1077; [SEC:events-editor]+1454-1463 | Page navigation changes currentPage before the new render completes while pageBitmap remains usable. A pointer drag during getPage can mark the new page using the old page preview, leaving intended sensitive content unmarked. | Block canvas gestures until the current page render completes; invalidate the old bitmap before awaiting getPage and guard render completion by token. | Open |
| S2-2 | Med | [SEC:events-password]+945-965 | Cancel clears the card but never increments openToken; an already-running unlock can finish and reopen the cancelled PDF. | Invalidate the pending load on Cancel and destroy stale loading tasks/documents. | Open |
| S2-3 | Med | [SEC:export]+1646-1656; [SEC:events-editor]+1424-1432 | Zero-box download remains enabled by explicit design, contrary to the spec requiring disabled export with the no-box message. | Keep the button disabled when total boxes is zero and show MSG.noBoxes persistently; update after load and every box change. | Open |
| S2-4 | Med | [SEC:file-load]+1124-1133; [SEC:export]+1679 | Box paint only floors/ceils coordinates; at integer edges it adds no outward pixel. The spec explicitly requires a one-pixel outward margin to avoid edge leaks. | Expand each edge outward by one pixel after floor/ceil, clipped to the canvas; verify export edge pixels. | Open |
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 (Codex, 2026-12-31)
| ID | Result | Evidence |
|---|---|---|
| S2-1 | Open (High) | [SEC:file-load]+1054-1081: null protects getPage only; bitmap reassigned at 1072 before render settles. Pointer guards at 1276/1315/1351 permit edits on an unfinished page. Copied-function deferred-render mock reproduced this; gate gestures until current-token render succeeds. |
| S2-2 | Fixed | [SEC:events-password]+959-965 increments openToken; [SEC:file-load]+856/868 discards stale errors and destroys stale successful documents. Static review. |
| S2-4 | Fixed | [SEC:file-load]+1125-1136 expands edges one pixel and clips to canvas; integer-edge/full-canvas arithmetic assertions passed. |
S2-3 remains Accepted from Step 3; unchanged blocks, browser behavior and receipt were not re-audited. No source edits or new files.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 (Codex, 2026-12-31)
| ID | Result | Evidence |
|---|---|---|
| S2-1 | Fixed | [SEC:file-load]+1050-1093: nextBitmap stays local until render succeeds and token remains current; pageBitmap stays null while loading/rendering and no failed or superseded task publishes. |
Copied-function Node mocks passed delayed getPage/render, successful publication, failure, cancellation, late superseded render and late superseded getPage cases. No browser playtest; unchanged findings retain their prior statuses. Receipt/dist synchronization was outside this focused source recheck. No source edits or new files.
CLEAN
