# Fixes — video-crop-resize (batch-35, Step 3 FIXER)

Edited only `src/video-crop-resize.html`. Verified with a temp Node script outside the repo (extracted Zone 3 helpers; `new Function` parse of the whole page script: 1 script parsed, OK). Browser export (case 11), Design B visual checks and cancel timing were not run.

- S2-1 (High) [SEC:file-load-ui] handleFile: release the old source first, then capture one job token; removed the second token. Fixed. Verified by reading the flow (job N captured after releaseSource, compared after loadVideo); not run in a browser.
- S2-2 (Med) [SEC:export] + [SEC:export-ui]: `checkAbort()` after `muxToBlob`; runExport checks `abort.signal.aborted` before building the blob URL and shows MSG.CANCELED. Fixed. Not run in a browser.
- S2-3 (Med) [SEC:pure-helpers]: new `normalizeRatioKey`, used in cropRect and planCrop. Node results: cropRect(1920,1080,'16x9') -> {0,0,1920,1080}; (1440,810,'9x16') -> {493,0,454,810}; (1440,810,'1x1') -> {315,0,810,810}; (1919,1079,'16x9') -> {1,1,1918,1078}; (1440,810,'4x5',0,1) -> {0,0,648,810}; planCrop(1440,810,'9x16','720p') -> crop 454x810, output 454x810, scale 1, ratioSlug 9x16; 'toString' still RangeError; colon keys still work. Fixed.
- S2-4 (Med) [SEC:constants]: WebM audioCodecs is now ["opus"] only (comment in checkEncodeSupport updated). Node: ["opus"]. Fixed.
- S2-5 (Med) [SEC:file-load] + [SEC:export] + [SEC:export-ui]: loadSource returns `hasAudioTrack` (track exists even when undecodable); export reports sourceHasAudio from it, so the UI shows AUDIO_DROPPED instead of "no audio track"; an audio-phase failure retries once video-only (`runOnce(false)`) unless cancelled. Fixed. Not run in a browser.
- S2-6 (Low): Accepted. The tag table lists tags, not anchors; the report is the builder's file and not patched. The 23 anchors are all present in the page (Grep). Vendor block is unmodified Mediabunny; the page uses BlobSource only and P0 CSP blocks network at runtime.
- L3-1 (Low) [SEC:pure-helpers] formatSizeDecimal: rounds before stepping units. Node: 540700 -> "540.7 KB"; 999999 -> "1 MB"; 999.6 -> "1 KB"; 999999999 -> "1 GB"; 0 -> "0 B"; 999 -> "999 B"; 1000 -> "1 KB"; 1500000 -> "1.5 MB". Fixed.

Temp scripts (vcr_t.js, vcr_c.js in the user temp folder) could not be deleted: the delete commands needed approval. Please remove them.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1)

- S2-5 (Med) [SEC:export-ui] runExport catch: retry video-only for any failure that is not cancel/AbortError/EngineError when `state.source.hasAudio`, not only after the audio-phase notification. Fixed. Node controller mock results: audio setup failure (no phase) -> calls [true,false], silent result, no error; audio-phase failure -> [true,false], silent result; cancel (signal aborted) -> [true], error kept; AbortError -> [true]; EngineError -> [true]; source without audio -> [true]. Not run in a real browser codec.
- Temp scripts vcr_s25.js, vcr_t.js, vcr_c.js: removal attempted from the temp folder; if the delete was not approved they remain and need manual removal.

## Step 6 FIXER / DEPENDENT_REVIEW (round 2)

- S2-5 (Med) [SEC:export-ui] runExport catch: the validation exclusion now checks `audioErr.name === "EngineError"` (EngineError returns a plain Error, so instanceof was always false). Fixed. Node with the actual factory extracted from the page source: EngineError ENCODE_UNSUPPORTED -> throws, 1 attempt; plain setup Error -> retry, [true,false]; AbortError -> 1 attempt; aborted signal -> 1 attempt; source without audio -> 1 attempt. Real browser codec export not run. No temp files were written (test ran via node -e).
