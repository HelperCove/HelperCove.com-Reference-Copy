# video-to-gif - fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-28)
Checked by code reading only (no run, no tests; not run here).
- S2-1 (Med): [SEC:file-load] added LIMITS.MAX_FILE_BYTES (2 GB) check before createObjectURL and LIMITS.MAX_SOURCE_PIXELS (33,177,600) check at metadata; both clear media via failLoad/status with new MSG texts. Fixed.
- S2-2 (Med): [SEC:gif-write] encodeGif now builds per-frame typed chunks, enforces LIMITS.MAX_OUTPUT_BYTES (256 MB) with MSG.outputTooLarge, and copies once into one Uint8Array (no whole-file number array). Yield/cancel during final assembly NOT added: the writer stays synchronous. Fixed for memory and size cap; yield part Accepted (one job is capped at 360 frames / 150 MP; changing encodeGif to async would change its API).
- L3-1 (Low): clearMedia placeholder literals outside MSG. Accepted: cosmetic, no behavior risk.
- L3-2 (Low): result image alt literal outside MSG. Accepted: cosmetic.
- L3-3 (Low): download revoke timer after reset. Accepted: harmless.
No shared-file change needed. Design B / contrast / responsive / file:// stay UNVERIFIED for Step 5 QA.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1, Claude Sonnet, 2026-12-28)
Checked by code reading only (not run).
- Q5-1 (Med): moved the existing .keep block (content unchanged) from after the .prose section to between the workspace section and .prose in src/video-to-gif.html. Fixed.
No shared-file change needed.
