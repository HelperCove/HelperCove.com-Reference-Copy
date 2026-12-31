# photo-metadata-remover — Step 3 fixes (Claude Sonnet, 2026-12-31)

Edited only src/photo-metadata-remover.html. No shell was available, so every fix is verified by code inspection only; no syntax check or probe was run.

- S2-1 High: Fixed. New `jpegScanMeta` lists APPn/COM between scans; `scanJpeg` flags them (hasComment), `stripJpeg` drops them. Note: SOS-to-EOI bytes stay identical except for these hidden segments.
- S2-2 High: Fixed. `readWebpChunks` rejects RIFF size past the file, bounds chunks by the RIFF end and fails when the walk does not end exactly there (cap hit or leftover bytes). `stripWebp` returns an unchanged copy only when RIFF size + 8 equals the file length.
- S2-3 Med: Fixed. PNG tEXt/iTXt bytes handed to the decoder are capped (MAX_VALUE_CHARS + 1 and MAX_VALUE_CHARS * 4 + 4).
- S2-4 Med: Fixed. TIFF BYTE (type 1) keeps a numeric raw array (first 8 bytes); GPSAltitudeRef 1 now gives a negative altitude.
- S2-5 / L3-1 Med: Fixed. 5-8 canvas transform needs width !== height.
- L3-2 Med: Fixed. `stripJpeg` joins copied ranges into one preallocated Uint8Array.
- L3-3 Low: Accepted. Orientation 2-4 relies on browser rotation on decode (build report [DECISION]).

Shared-file changes needed: none. Build report tag table: line numbers moved by the edits; anchors unchanged (the builder's report was not edited). Dead code: `findJpegEoi` is unused now.
