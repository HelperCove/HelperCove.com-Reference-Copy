# Fixes — audio-noise-remover (batch-32, Step 3 FIXER / DEPENDENT_REVIEW)
- S2-1 Fixed: `startRecording` now returns while a permission request is pending (`state.recPending`) and tags each request with `state.recSession`; a result that arrives after Clear stops its tracks (`stopTracks`). Checked by re-reading the code; no browser or microphone run.
- S2-2 Fixed: `rec.start(RECORD_SLICE_MS)` (1 s) and each slice adds to `state.recBytes`; over `MAX_FILE_BYTES` or `MAX_DURATION_S` calls `abortRecording` with `MSG.tooBig` / `MSG.tooLong`, which stops the recorder and releases the tracks. Checked by re-reading; not run.
- S2-3 Fixed: data, stop and error callbacks return when their session is no longer current; `clearAll` calls `abortRecording()` first, which clears `recChunks` and blocks `finalizeRecording`. Checked by re-reading; not run.
- L3-1 Accepted: inline `margin-top` is allowed by the P0 `style-src`.
- L3-2 Accepted: the spec needs an amber range shade; the legend names it.
- L3-3 Accepted: fixture differs from the spec's; QA reruns tests 8 and 9.
- Not done: syntax check of the script (no shell in this session). Step 4 gate should catch a parse error. No shared-file change needed.

## Step 6 FIXER / DEPENDENT_REVIEW — round 1
- S2-2 Fixed: `startRecording` now sets a session-bound `setTimeout` (`state.recDeadline`, `MAX_DURATION_S * 1000`) after `rec.start`; on expiry, if the session is still current and recording, it calls `abortRecording(MSG.tooLong)`, which releases the tracks even when no data callback fires. The timer is cleared in `releaseStream` (covers abort, finalize, error and catch paths) and in `stopRecording`. Checked by re-reading; no browser, microphone or shell run (no shell in this session). No shared-file change needed.
