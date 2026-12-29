# remove-background lead review (batch-03 Step 3, Claude Sonnet, 2026-12-26) — BLIND_AUDIT

Scope: build-report tag-table blocks (constants, downscale, flood/mask consumers, brush, crop, download name, file load, export, events). Page lines read only; Design B CSS/DOM and visual checks not run (no browser in this session): UNVERIFIED.
Anchors: Grep found 49 [SEC:] anchors; the build report lists 49. Tag table matches.

Checked OK: 40 MB check before HCImg.load; 12 MP downscale via downscaleDims; mask at 1.2 MP (WORK_MAX_PIXELS); flood/keep-largest use typed arrays and iterative stacks (no recursion); brush stamps clipped to image, radius clamped 1..200; alphaBounds null falls back to full image; download name is fixed ASCII + digits; status/error text uses textContent only; no innerHTML/eval/storage/network in the read blocks; export checks canvas limit and 256 MB budget before allocating; stale runs/exports drop by token; temp canvases freed in finally. No-model claim is honest (MSG.READY, mask warnings, [DECISION] 451).

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:recompute-alpha] 1205 | Error text is a hard-coded string copy; MSG.MASK_BUILD_FAIL exists and is unused, breaking the one-MSG-object rule | Use MSG.MASK_BUILD_FAIL as the fallback | Open |
| L3-2 | Low | [SEC:upscale-mask] 1156-1164 | Small canvas `sc` is made before the try; if its 2D context is missing it is not freed | Accept: failure path only, canvas is dropped to GC, no ledger reserve (plain createElement) | Open |
| L3-3 | Low | [SEC:brush-stroke] 1572-1583 | Pointer capture lets a drag go far outside the canvas; stamp count grows with distance (each stamp is clipped, cost bounded by pointer travel) | Accept: bounded by screen size, no memory growth | Open |

No High or Medium findings from the lead pass.
Merge (security report read after the above): S2-1 Med, S2-2 Med kept with their IDs; see remove-background-fixes.md for the result.
