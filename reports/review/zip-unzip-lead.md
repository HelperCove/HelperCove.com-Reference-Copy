# zip-unzip lead review (Step 3, blind) — Claude Sonnet, 2026-12-27
Scope: engine and Zone 4 blocks (L3063-3835); markup/CSS/theme not re-read in full (build report tag table checked: 41 anchors match Grep).

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:parse-zip-fallback] 3286-3307 | `fflate.unzipSync(b,{filter:()=>false})` returns an empty object, so a ZIP64 archive (or one with 65535 entries) lists as 0 files, with no sizes for validateArchive. | Collect names and sizes inside the filter callback (f.name, f.size, f.originalSize), return false. | Open |
| L3-2 | Med | [SEC:extract-entries] 3374-3389 | Output-size caps are re-checked after unzipSync inflates; they trust declared header sizes. A lying header could inflate more than the cap before the check. | Accept: fflate sizes each entry's output buffer from the declared size, and the declared size is already capped in validateArchive. A pre-inflate guard needs a streaming API (not in P0 scope). | Accepted |
| L3-3 | Low | [SEC:export-extract] 3819-3823 | Download pill links use a Blob URL revoked after 30 s (DOWNLOAD_REVOKE_MS), so the pill goes dead after 30 s. Files were already saved by the auto-download. | Accept: polish only. | Accepted |
| L3-4 | Low | [SEC:parse-zip-list] 3246 | Duplicate originalName values in one archive collapse to one fflate output key. | Accept: rare, entry still extracts once. | Accepted |

Checked and fine: sanitizeEntryPath (zip-slip, drive letters, control chars), uniquePath, textContent-only DOM via el(), preview image via Blob of known type in img, fixed UTC download name, no storage or network.
Notes true: JSDoc present on checked functions; anchors match the table.
