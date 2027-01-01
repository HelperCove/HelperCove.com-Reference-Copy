# Fixes — qr-code-scanner (Step 3 FIXER)

- S2-1 / L3-1 (High/Med): Fixed. `state.camToken` added; `stopCamera` bumps it; `startCamera` takes a token, and after getUserMedia stops the new tracks if the token changed, the image tab is active or the page is hidden. Checked by reading the code; no browser run.
- S2-2 (Med): Fixed. `decodeAny` calls the native detector only when inverted codes are on; off goes straight to jsQR `dontInvert`. Checked by reading the code; no browser run.
- L3-2 (Low): Accepted. The busy flag stays set only if canvas allocation or decode throws; rare, no change.
- L3-3 (Low): Accepted. Build report tag table says anchors end at 11616; the last anchor `[SEC:web-only]` is at line 11630 (before edits). The builder report is not edited by this step. No shared file change needed.
- S2-1 / L3-1 (High, Step 6 round 1): Fixed. `onVisibilityChange` calls `stopCamera` on every hide (bumps `camToken`, so a pending start is cancelled); `startCamera` rechecks the token after `video.play()` and returns before status and timer. Checked by reading the code; no browser run.
