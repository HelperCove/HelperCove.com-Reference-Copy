# zip-unzip — Step 3 fixes (Claude Sonnet, 2026-12-27)
S2-1 | High | Added LIMITS.MAX_ARCHIVE_BYTES (2 GB) and MSG.TOO_LARGE_ARCHIVE; addZipFile rejects file.size over the cap before arrayBuffer(). Checked by reading the edited block; no browser run. Fixed.
S2-2 | Med | createZip builds its dictionary with Object.create(null), so a file named __proto__ stays a normal key. Checked by reading; no round-trip run. Fixed.
S2-3 / L3-1 | Med | listZipFallback records name, originalSize and size inside the unzipSync filter (returns false, nothing inflated), with an incremental 20,000 cap; ZIP64 now lists entries and validateArchive sees sizes. Checked by reading against vendor filter semantics; no ZIP64 file run. Fixed.
L3-2 | Med | Accepted: fflate sizes each entry buffer from the declared size, which validateArchive already caps; a pre-inflate guard needs a streaming API outside P0 scope. Residual risk noted for Step 5 QA.
L3-3 | Low | Accepted: Download pill dies after 30 s, files were already saved by the auto-download.
L3-4 | Low | Accepted: duplicate raw names in one archive collapse to one output key; rare.
Shared-file changes needed: none. Tests, scripts and build report untouched.
