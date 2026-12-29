# Fixes: audio-to-text-no-ai (Step 3 FIXER, DEPENDENT_REVIEW) — 2026-12-25, Claude Sonnet
- S2-1 / L3-1 (Med): Fixed in part. `[SEC:controller]` `loadAudioFile` now runs one decode at a time (new `decodeAndLoad` holds the old body; `state.decoding`, `state.pendingFile`; `resetAll` clears the pending file). Only the newest waiting pick is kept and the stale result is dropped by `loadSeq`. Verified by reading the code only; not run. Not done: a pre-decode memory bound. The Web Audio API cannot cap decoded PCM before `decodeAudioData` returns, so a single file under 100 MB can still allocate a lot before the 1-hour check. Accepted as a browser limit (the page already states the limits).
- L3-2 (Low): Accepted. Tag-table lines in the build report are stale; the code anchors and JSDoc are correct. No code change.
- L3-3 (Low): Accepted. Zone 1 receipt placeholders are stamped at sign-off.
- L3-4 (Low): Accepted. Two globals from theme code are harmless and match the shared block.
- L3-5 (Low): Accepted. Wraps without sideways scroll by design; width at 320 px not run (UNVERIFIED).
