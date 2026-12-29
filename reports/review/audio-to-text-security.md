# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-25
Verdict: FAIL 2. Independent audit; fixes: none; source unchanged.
Scope: refreshed signs-1 anchors plus the complete page; 43 unique [SEC:] anchors / 44 occurrences (theme repeats). Refresh lists risk tags rather than every anchor, so coverage was checked directly.
| ID | Severity | Location | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:web-only]+L1235-L1240; fallback L165 | On file://, href removal includes all four no-AI links, including #fallback-link; the required saved-copy fallback is unusable. Confirmed by executing the controller with a file: location. | Preserve usable no-AI fallback links in file mode (use the hosted twin when needed); remove hrefs only from site navigation. | Open |
| S2-2 | Med | [SEC:model-cancel]+L880-L882; [SEC:model-load]+L858-L875 | Cancel download only aborts fetch. During engine startup the worker stays alive and a later ready message enables AI despite cancellation; reproduced with a deferred worker-ready message. Cancellation during the last digest is also unchecked before startup. | Invalidate the load attempt, terminate/resolve worker initialization on Cancel, and check abort/generation after hashing and initialization before enabling AI. | Open |
Evidence: all 12 local model/runtime/licence files match registry sizes and full SHA-256 hashes. Offline fetch stubs exercised the real loader: 12 missing-file cases and 12 same-size tamper cases all refused without returning usable files (L317-L337).
Requests: the loader directly requests only the 12 listed paths; every file is verified before ensureWorker (L844-L859). The worker fetch shim serves only own keys from verified bytes; all 12 cached paths worked, unknown/prototype/traversal paths were rejected (L356-L386).
CSP/metas: exact P1 literal at L31, connect-src 'self' only; hc-models and hc-fallback match registry id/twin at L32-L33. Worker creation uses a blob URL and module type only (L814-L817).
Fallback: missing/tampered bytes produce LOAD_FAIL/HASH_FAIL; run refuses an unloaded model (L849-L856, L976). Hosted fallback remains present; saved-copy failure is S2-1.
Limits: 100 MiB checked before reading (L421-L432); 1800 seconds accepted, greater/nonfinite/nonpositive duration refused before resampling/inference (L443-L447, L895-L900). Native decode precedes duration rejection; inference slices are capped at 120 seconds, at most 15 parts (L995-L1005).
Cancel transcription: executing the real controller terminated the worker, resolved init/slice waiters and restored controls (L746-L762, L1043-L1051). Model Cancel is S2-2.
Downloads/sinks: safe basename, reserved/control-character removal, 60-character stem and fixed txt/srt callers (L638-L646, L1118, L1130); blob URL revoked (L1086). No innerHTML, outerHTML, eval, new Function or document.write in page script.
ReDoS/prototypes/theme: reviewed regexes show no catastrophic nesting; 400,000-character adversarial transcript completed cleanup/SRT/count checks in 10 ms in Node. No untrusted object merge/dynamic writes; worker lookup uses hasOwnProperty. Theme uses dataset/textContent without storage (L1195-L1226).
Method: local reads and Node VM mocks only; no network, browser, real worker/WASM inference, build or full suite. Build-time MODEL_TABLE injection and browser CSP enforcement remain UNVERIFIED; no prior review findings read.

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-25
Scope: rechecked only the fixed [SEC:web-only], [SEC:model-load] and [SEC:model-cancel] blocks against the fixes report; no new full-page audit.
| Finding | Location | Recheck evidence | Current status |
| --- | --- | --- | --- |
| S2-1 / L3-1 | [SEC:web-only]+L1240-L1252 | Executed file: initialization: all four no-AI links retain https://helpercove.com/audio-to-text-no-ai.html, site navigation hrefs are removed, web-only sections hide; https: initialization leaves links and visibility unchanged. | Fixed |
| S2-2 / L3-2 | [SEC:model-load]+L835-L880; [SEC:model-cancel]+L884-L888 | Fetch cancellation, successful final-digest completion after cancellation, pending engine initialization, and ready-before-continuation cancellation all leave AI unloaded and restore controls; startup workers are stopped. Idle Cancel, duplicate load clicks and normal loading also behave correctly. | Fixed |
Method/limits: Node VM executed the changed blocks with mocked DOM, loader and worker dependencies; no network, browser, real worker/WASM, build or full suite. Hosted twin availability was not requested or checked. No source edits; no new findings in scope. Ledger Pass #6 / Entry #6, F5-F6.
CLEAN
