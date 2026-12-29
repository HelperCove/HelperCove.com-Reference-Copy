# PDF Image Extractor — Step 5 TESTER / RE_VERIFY — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota). Chromium launched successfully; source unchanged.
Rubric 1 CSP/0-Net: PASS — offline file extraction: 0 external requests, page errors or CSP violations; HTTP shell: initial localhost document only.
Rubric 2 Security: FAIL — Q5-1 / S2-2 remains open; other reviewed fixes confirmed below.
Rubric 3 Big 5: PASS — empty; invalid type/header/zero bytes; boundary min 0/1/512/513 and invalid range; >150 MiB refusal; hostile HTML filename rendered as text.
Rubric 4 A11y/Theme: PASS — light/dark at 320/768/1280: scrollWidth equals clientWidth; Enter toggles theme with visible focus; skip link reaches file input; Escape cancels and retains 1 finished image.
Rubric 5 Size: PASS — reused Step 4 gate: raw 1,792,007 B / gzip 536,861 B; gate exit 0, 270 passed (full suite not rerun).
Rubric 6 Sync: N/A — no AI twin.
Rubric 7 Redesign: PASS — Design B shell order, hue-text, token colors, no gradients/shadows/web fonts; footer ledger + 2 closed panels; visible text contrast minima 6.82:1 light / 9.63:1 dark.
Worked output: synthetic 32x32 RGB PDF -> one 32x32 PNG, page-01-img-01.png; stored ZIP 268 B, PK0304 signature and matching entry; repeat extraction produces 32x32 image/jpeg.
Fallback: PASS — file:// in offline Chromium extracts and downloads ZIP; data-web-only hidden; localhost copy shows Keep a copy / Download / Inspect links.
S2-1 confirmed Fixed: 8193x8192 = 67,117,056 pixels exceeds configured 67,108,864; compressed fixture skipped, 0 extracted images; maxImageSize passed before worker decode.
L3-1 confirmed Fixed: decodeKind2 EDGE comment accurately describes missing kind-2 length check.
L3-2 confirmed Fixed: 501 image objects across 2 pages stop at 500 on page 1; page loop breaks on cap/memory stop.
L3-3 confirmed Fixed: delayed old file read released after Reset leaves bytes null, filename empty and running false.
S2-2 partial: accounting test gives real small blobs synthetic sizes of 128 MiB; 2 are kept, third stops with 256 MB message, no page-2 images. This tests accounting, not physical memory pressure.
Q5-1 | Med | [SEC:extract] L1298-1357; [SEC:constants] L276 | Reopen S2-2: encoded-byte cap does not bound decoded images retained by PDF.js; getOperatorList decodes page images before the 500 cap, and no page/document cleanup or cumulative decoded-pixel budget exists. Many large, highly compressible images can exceed memory while retained PNG bytes stay small. | Add a pre-decode aggregate resource bound and release processed page resources; verify with a bounded stress fixture. | Open
Acceptance review: fixes report accepts omitting a decoded-pixel budget because of per-image/byte guards; rejected for Q5-1. No other accepted findings.
Limits: no deliberate OOM stress, encrypted PDF or JPEG2000 fixture; optional decoders remain documented as unavailable. Memory test used size injection; no claim of full physical-allocation validation.
Anti-slop detector: UNVERIFIED — offline package cache missing (ENOTCACHED); no package downloaded, no detector findings invented. Design B was checked directly and screenshot inspected.
Next: Step 6 resolve Q5-1 / S2-2, then targeted Step 7 recheck. Final signoff remains PENDING.
Verdict: FAIL 1


## Step 6 TESTER / RE_VERIFY recheck (round 1) — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota).
Scope: Q5-1 / S2-2 only; supplied diff and extraction lines 1290-1375. Source unchanged.
Q5-1 / S2-2 | Med | Reopened: getOperatorList (L1310) and normalization (L1327) precede decodedPixels enforcement (L1332-1336). page.cleanup (L1361) follows the image loop. Added counter/cleanup do not prevent aggregate decoding of many individually allowed images on one page before the budget check.
Browser verification: UNVERIFIED. Bounded synthetic-loop harness failed in Node parsing with SyntaxError: Unexpected end of input before Chromium launch. No retry and no successful browser or allocation test claimed. Freebuff fix needed appended to fixes report.
Rubric 2 Security: FAIL. Other categories not rerun; prior evidence retained, Sync N/A.
Next blocker: pre-decode aggregate resource bound plus repaired QA harness and bounded runtime verification. Final signoff PENDING.
FAIL 1


## Step 6 TESTER / RE_VERIFY recheck (round 2) — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota).
Q5-1 / S2-2 remains Reopened (Med): getOperatorList L1310 and normalization L1327 precede decodedPixels enforcement L1332-1336; cleanup L1361 follows the loop. Aggregate allocation is not bounded before decoding.
Browser verification: Chromium launched successfully. Repaired temporary Node harness executed the actual source extraction loop with mocked PDF.js. Four 32x32 RGBA typed arrays allocated 16 KiB before a scaled 2048-pixel budget; 2 images kept, stop at 3072 counted pixels, cleanup observed. Temporary harness deleted. Prior SyntaxError blocker resolved. This tests bounded synthetic allocation/control flow, not a real PDF worker or the production 128 MP limit; no OOM test.
Rubric 2 Security: FAIL. Other categories not rerun; prior evidence retained. Sync N/A. No source changes.
Next blocker: enforce the aggregate resource bound before decoding, then verify with a safely bounded real PDF fixture. Final signoff PENDING.
FAIL 1


## Step 6 TESTER / RE_VERIFY recheck (round 3) — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota).

Q5-1 / S2-2 (Med): Fixed-by-acceptance (owner decision 2026-12-28). Confirmed the written reason, residual and follow-up in fixes round 3 and Fix Log 19; security recheck round 4 records Accepted. No source change.

Targeted extraction-block verification: maxImageSize: LIMITS.maxImagePixels (L1239), getOperatorList (L1310), running decodedPixels enforcement (L1332-1336), keptBytes enforcement (L1352), and page.cleanup() (L1361) remain. The 64 MP / 128 MP / 256 MB values rely on unchanged prior evidence. Worker decoding still precedes aggregate accounting. A crafted local user-chosen PDF can allocate many individually permitted images on one page before the counter stops further extraction. Owner acceptance closes the finding without claiming a pre-decode memory bound. The loop retains earlier completed images when stopped; no blanket guarantee that a stopped page produces zero images is established.

No runtime rerun for this acceptance-only pass. Round 2 records Chromium launch and repaired bounded synthetic harness success; no outstanding QA environment finding remains. No real-PDF stress or OOM test claimed. Other QA categories were not rerun. No source edits or network requests.

Follow-up: worker-side aggregate decode budget (shared/vendor change) or a PDF.js decode-size API. Next: Step 8 PR workflow; final signoff remains PENDING.
CLEAN
