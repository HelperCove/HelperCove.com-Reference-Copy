# trim-video — Step 2 SECURITY / BLIND_AUDIT
Scope: static review of all 45 listed [SEC:] anchors; CSP/sink scan. No browser, network, or media execution performed; vendor internals not audited.
CSP: line 25 matches stated P2; connect-src 'none', worker-src blob:, media-src blob:. No network/storage/HTML execution sinks found by scan.
User filenames/errors use textContent; time regexes have no nested unbounded repetition; finite duration, trim, gap, fps and export length checks present. No prototype-pollution write path found.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-add]+1717-1737; [SEC:waveform]+1466-1493 | No aggregate file/byte or active-load limit; repeated drops retain unlimited inputs and start overlapping whole-track waveform decodes, allowing local memory/CPU exhaustion despite per-file caps. | Bound aggregate retained bytes/file count, serialize admissions, and bound/cancel waveform jobs on removal. | Open |
| S2-2 | Med | [SEC:export]+1185-1188; [SEC:export-run]+1833-1844 | Abort is checked before awaited finalization only; Cancel during finalize still returns a blob and automatically downloads it despite the cancellation promise. | Recheck abort after finalize and before publishing/clicking the result; discard canceled output and report MSG.CANCELED. | Open |
Validation: static control-flow review; real-file export, cancellation timing, malformed-media and resource stress tests remain unverified.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 (Codex, 2026-12-28)
Focused static recheck of Step 3 diff/fixes; no Step 6 fix entry or follow-up fix lines present. No runtime tests performed.
| Finding | Where | Recheck result | Status |
| --- | --- | --- | --- |
| S2-2 / L3-1 | [SEC:export]+1188-1195; [SEC:export-run]+1845-1859 | Abort checked after finalization and before URL creation/download; cancellation handled as MSG.CANCELED. | Fixed |
| S2-1 / L3-2 / Q5-1 (Med) | [SEC:file-add]+1725-1756; [SEC:clip-ops]+1698-1707 | Admission caps and serialization present; split still inserts clip 21 without MAX_CLIPS guard. | Reopened |
| L3-3 / Q5-2 (Low) | [SEC:waveform]+1475-1500 | Queued removal guard present; active removal reaches unconditional ready/error cache writes. | Reopened |
Two unresolved roots. Q5-3/Q5-4 outside security scope. Step 6 fixes and another recheck required.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 (Codex, 2026-12-28)
Focused static recheck of diff-r1 and appended Step 6 fixes; only changed security blocks inspected. No runtime tests performed.
| Finding | Where | Recheck result | Status |
| --- | --- | --- | --- |
| Q5-1 / L3-2 / S2-1 | [SEC:clip-ops]+1707-1717 | MAX_CLIPS guard returns before ID allocation, trim mutation and insertion; remaining cap bypass closed. | Fixed |
| Q5-2 / L3-3 | [SEC:waveform]+1475-1508 | Membership checked before both ready/error writes; removed clip cache entry deleted and job returns. | Fixed |
Prior cancellation closure unchanged; not re-read. No unresolved findings in this focused security scope. Q5-3 visual recheck and Q5-4 distribution/manifest sync remain outside scope; no final sign-off.
CLEAN
