# Lead review — qr-code-scanner (batch-32, Step 3 REVIEWER / BLIND_AUDIT)

- Date: 2026-12-31. Model: Claude Sonnet. Read blocks: constants, all parsers, controller (decode, render, copy, open-link, file-load, camera, events, theme, web-only), SEO/CSP greps. Security report not opened before this was written.
- Spec match: inputs, 20 MB cap, 1600/2400 decode edges, 250 ms scan, inverted default, messages, SEO title/description, 4 FAQs, parser rules and test cases 1-10 match by code reading. No invented numbers. CSP line equals P0 (connect-src 'none').
- [SEC:] anchors: 24 in the page, all in the tag table scope. Table says anchors end at 11616; last anchor [SEC:web-only] is at 11630 (note only).
- Not run in this step: browser run, contrast measurement, 320/768/1280 layout, file:// run (UNVERIFIED here; build report has Step 1 self-check only).

| ID | Sev | [SEC:] + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:camera] 11325-11341 | startCamera awaits getUserMedia. If the user switches to the Image tab, clears, or hides the tab while the permission prompt is open, stopCamera has nothing to stop; the stream then arrives and the camera stays on with scanning, against the "stop on tab switch / hidden" rule. | After the await, if the image tab is active or the page is hidden, stop the new tracks, re-enable Start and return. | Open |
| L3-2 | Low | [SEC:file-load] 11267-11287 | handleFile sets state.busy and never clears it if drawPreview or decode throws (for example canvas allocation failure); later scans are then ignored. | try/finally around the scan. Rare case. | Open |
| L3-3 | Low | build report tag table | Anchor range says 10574-11616; real last anchor line is 11630. | Report only (builder file not edited). | Open |
