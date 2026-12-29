# compress-pdf — fixes (Step 3 FIXER, Claude Sonnet, 2026-12-26)
Checked by code reading only. I did not run the build, tests or a browser. Lead findings L3-1..L3-6 duplicate S2-1..S2-6 and are closed under the S2 IDs.
- S2-1 (= L3-1) High: jpegFrameSize now rejects a non-0xFF byte where a marker is expected, and rejects marker 0x00 and reserved 0x02-0xBF. Checked by reading the loop: no length is read for those bytes. Fixed.
- S2-2 (= L3-2) Med: both writePdf calls (base rebuild, evaluateCandidate) pass maxBytes: MAX_FILE_BYTES and a new MSG.outputTooBig. Checked against pdf-core writePdf options (maxBytes, maxBytesMessage). An over-limit output stops the job with that message instead of building past 200 MB. Fixed.
- S2-3 (= L3-3) Med: catalog /Info ref is added to dropNums; evaluateCandidate takes a metadataRemoved argument and returns it instead of hardcoded true. Checked: the argument is passed at the one call site. Fixed.
- S2-4 (= L3-4) Low: sanitizeBaseName also strips DEL, C1, bidi marks/overrides/isolates, zero-width marks and BOM. Fixed.
- S2-5 (= L3-5) Low: classifyImage skips chains over 3 filters; ASCII85/Hex prefix decode passes MAX_FILE_BYTES as maxOut (the two-argument form existed already in pdf-core). The reviewer proposed 16 filters and doc.jobRemaining(); I used 3 and a fixed cap, which is stricter and does not depend on an API I did not read. Fixed.
- S2-6 (= L3-6) Low: downloadResult derives the Blob type from the file name extension (png, webp, jpg, else PDF). Fixed.
- L3-7 Low: build-report tag-table line numbers are stale and two JSDoc blocks lack @param lines. Accepted: the report is outside Step 3 edit scope and the anchors are present and unique.
Not re-run: Design B visual checks, contrast, 320/768/1280 px, file:// saved copy, 200 MB refusal in a browser. They stay UNVERIFIED for Step 5.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1, Claude Sonnet, 2026-12-26)
- Q5-1 Med: Zone 2 footer now starts with `<p data-web-only><a href=".../audit/compress-pdf/AUDIT.md" rel="noopener noreferrer">View Audit Ledger</a></p>`, the same markup as template-master. `data-web-only` hides it in a saved file:// copy, where the link would not work. Checked by reading the edited block. No ids, hooks or scripts changed, and the footer still has its two closed panels. Not run in a browser. Fixed, pending Step 7 recheck.
- Receipt reports/compress-pdf.json: the gate log says RECEIPT CHECK OK, so I did not edit it.
- No shared-file fix needed.
