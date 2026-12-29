# line-break-fixer — Step 3 fixes (Claude Sonnet, 2026-12-27)
- S2-1 (Med): added `trimLineEnd` (linear reverse scan for space/tab) in [SEC:compute-block] and used it in `processBlock` at both former `/[ \t]+$/` sites. Same semantics by code read; no shell, so no scaling test run. Fixed.
- L3-1 (Low): `[SECURITY]` tag line between JSDoc and `fallbackCopy` is required by the tag table. Accepted.
- L3-2 (Low): same for `downloadText`. Accepted.
- Note: the build tag table line numbers after line 396 shift by 13 lines (new function inserted); Step 4 may refresh it.
- Shared files: no change needed.
