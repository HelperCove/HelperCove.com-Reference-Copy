# Step 2 SECURITY / BLIND_AUDIT — remove-background
Date: 2026-12-26; Model: Codex; static source audit, no network or runtime checks.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:file-load]+1466; [SEC:recompute-alpha]+1195; [SEC:upscale-mask]+1173 | The 256 MB pool excludes retained mask/brush arrays and preview canvases outside export. With an existing 12 MP image (48 MB base + 48 MB masks/brushes), a new 50 MP decode reserves another 200 MB: shared usage is only 248 MB, but actual retained pixels already exceed 296 MB before previews and decode overhead. Phone rejection also occurs after the full decode at 1476. | Account for retained arrays/previews and temporary mask buffers before decode/allocation; apply the phone pixel limit through HCImg.load maxPixels before decode, and release reservations on replacement/failure. | Open |
| S2-2 | Med | [SEC:file-load]+1485-1495 | Once makeCanvas succeeds, a missing context or drawResized exception closes the image handle but never frees base. Repeated failed loads permanently consume shared memory reservations and can disable further image loading/export. | Free base in the failure path before returning; transfer ownership to state only on success. | Open |
Checked: exact P0 CSP at line 33; no executable network/storage, innerHTML/outerHTML, eval/new Function/document.write, unsafe user DOM writes, or prototype-key merges found; colour regex is fixed-width.
Checked: 40 MB pre-read cap, accepted MIME/extension and HCImg signature/header checks, shared 64 MP decode cap; 12 MP working/output sizing; iterative marked-on-push flood/component stacks, bounded feather, brush stamp clipping and crop bounds; export strips/budget and textContent errors.
Download caller constrains extension to png/jpg (1631, 1711); name uses fixed prefix/date (1013-1023). No-model claim matches the plain-JS pipeline.
Scope note: build tag table matches SECURITY/LIMIT locations but does not enumerate the 49 source [SEC:] anchors; source anchors were enumerated directly. Shared HCImg loader/memory implementation was inspected to verify delegated checks. Runtime/browser behavior remains unverified.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed security blocks and their existing HCImg limit/reservation contract only; no broader audit or browser tests.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:file-load]+1466-1467; [SEC:recompute-alpha]+1195-1202; [SEC:upscale-mask]+1173-1174 | Phone pre-decode cap confirmed; retained arrays/previews still bypass the shared pool, so the original desktop replacement peak remains possible. Read-only shared code does not require acceptance: HCImg.memory.reserve/release already exists. | Reserve/release page-owned buffers and preview bytes before allocation/decode using the existing API, or enforce a conservative whole-job peak check. | Open |
| S2-2 | Med | [SEC:file-load]+1486-1497 | Catch now frees base before closing the image handle. | None. | Fixed |
Verification: Node harness executed the extracted loadFile with mocked HCImg for phone and desktop loads; asserted maxPixels/maxBytes/allowed options and exactly one canvas free plus handle close on missing-context failure; both cases passed. Static HCImg check confirms maxPixels enforced before decode. No source changes; no browser memory measurement.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
Scope: S2-1 reservation fix and affected load/preview/mask/export accounting; S2-2 cleanup regression check only.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:file-load]+1494,1513-1519; [SEC:render-original]+1249; [SEC:render-result]+1318; [SEC:upscale-mask]+1160,1173-1174 | Four retained byte-per-pixel arrays now reserved and transferred correctly. Persistent previews still resize DOM canvases directly, contrary to fixes.md; small mask and temporary RGBA/feather buffers remain unreserved. A 12 MP base plus four arrays reserves 96,000,000 B; a 43 MP decode adds 172,000,000 B (268,000,000 B, below 256 MiB), yet two populated previews can add 15,680,000 B outside the pool before any later refusal. Export also adds the same retained arrays again at 1664-1681, causing conservative double counting. | Include persistent previews and small/temporary mask buffers in pre-allocation/pre-decode accounting; release reservations with ownership; remove duplicate export counting for already-reserved arrays. | Open |
| S2-2 | Med | [SEC:file-load]+1495-1501 | Failure still frees base and closes the decode handle; reservation refusal preserves old state/reservation. | None. | Fixed |
Verification: Node harness executed extracted loadFile with mocked HCImg for successful replacement, missing context and reservation refusal (3 passing cases); checked reserve-before-old-release ordering and cleanup. Static preview/mask read plus byte arithmetic confirms remaining cap gap; no browser peak-memory measurement. No source edits.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-26
Scope: S2-1 fixed load allowance, upscale temporary reservation, export peak arithmetic and the feather temporary covered by that allowance; S2-2 cleanup regression only.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:constants]+444; [SEC:file-load]+1500-1501; [SEC:feather-mask]+775-777; [SEC:recompute-alpha]+1206; [SEC:events-controls]+1795-1798 | Preview allowance (22,880,000 B fixed), upscale RGBA reserve/release and removal of duplicate export accounting confirmed. Remaining temporary allowance is only 1 B/px, but feather holds a new 1 B/px output plus a 4 B/px Float32Array while the old alpha remains live. No temporary reservation precedes feather. Load awaits decode without setting busy, so feather remains enabled during a replacement decode: existing 12 MP state plus 30 MP decode has ledger usage 250,880,000 B, yet populated previews/masks plus feather buffers can hold at least 292,880,000 B of pixels, above 268,435,456 B. | Reserve feather output/Float32 temporary peak before allocation (account for allowance already held), release temporary reservation in finally; alternatively enforce a sufficient whole-job allowance and prevent unbudgeted overlap. | Open |
| S2-2 | Med | [SEC:file-load]+1502-1508 | Context/reservation failure still frees new base, closes handle and preserves old state. | None. | Fixed |
Verification: extracted-source Node harness passed 3 load ownership/failure cases and 3 upscale success/reservation-refusal/read-failure cases. Instrumented feather confirmed 4 B/px Float32 temporary; arithmetic demonstrates remaining overlap gap. Browser peak memory not measured. No source edits.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 4 — Codex — 2026-12-26
Scope: fixed S2-1 feather reservation and replacement-loading guards; S2-2 cleanup regression only. No broader audit.
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:recompute-alpha]+1197,1207-1219; [SEC:file-load]+1477-1496,1513-1535; [SEC:run-auto-mask]+1402; [SEC:events-controls]+1805 | Feather reserves 4 B/px before calling featherAlpha and releases in finally; reservation refusal skips allocation and reports an error. Existing load allowance covers retained arrays/output copy/previews. Loading blocks recomputation, auto-mask start and tolerance retry; current load exits clear loading while stale load exits preserve newer ownership. Round 3 feather/decode overlap gap resolved. | None. | Fixed |
| S2-2 | Med | [SEC:file-load]+1514-1521 | Context/reservation failures free base and close handle while preserving old image/reservation. | None. | Fixed |
Verification: Node harness executed 11 extracted-source scenarios: 5 recompute cases (feather success/error, reservation refusal, loading guard, no-feather copy) and 6 load cases (success, decode/context/reservation failure, stale success/failure). All passed, including reserve-before-feather, finally release, cleanup and loading ownership. Auto-mask/tolerance guards inspected statically. No browser tests or peak-memory measurement performed in this recheck; other rubric areas not re-run. No source edits.
CLEAN
