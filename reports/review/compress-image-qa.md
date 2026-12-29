# Compress Image — Step 5 QA (`RE_VERIFY`, Antigravity (Gemini), 2026-12-26)
Scope: Playwright run on `compress-image.html` (HTTP + `file://`), gate log `reports/review/batch-03-gate.txt` (49/49 passed, EXIT 0), and verification of F1–F4.

## Rubric (Rows 1–7)
1. CSP/0-Net: PASS — exact P0 CSP; 0 external requests on HTTP and `file://` (only document + local `blob:`).
2. Security: PASS — S2-1/L3-1 (`DROP_MAX_TOTAL = 2000` shared `out.seen`) and S2-2/L3-2 (`MAX_RETAINED_OUTPUT_BYTES = 256 MB` in `onDone`) verified closed.
3. Big 5: PASS — invalid `.txt`, corrupt `.png`, valid 1x1 PNG, mixed valid+skipped, Clear all; 0 console/page errors.
4. A11y/Theme: PASS — `#themeBtn` toggles light/dark; Tab focuses skip link; no sideways scroll at 320/768/1280 px in either theme.
5. Size: PASS — 108,479 B raw / 30,269 B gzipped (`manifests/tools.json`, within 10 MB / 3 MB budget).
6. Sync: PASS — offline/local execution verified on `file://`.
7. Redesign (Design B): PASS — `body.tool.hue-img`, shell order, 2 closed footer panels, `[data-web-only]` hidden on `file://` (2/2).

## Findings & Fix Recheck
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| Q5-1 | Low | [SEC:add-files] L1419 / [SEC:run-queue] L1334 | Pre-ledger F1 (`R6`) claims skipped count and skipped file names stay visible in final status, but `addFiles` does not record names and `runAll()` overwrites `#statusMessage` with `MSG.doneStatus(done)`. | Record skipped count/names in `addFiles` and append them to the final status in `runAll()`. | Open |

- F2 (S2-1/L3-1, Med): Verified Fixed.
- F3 (S2-2/L3-2, Med): Verified Fixed.
- F4 (L3-3, Low): Accepted reason agreed (build tag table is doc-only).
- F1 (pre/R6, Low): Reopened as Q5-1.

Verdict: FAIL 1

## Step 6 QA Recheck (round 1, 2026-12-26)
- Q5-1 / R6 (Low, `[SEC:add-files]` / `[SEC:run-queue]`): Verified Fixed in Playwright. Adding 1 valid PNG + 4 `.txt` files finishes with `#statusMessage` = `"Converted 1 image locally. Nothing was uploaded. Skipped 4 files: alpha.txt, beta.txt, gamma.txt and 1 more."`; Clear resets `state.skipNote` so the next clean run shows only `"Converted 1 image locally. Nothing was uploaded."` (0 page errors).
CLEAN

## Step 6 TESTER / RE_VERIFY — round 2 (Antigravity (Gemini), 2026-12-26)
Scope: Full final-source QA verification reviewing the router-executed Step 4 gate rerun (`reports/review/batch-03-gate.txt`: 49/49 passed, GATE EXIT 0) and router-executed headless Chromium browser QA supplement (`reports/review/batch-03-browser-qa.txt`: 17/17 PASS for `compress-image`) together with earlier Step 5 / Step 6 round 1 checks. The browser runs were executed by the router (Freebuff Desktop) on the current `dist/compress-image.html` (`5ec2f53c96d37ec1bd5912d71a4750a1af5b59f4135a928786b030a12076eb12`, 109,881 B raw / 30,622 B gzip) and reviewed by Antigravity (not re-run here).

- 1 CSP/0-Net: PASS — exact P0 CSP; 0 outside/extra requests over HTTP and `file://`, 0 storage (`ls=0 ss=0 cookie=0`).
- 2 Security: PASS — Codex round 3 CLEAN (not a fixer); S2-1/L3-1, S2-2/L3-2, and Q5-1/R6 Fixed; L3-3 Accepted.
- 3 Big 5: PASS — empty file, wrong type, hostile name (`injectedImg=0 dialogs=0`), normal PNG (`Converted 2 images locally`), download (`qa-sample.webp` 900 B), 0 page/console errors.
- 4 A11y/Theme: PASS — first-Tab focus `a.skip#main`, theme `'light' -> 'dark' -> back`, no overflow at 320/768/1280 x light/dark; static contrast from earlier pass.
- 5 Size: PASS — 109,881 B raw / 30,622 B gzip (within 10 MB / 3 MB budget).
- 6 Sync: PASS — current dist SHA-256 `5ec2f53c96d37ec1bd5912d71a4750a1af5b59f4135a928786b030a12076eb12` matches `manifests/tools.json` and gate rebuild.
- 7 Redesign: PASS — Design B shell, saved `file://` copy hides web-only (`shown=0/2`), 0 pageerrors, theme toggle works.
CLEAN
