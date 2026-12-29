# Fixes — pdf-to-jpg (batch-25)

## Step 3 FIXER / DEPENDENT_REVIEW (Claude Sonnet 5.5, 2026-12-28)
- S2-1 (Med): Added `LIMITS.MAX_TOTAL_BYTES` (300 MB of encoded page images per run) and `MSG.OUTPUT_TOO_BIG`; `renderPages` keeps a running `keptBytes` and stops the run with the page-failed message when over the cap (finished pages stay, ZIP stays disabled). `buildZipBytes` now returns `zip-size` before allocating if the archive would pass the ZIP32 limit. Checked by reading the changed blocks; not run in a browser. Residual: decoded preview memory is still held by the browser per image and no pixel budget was added (the encoded-byte cap bounds the page count of large pages). Status: Fixed (residual accepted).
- L3-1 (Low): JSDoc added to inner `finish` in `canvasToBlob`. Fixed.
- L3-2 (Low): `.thumb` white background kept (previews are white paper in both themes). Accepted.
- L3-3 (Low): Zone 1 receipt left for the sign-off step. Accepted.
- L3-4 (Low): same-file re-pick needs Reset; options already re-render. Accepted.
- Tag table: correct, no shared-file change needed.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet 5.5, 2026-12-28)
- Q5-1 (Med, reopens S2-1): Added `LIMITS.MAX_TOTAL_PIXELS` (250 MP) and a `keptPixels` counter in `renderPages`; each page's width x height is added before its canvas is made, and the run stops with `MSG.OUTPUT_TOO_BIG` when the total passes the cap (finished pages stay, ZIP disabled). Bounds decoded previews to about 1 GB RGBA. Checked by reading the changed blocks; not run in a browser. Status: Fixed. Step 7 to recheck.

## Step 6 FIXER gate repair (Claude Sonnet 5.5, 2026-12-28)
Freebuff fix needed: `scripts/verify_offline.spec.js:158` fails for `audio-to-text-ai.html` (`#status-msg` still "Downloading model files from this site... 35%" at the 5000 ms timeout, expected "Model ready"). This is the only failure in the gate log (1 failed). `pdf-to-jpg.html` passed every gate check (P2 size, static check, stamp/CSP/offline specs at lines 429-430). The break is outside this page, so no file was changed and no AUDIT.md row was added.
