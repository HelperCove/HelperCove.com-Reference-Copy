# screen-recorder — fixes (Step 3 FIXER, Claude Sonnet, 2026-12-28)
Only `src/screen-recorder.html` edited. Syntax check (node --check) could not run: no shell in this session. UNVERIFIED by execution; verified by re-reading each changed block.
- S2-1 High [SEC:start]: `state.acquired = acquired;` right after `var acquired = []` (same array), so the catch path's `releaseAcquired()` stops the screen stream when camera/mic acquisition fails. Fixed.
- S2-2 Med [SEC:preview-cam]: added `state.previewPending` (blocks a second click while permission is pending) and `state.previewToken` (bumped in `stopPreviewCamera()`); a stale or late stream is stopped before assignment; pending flag cleared in `finally`. Fixed.
- S2-3 Med [SEC:constants]/[SEC:start]: new `MAX_RECORD_BYTES` (1.5 GiB, `[LIMIT]`) and `state.chunkBytes`; `ondataavailable` stops the recording safely at the cap and shows `MSG.memoryCap`; the recording so far goes to review. New limit, not in the live copy. Fixed.
- S2-4 Med [SEC:export-wav]: new `MAX_WAV_SOURCE_SECONDS` (900 s, `[LIMIT]`) refuses WAV export before `arrayBuffer`/decode when the whole recording is longer (`MSG.audioSourceTooLong`); decode `AudioContext` now closed in `finally` on every path. Video download is unaffected. Fixed.
- L3-1 Low, L3-2 Low, L3-3 Low: Accepted, reasons in `reports/review/screen-recorder-lead.md`.
Shared changes needed: none.
