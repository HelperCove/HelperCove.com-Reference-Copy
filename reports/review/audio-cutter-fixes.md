# audio-cutter: Step 3 fixes (FIXER / DEPENDENT_REVIEW)
2026-12-28; Claude Sonnet. Only src/audio-cutter.html edited. Static checks only; no browser run in this step.

- S2-1 (Med): [SEC:file-load] in `addOneFile`. Added LIMITS.MAX_SOURCE_SAMPLES (2 h x 44.1 kHz x 2 ch) and MSG.tooMuchAudio. After decode, the new buffer plus all held clip buffers (length x channels) must fit, else the file is rejected before it is added. Known: decode still happens first (a browser cannot give duration without it); the 100 MB file limit bounds that one decode. Checked by reading the edit; not run. Fixed.
- S2-2 (Med): [SEC:playback] in `startPreview`. Added `preview.rendering` guard set before the first await and cleared in `finally`; a render result is dropped when `preview.token` changed (Stop, export, new preview) or an export started. Checked by reading the edit; not run. Fixed.
- L3-1 (Low): decode-before-reject of long files. Covered by the S2-1 budget; the rest is the build report's [IMPROVE]. Accepted.
- L3-2 (Low): clip-count check is safe, the queue is sequential. No change. Accepted.
- L3-3 (Low): the build report tag table does not list the 19 [SEC:] anchors (Grep `\[SEC:` finds them; lines 352-2071). The builder report was not edited. A shared or doc change is not needed. Accepted.

Step 4 gate should run the page in a browser to confirm both fixes and the unchanged CSP.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (2026-12-28, Claude Sonnet)
Only src/audio-cutter.html edited. Static checks only; not run.
- S2-2 (Med): [SEC:playback] exportWav and exportMp3 now return early when preview.rendering is set, so no concurrent OfflineAudioContext renders (startPreview already returned on state.exporting). updateTotals (the end of every project edit: trim, gap, move, remove, add, bitrate) bumps preview.token while a preview renders, so the stale result is discarded and the status shows "Preview stopped." instead of playing obsolete audio. Fixed.
- Residual S2-1: the browser decodeAudioData API gives no duration, channel count or bounded decode before it allocates full PCM, and container metadata cannot be trusted across mp3/ogg/m4a/flac; the 100 MB file cap and the post-decode 2 h retained-sample budget are the most this page can enforce; owner decision needed.

## Step 6 FIXER / DEPENDENT_REVIEW round 2 (2026-12-28, Claude Sonnet)
Only src/audio-cutter.html edited. Static checks only; not run.
- S2-2 (Med): [SEC:playback] setFade and setGain now bump preview.token (when preview.rendering and not exporting), the same invalidation updateTotals uses, so a render in flight during a fade or gain edit is discarded with "Preview stopped." instead of playing old settings. Fixed.
- Residual S2-1: no page edit can bound decodeAudioData before it allocates full PCM (no duration/channel preflight in the API; container metadata is untrusted); 100 MB file cap and post-decode 2 h retained-sample budget remain; owner decision needed (accept in writing in the Fix Log with reason and date).

## Step 6 FIXER / DEPENDENT_REVIEW round 3 (2026-12-28, Claude Sonnet)
No source edited (src/audio-cutter.html and reports/audio-cutter.json untouched). Owner decision 2026-12-28 (chat: "Finish batch 27 after you fix this").
- S2-1 (Med): ACCEPTED by owner decision (no code change). Reason: decodeAudioData allocates the full decoded PCM before any page code can read the duration or channel count, and container metadata across mp3/ogg/m4a/flac is untrusted, so a compressed file within the 100 MB cap can expand to large PCM during the browser's decode. Guards kept: MAX_FILE_BYTES 100 MB, MAX_CLIPS 10, MAX_FILE_SECONDS 3600, MAX_OUTPUT_SECONDS 7200, post-decode MAX_SOURCE_SAMPLES budget, sequential decode queue. Input is a local user-chosen file; no network, no upload, no output from a rejected clip. Residual: memory spike during decode of one oversized or multichannel compressed file. Follow-up recorded: a browser decode-size preflight API or a trusted container header length check. Accepted.
