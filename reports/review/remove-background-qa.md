# remove-background QA (batch-03 Step 5, Antigravity (Gemini), 2026-12-26) — RE_VERIFY

Gate log (`reports/review/batch-03-gate.txt`): GATE EXIT 0 (49/49 passed; `remove-background.html` P0, 97,628 B raw / 28,246 B gzip, sha `904e7b9e679a...`).
Runtime checks (Chromium Playwright on `src/remove-background.html` with `_shared/image-io.js` inlined, HTTP + `file://`):
- Big 5 inputs: PASS — empty file, wrong type (`.txt`), corrupt PNG, >40 MB file all show plain error messages; emoji + `<script>` filename with valid 64x64 PNG completes cutout and feather slider cleanly, 0 console/page errors.
- Request log & CSP: PASS — 0 external requests on HTTP and `file://`; exact P0 CSP (`connect-src 'none'`).
- A11y / Theme / Viewports: PASS — 0 sideways scroll at 320, 768, 1280 px (`scrollW === clientW`); `#themeBtn` toggles light/dark; skip link & Tab keyboard focus work.
- Design B "Signs": PASS — `body.tool.hue-img`, header, `.band`, `.keep`, `.prose`, `.foot`, 2 closed `<details>` panels; `file://` hides `[data-web-only]` (2 elements) and runs with 0 errors.

Findings verification (lead, fixes, security — including Step 6 round 3 fix):
- S2-1 (Med): Confirmed Fixed — phone-width `maxPixels` pre-decode cap; load reserves `w*h*5 + FIXED_RESERVE_BYTES`; `upscaleMask` reserves/releases `w*h*4`; `recomputeAlpha` reserves/releases `w*h*4` around `featherAlpha`; `state.loading` guards `recomputeAlpha`, `runAutoMask`, and tolerance timer during replacement decode.
- S2-2 (Med): Confirmed Fixed — `if (base) HCImg.freeCanvas(base)` runs in `[SEC:file-load]` catch before `handle.close()`.
- L3-1 (Low): Confirmed Fixed — `[SEC:recompute-alpha]` catch uses `MSG.MASK_BUILD_FAIL`.
- L3-2 (Low): Confirmed Accepted — failure-only plain canvas, not in HCImg ledger, GC frees it.
- L3-3 (Low): Confirmed Accepted — brush stamps clipped to image, bounded by pointer travel.

Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
Draft receipt updated: `reports/remove-background.json` (`final_signoff: PENDING`, sha `904e7b9e679a...`).
Ledger updated: `audit/remove-background/AUDIT.md` (Pass #12 / Entry #12, Fix Log #20).
Verdict: CLEAN
