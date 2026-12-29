# base64-encoder-decoder — Step 3 fixes (Claude Sonnet, 2026-12-26)

- S2-1 (Med): `decodeToBytes` now returns the existing errTooLargeBytes error when decoded bytes exceed MAX_FILE_BYTES. Known from reading the code; not re-run. Fixed.
- S2-2 (Med): `countCodePoints` uses a charCode loop (no match array), so counting allocates nothing for oversized input. Same results by reading; not re-run. Fixed.
- L3-1 (Low): out-of-order file reads; single input, small files. Accepted.
- L3-2 (Low): trailing non-zero Base64 bits accepted for live parity. Accepted.
- Build report note: it does not list the 25 [SEC:] anchors, and its `countCodePoints` regex note is now stale. Build report not edited (rule). No shared-file change needed.
