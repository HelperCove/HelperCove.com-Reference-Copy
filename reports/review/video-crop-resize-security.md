# Step 2 SECURITY / BLIND_AUDIT — video-crop-resize
Static review against the build spec; browser export and runtime network behavior not run.
CSP line 25 matches the declared P0 policy. Reviewed application text sinks use textContent; no application eval or storage sink found. Vendor contains fetch-capable code; local BlobSource is used, but vendor reachability is not fully verified.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | High | [SEC:file-load-ui]+1722–1730; [SEC:result-lifecycle]+1580 | handleFile captures ++jobId, then releaseSource increments it again; every successful load is discarded and failures are hidden as stale. | Release the previous source first, then capture one current job token and guard all asynchronous completion paths with it. | Open |
| S2-2 | Med | [SEC:export]+1286–1288; [SEC:export-ui]+1954–1960; [SEC:events-export]+2110 | Cancel during awaited mux finalization sets the signal but no later abort check prevents publishing a download. | Check abort after finalization and again before publishing the result; clear any canceled result. | Open |
| S2-3 | Med | [SEC:pure-helpers]+503–507,563–565 | cropRect and planCrop reject spec test keys 16x9, 9x16, 1x1 and 4x5; only colon keys are accepted, so spec cases 1–5 and 9 fail. | Normalize the spec ratio slugs to canonical keys consistently before validation and lookup, preserving UI keys and the required plan fields. | Open |
| S2-4 | Med | [SEC:constants]+395; [SEC:capabilities]+786–788 | WebM falls back to Vorbis, while the spec requires Opus or silent output with the audio-dropped note. | Limit WebM audio candidates to Opus and retain the specified silent fallback. | Open |
| S2-5 | Med | [SEC:file-load]+869–879; [SEC:export]+1249–1277; [SEC:export-ui]+1963–1964 | An undecodable source audio track is reported as no audio; actual audio encode failure aborts the entire export instead of producing silent video with the required note. | Track audio presence separately from decode/encode support and safely retry video-only output on audio failure, honoring cancellation and reporting AUDIO_DROPPED. | Open |
| S2-6 | Low | [SEC:mediabunny-vendor]+276 and all 22 subsequent SEC anchors; build report tag table | Tag table lists no SEC anchors or explicit block ranges, preventing the required complete scoped audit; vendor sinks remain only partially assessed. | Add every SEC anchor with accurate bounded read ranges in the authorized report-maintenance step, then complete the scoped vendor/security review. | Open |
Fixes: none. Static findings only; no exploit reproduction, browser run, build, network request or source modification.
Verdict: FAIL 6

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
Scoped recheck of the Step 3 diff and S2-1–S2-5 fixes; S2-6 remains Accepted. No source changes. Node checks ran through stdin; no test files created.
| ID | Severity | Where (current source lines) | Recheck / required action | Status |
| :--- | :--- | :--- | :--- | :--- |
| S2-1 | High | [SEC:file-load-ui]+1744–1750 | Diff confirms releaseSource precedes job capture and the post-load guard compares that same token; double increment removed. Static verification. | Fixed |
| S2-2 | Med | [SEC:export]+1306–1308; [SEC:export-ui]+1984–1995 | Post-finalization abort check present. Extracted runExport with mocked cancellation returned canceled with zero URL publications. Real browser finalization timing not exercised. | Fixed |
| S2-3 | Med | [SEC:pure-helpers]+456–474,522,581 | Node: spec cases 1–5 return {0,0,1920,1080}, {493,0,454,810}, {315,0,810,810}, {1,1,1918,1078}, {0,0,648,810}; case 9 yields 454x810, scale 1, slug 9x16. Inherited key rejected. | Fixed |
| S2-4 | Med | [SEC:constants]+395 | Node confirms WebM audio candidates exactly ["opus"]. | Fixed |
| S2-5 | Med | [SEC:export]+1180–1199,1270; [SEC:export-ui]+1957–1982 | Partial fix: source audio presence preserved and audio-phase failure retries video-only. Retry requires audioStarted, set only by phase audio; an audio setup/start failure before that notification still aborts the export. Extracted runExport mock: phase-audio failure -> calls [true,false], silent download; audio initialization failure without phase notification -> calls [true], failure, zero download. Distinguish audio setup failures and safely retry video-only while preserving cancellation. | Open |
| S2-6 | Low | build report tag table / [SEC:mediabunny-vendor] | Retained Step 3 acceptance as report bookkeeping; no source fix claimed or new vendor review performed in this scoped recheck. | Accepted |
Limits: mocks verify controller branching, not actual codec failure behavior; real WebCodecs export was not run. Findings outside the fixed security blocks were not reopened.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-01
Scope: diff-r1 and S2-5 retry guard only. Executed extracted runExport and the actual EngineError factory in Node through stdin; no test files or source edits.
| ID | Severity | Where | Recheck / required action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-5 | Med | [SEC:export-ui]+1979–1982; [SEC:file-load]+930–935 | Setup and audio-phase failures now retry silently. Validation exclusion is ineffective: EngineError returns a plain Error with name/code, so audioErr instanceof EngineError is false. Node using the actual factory confirms an ENCODE_UNSUPPORTED validation failure attempts [true,false], contrary to the claimed no-validation-retry guard. Use the existing error name/code contract or a genuine error class, then recheck with the real factory. | Open |
Node results: setup -> [true,false], one silent download with audio-dropped note; audio phase -> [true,false], one silent download; aborted signal / AbortError / no-audio source -> [true], zero downloads; failed silent retry -> [true,false], zero downloads; actual EngineError validation -> [true,false], zero downloads (incorrect retry).
The residual defect causes a redundant validation attempt in the tested case; no validation bypass or download was observed. Real browser codec export not exercised. Other findings retain their previous statuses.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2027-01-01
Scope: diff-r2 and S2-5 validation-error retry guard. Tests used the actual EngineError factory and extracted runExport in Node via stdin; no test files created or source edited.
| ID | Severity | Where | Recheck | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-5 | Med | [SEC:export-ui]+1979–1982; [SEC:file-load]+930–935 | Error-name guard matches the actual factory result. Validation is attempted once; setup and audio-phase failures still retry silently; cancellation suppresses retry or publication. | Fixed |
Node 8/8: setup and audio phase -> [true,false], one silent download with audio-dropped note; actual EngineError ENCODE_UNSUPPORTED -> [true], zero downloads; aborted signal / AbortError / no-audio source -> [true], zero downloads; failed silent retry / cancellation during retry -> [true,false], zero downloads.
Other findings retain previous statuses. Real browser codec export and build/receipt synchronization were not run in this scoped round.
CLEAN
