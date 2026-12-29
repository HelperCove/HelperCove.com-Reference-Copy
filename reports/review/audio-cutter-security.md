# Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-28; Model: Codex; source: src/audio-cutter.html.
Static audit only; browser execution and runtime zero-network checks not run.
CSP at line 25 matches the stated P2 policy; connect-src is none, worker/media permit blob.
Searches found no network/storage APIs (including IndexedDB), prohibited HTML execution sinks, or user-key object merges; filename DOM writes use textContent/attributes and the MIME regex is linear.
Numeric inputs are finite-checked/clamped; bitrates are allowlisted; downloads use generated names and revoked Blob URLs.
Scope note: build tag table omits all 19 [SEC:] anchors; anchor search supplied targeted security block boundaries. Vendor inspected through sink searches, not a full manual review.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1155-1172; [SEC:math]+686-694 | Full PCM decode precedes duration checks; retained buffers have no byte/channel/aggregate-source cap. Project admission counts trimmed lengths, so ten hour-long sources can remain resident after earlier clips are trimmed, bypassing the intended 2 h memory bound and risking tab exhaustion. | Apply a conservative decoded-PCM budget including retained source buffers and channels; preflight supported metadata before decode and reject unsupported/unbounded expansion safely. | Open |
| S2-2 | Med | [SEC:playback]+1690-1709; [SEC:playback]+1813-1823 | Preview never marks rendering busy or disables Preview while awaiting renderOffline. Repeated clicks launch concurrent full-project OfflineAudioContexts; each result starts playback without cancelling the previous completed source, amplifying memory/CPU and leaving untracked audio. | Add a shared render-busy guard before the first await, disable preview/export until finally, and invalidate/discard stale results on Stop or project changes. | Open |
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 (2026-12-28, Codex)
Targeted static recheck only; no browser/runtime tests. Earlier report content is preserved.
| ID | Severity | Where | Recheck result | Required fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1157-1172 | Retained buffers now include all channels and untrimmed samples, but decodeArrayBuffer completes before any duration/sample-budget rejection. A 100 MB compressed-file cap does not bound decoded PCM; an overlong or multichannel file can exhaust memory before rejection. | Preflight trustworthy supported metadata with conservative expansion limits or use a bounded decoder; enforce a transient-plus-retained PCM budget before full allocation. | Open |
| S2-2 | Med | [SEC:playback]+1696-1715,1762-1774,1824-1835; [SEC:render-queue]+1364-1381; [SEC:events]+1845-1858 | preview.rendering blocks repeated Preview calls and token changes discard results, but exportWav checks only state.exporting and can render concurrently; trim/gap edits neither change preview.token nor cancel a pending render, so obsolete audio can start after an edit. | Share a busy guard across preview/WAV/MP3 render entry points and invalidate pending preview results on every project edit; release state in finally. | Open |
Fix #11 and #12 supersede earlier Fixed statuses for these findings; source unchanged. Next: fixer round 2, then security recheck.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 (2026-12-28, Codex)
Targeted static review of the round 2 fix; no browser/runtime tests. S2-1 source is unchanged and was not reread. Receipt validation is inapplicable to these source findings.
| ID | Severity | Where | Recheck result | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1157-1172 | Round 2 contains no decode-memory fix; fixer records the pre-allocation residual and owner decision as pending. No explicit dated owner acceptance is recorded. | Bound decode expansion before full PCM allocation, or obtain and record explicit owner acceptance with reason/date; do not infer acceptance from API limitations. | Open |
| S2-2 | Med | [SEC:playback]+1696-1715,1762-1769,1792-1799,1824-1837; [SEC:render-queue]+1391-1433 | Preview, WAV and MP3 entry guards now exclude overlapping renders; updateTotals bumps the pending preview token. Remaining gap: setFade/setGain mutate audio settings and call syncEditor without updateTotals or token invalidation. A render already underway can finish and start obsolete audio after either edit. | Invalidate the pending preview on fade/gain edits, preferably through a shared audio-edit invalidation path; verify both edits during a deferred render. | Open |
Current statuses: Fix #15 S2-1 Open; Fix #16 S2-2 Open. Historical rows/entries unchanged; source unchanged in this recheck.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 3 (2026-12-28, Codex)
Targeted static review only: round 2 diff, new fixes tail and source lines 1391-1436. No browser/runtime tests; unchanged source blocks not reread. Not a receipt-only recheck.
| ID | Severity | Where | Recheck result | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1157-1172 | No source change or explicit dated owner acceptance; pre-allocation decode-memory residual remains unresolved in the fixes tail and latest ledger row. | Bound decode expansion before full PCM allocation, or record explicit owner acceptance with reason and date. | Open |
| S2-2 | Med | [SEC:render-queue]+1391-1436; invalidation at 1411 and 1433 | setFade and setGain now increment preview.token when preview.rendering and not exporting, before playback/UI updates. This invalidates pending results through the previously reviewed token check. Prior shared preview/export guards and other edit invalidation paths are unchanged in the supplied diff. | None for the rechecked finding; closure is based on static control-flow review, not a fresh browser run. | Fixed |
Current statuses: Fix #19 S2-1 Open; Fix #20 S2-2 Fixed. Historical rows/entries preserved; source unchanged in this recheck.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 4 (2026-12-28, Codex)
Targeted acceptance-record and static guard verification only; no browser/runtime or fresh zero-network tests. Source unchanged per the handoff; S2-2 remains Fixed from round 3 and was not reread. Receipt validation is inapplicable.
| ID | Severity | Where | Recheck result | Disposition | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:constants]+372-390; [SEC:file-load]+1088-1101,1149-1175 | Verified OWNER DECISION dated 2026-12-28 in the round 3 fixes tail and Fix #21, with reason and follow-up. Named size, clip, duration, retained-source sample limits and sequential decode guards remain present. | Owner accepts the transient PCM memory spike during decode of a local compressed file; post-decode limits do not prevent that allocation. Follow-up: browser decode-size preflight API or trusted container header length check. No source change. | Accepted |
Current statuses: Fix #22 S2-1 Accepted; S2-2 remains Fixed (Fix #20). No open security findings; proceed to QA recheck round 1, then PR/final review. Historical entries and table lines preserved.
CLEAN
