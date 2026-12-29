# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-28
Static review: all 25 anchors match the build table; controller blocks and targeted vendor sink/default checks reviewed. No network requests or browser tests run.
P2 CSP at L25 matches the supplied profile. Controller has no network/storage, HTML-parser or eval sinks; file-derived labels use textContent, downloads/previews use generated blob URLs, ZIP entry names are generated, and deduplication keys have a fixed prefix.
PDF header/file-size checks, bounded min-size validation, linear range parsing, local worker setup and memory-only password handling reviewed. Optional JPEG 2000/JBIG2 decoders remain unavailable as documented.

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:extract] L1232-1237, L1301; [SEC:decode-pixels] L413; vendor L1519/L1544 | The 64 MP check runs after getOperatorList has decoded images. getDocument omits maxImageSize, whose vendor default is -1 (unlimited), so a small compressed PDF can force oversized worker allocations before the guard. | Pass maxImageSize: LIMITS.maxImagePixels to getDocument so the worker rejects oversized images before decoding; verify with an oversized compressed image PDF. | Open |
| S2-2 | Med | [SEC:extract] L1339; [SEC:export] L1107-1113; [SEC:zip] L671 | Up to 500 images of up to 64 MP are retained without a total pixel/encoded-byte budget. ZIP materializes every blob, allocates a contiguous archive and creates another Blob; a PDF within 150 MB can exhaust browser memory, and ZIP32 sizes can overflow beyond 4 GiB. | Add cumulative decoded-pixel and retained-byte budgets, release page resources, and reject ZIP sizes above a conservative memory/ZIP32 limit before reading blobs or allocating the archive. | Open |

Validation: static control-flow/default inspection only; resource exhaustion was not executed. Fixes: none.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-28
Scope: Step 3 diff, fixes tail, and current S2-1/S2-2 constants/getDocument/extraction blocks only. No Step 6 repair appears in the fixes tail; receipt-only validation is inapplicable.
| ID | Severity | Where | Recheck | Status |
|---|---|---|---|---|
| S2-1 | Med | [SEC:extract] L1236-1242 | maxImageSize: LIMITS.maxImagePixels remains configured before worker parsing. | Fixed |
| S2-2 / Q5-1 | Med | [SEC:constants] L275-276; [SEC:extract] L1308, L1344-1358 | Only encoded blobs have a cumulative cap, checked after getOperatorList and encoding. No cumulative decoded-resource budget or page cleanup is present; Step 5 reopening remains unresolved. Add resource bounds before decoding and release page resources. | Reopened |
Validation: targeted static inspection only; no browser/OOM tests or network requests. Source unchanged. One unresolved Medium finding (Q5-1 aliases S2-2).
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-28
Scope: S2-2 / Q5-1 only; diff-r1, latest Step 6 fixes tail and current extraction block. Pixel counter and page cleanup confirmed.
| ID | Severity | Where | Recheck | Status |
|---|---|---|---|---|
| S2-2 / Q5-1 | Med | [SEC:extract] L1310, L1327-1336, L1361 | getOperatorList decodes page images before the cumulative counter; normalizeImageData also precedes it. Cleanup happens afterward. Many individually permitted images on one page can exhaust memory before either guard; the claimed one-page overshoot has no aggregate bound. Enforce the budget before decoding. | Reopened |
Validation: static control-flow review only; no PDF stress fixture or OOM executed. The counter limits later processing, not the initial page decode. Existing encoded-byte cap and cleanup are partial mitigations. Receipt-only condition is inapplicable. Source unchanged.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-28
Scope: S2-2 / Q5-1; requested diff and latest Step 6 round 2 fixes tail. Fixer records no source edit; unchanged source not reread.
| ID | Severity | Where | Recheck | Status |
|---|---|---|---|---|
| S2-2 / Q5-1 | Med | [SEC:extract] L1310, L1327-1336, L1361 | Latest fixer leaves the pre-decode aggregate limit unresolved. Prior control-flow evidence still applies; per-image limit, post-decode counter and later cleanup do not bound one page's aggregate decoding. No documented acceptance or successful runtime verification is recorded. | Reopened |
Validation: documentary recheck against prior round 2 evidence only. No new browser test or source read; reported QA harness parse failure remains unverified. Receipt-only condition does not apply. Fixes: none.
Next: pre-decode aggregate bound or documented owner acceptance with reason/date; repair QA harness and verify any repair before another recheck.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 4 — Codex — 2026-12-28
Scope: owner acceptance in fixes round 3 and Fix Log 19; targeted extraction guard search only. No source changes or new runtime tests.
| ID | Severity | Where | Recheck | Status |
|---|---|---|---|---|
| S2-2 / Q5-1 | Med | [SEC:extract] L1239, L1332-1336, L1352, L1361 | Verified owner acceptance dated 2026-12-28: PDF.js decodes page images before application accounting without a page-API aggregate pre-decode hook. Worker image-size option, cumulative pixel/encoded-byte checks and page cleanup remain. Crafted local PDFs can still allocate excessive memory before accounting; owner accepts this residual. | Accepted |
Validation: acceptance records agree; guard references confirmed. Existing 64 MP / 128 MP / 256 MB constants rely on unchanged prior evidence. Receipt-only condition inapplicable. QA harness resolution recorded in latest fixes tail; no runtime rerun here.
No open security findings. Follow-up: worker-side aggregate decode budget or PDF.js decode-size API. QA recheck round 3 and final signoff remain separate.
CLEAN
