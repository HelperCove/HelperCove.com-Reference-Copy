# compress-pdf — Step 3 lead (BLIND_AUDIT), Claude Sonnet, 2026-12-26
Scope read: Zone 3 (L438-1060), Zone 4 (L1200-2069), CSP meta, sink grep. Zone 2 markup/CSS and L1066-1200 not re-read; Design B, contrast, 320/768/1280 px and file:// checks are UNVERIFIED (no browser run here).
Blind note: I read ledger Entry #2 (a one-paragraph security summary) for ledger state before auditing. The findings below were still derived from the code, but they are not fully independent of that summary. I did not open compress-pdf-security.md.
Rows: CSP/0-Net PASS (exact P0 meta, no network/storage/eval/innerHTML sinks; textContent/el() only) · Security FAIL · Big 5 / A11y / Size / Sync / Redesign UNVERIFIED.
Verdict: FAIL 7

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:jpeg-header] L708-713 | jpegFrameSize resyncs past non-0xFF bytes and treats marker 0x00 and reserved markers 0x02-0xBF as length-bearing segments. A decoder reads the same bytes differently, so a crafted JPEG can pass the size and 256 MB gates and still decode large. The dimension mismatch checks run only after createImageBitmap. | Reject marker 0x00 and 0x02-0xBF as malformed headers. | Open |
| L3-2 | Med | [SEC:compress-pdf] L1626 / [SEC:evaluate-candidate] L1832 | writePdf is called with no maxBytes. Output has no hard ceiling beyond the 256 MB scratch, and every trial rebuilds a whole file. | Pass maxBytes: MAX_FILE_BYTES on both calls. | Open |
| L3-3 | Med | [SEC:compress-pdf] L1602-1622, L1833 | An indirect catalog /Info (ref) is deleted from the catalog copy but its object stays in baseObjects, so it is still written. evaluateCandidate hardcodes metadataRemoved: true, so the note can claim removal that did not happen. | Add the catalog /Info ref to dropNums; pass the base flag into evaluateCandidate. | Open |
| L3-4 | Low | [SEC:sanitize-name] L895 | DEL, C1 controls, bidi overrides/isolates and zero-width marks are kept in download names. | Extend the character class. | Open |
| L3-5 | Low | [SEC:classify-image] L964, [SEC:encode-candidate] L1510 | The prefix filter chain has no length cap, and ASCII85/Hex prefix decode has no maxOut. | Skip chains over 3 filters; pass MAX_FILE_BYTES as maxOut. | Open |
| L3-6 | Low | [SEC:download] L1947 | The Blob MIME is always application/pdf, even for image results. | Derive the type from the file name extension. | Open |
| L3-7 | Low | build report tag lines | Tag-table line numbers (802, 936, 1212, 1366, 1481, 1561 ...) no longer match the page; the 38 [SEC:] anchors themselves are present and unique. discoverImages and encodeCandidate JSDoc has no @param/@returns lines. | Accept: the build report is outside Step 3 edit scope. | Open |
