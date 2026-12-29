# Split PDF — Step 5 TESTER / RE_VERIFY — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Scope: targeted engine verification; gate log consulted (260 passed, exit 0); full suite not rerun.
Q5-1 | Med | [SEC:theme]+1044; [SEC:web-only]+1086 | Chromium launch returned spawn EPERM; required browser QA cannot be evidenced | Run in a browser-capable environment | Open
Rubric rows 1-7: 1 CSP/0-Net UNVERIFIED; 2 Security PASS (fixed findings only); 3 Big 5 UNVERIFIED; 4 A11y/Theme UNVERIFIED; 5 Size PASS; 6 Sync UNVERIFIED; 7 Redesign UNVERIFIED.
S2-1 Fixed confirmed: 40000 spaces+x rejected in <1 ms; 2000001-page expansion rejected; valid spaced ranges and dedup preserved.
S2-2 Fixed confirmed: simulated 140 MB outputs cross 256 MB on page 2, raise ExportTooBigError with clear message, never call zipSync.
S2-2 real small export: ZIP has qa_page-1.pdf, qa_page-3.pdf, qa_page-5.pdf, each with one page. Large shared-resource PDF stress not run.
Worked numbers: five-page input; 1 - 3 ,5 -> [1,2,3,5]; 1-3,3 -> [1,2,3]; [1,3,5] output reloads as three pages.
Engine edge inputs: empty header and invalid header false; valid header true; empty/zero/past-end/reversed/bad-token ranges rejected; password error mapped.
Big 5 UI: PENDING; engine examples do not establish picker/drop/error/focus behavior.
Request log: UNVERIFIED; no test network requests made; local browser never launched.
320/768/1280 theme, keyboard, contrast and sideways scroll: UNVERIFIED.
Design B: static band/workspace/keep structure observed; full visual check UNVERIFIED.
file:// fallback and data-web-only runtime hiding: PENDING (implementation observed statically).
Source size: 617284 B raw / 236643 B gzip, within 10 MB / 3 MB limits; source/dist sync UNVERIFIED.
L3-1 Accepted: generic split-error wording is Low; does not change output. L3-2 Accepted: quoted generic wording is cosmetic.
L3-3 Accepted: static event review retains prior selection on invalid text; export is blocked per reviewed controller evidence.
L3-4 Accepted: fresh document parsing and explicit caps justify retaining double parse; peak memory remains UNVERIFIED, not certified safe.
Anti-slop detector not run: unavailable locally; external package requests disallowed. No detector findings claimed.
Receipt: Step 3 FIXED 2 represented as OK (FIXED 2) to satisfy schema status grammar; ledger history preserved.
Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY — round 1 — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Q5-1: round 1 fixes state Open, no source change; no fixed QA block to retest.
Retried Chromium launch: browserType.launch: spawn EPERM; browser QA remains UNVERIFIED.
Fix #16: Reopened; no new page defect established. Big 5/fallback remain PENDING.
Receipt validation: `python -I scripts/validate_receipt.py reports/split-pdf.json` -> [OK].
Receipt copies ledger fix rows; historical Open maps to schema-valid Reopened; ledger unchanged.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 2 — 2026-12-27
Model: Codex (QA fallback; Antigravity quota)
Q5-1: round 2 fixes record Open, no source change; no fixed blocks to retest.
Chromium launch retried: browserType.launch: spawn EPERM. Browser evidence remains UNVERIFIED.
Fix #18: Reopened; Big 5/fallback PENDING; no new page defect established.
Receipt validation: `python -I scripts/validate_receipt.py reports/split-pdf.json` -> [OK].
Historical ledger Open statuses map to schema-valid Reopened in the receipt; ledger history preserved.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 3 — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Q5-1 Fixed (Fix #20): Chromium launches under updated execution permissions; no source changes.
Big 5: normal, empty, invalid, boundary and oversized/adversarial inputs exercised in browser; PASS.
Worked selection: 1 - 3 ,5 -> 4/5; dedup 1-3,3 -> 3/5; 1-5 -> 5/5; 0/6/reversed/hostile/40000-space input rejected.
Empty and invalid PDFs rejected; hostile filename displayed literally without injected elements.
320/768/1280 in light and dark: no horizontal overflow; keyboard Enter toggles theme; skip link focuses main; Escape clears selection.
Visible enabled text contrast minima: light 7.3826:1; dark 9.6280:1; no measured text pair below 4.5:1.
file:// fallback PASS: web-only controls hidden, local engine exports work. Request log: only file:///this repo/src/split-pdf.html; no runtime or CSP errors.
Selected 1/3/5 PDF reloads as 3 pages; ZIP reloads with 3 entries, each a one-page PDF.
Design B PASS: band/workspace/keep/footer, hue-text, ledger link, two closed panels, system fonts; computed shadows/gradients absent.
Rubric: CSP/0-Net PASS; Security UNVERIFIED; Big 5 PASS; A11y/Theme PASS; Size UNVERIFIED; Sync UNVERIFIED; Redesign PASS (scope-specific, prior checks not rerun).
Source/dist sync and real large-PDF peak-memory stress remain outside this recheck; no claims of verification.
Receipt validation: `python -I scripts/validate_receipt.py reports/split-pdf.json` -> [OK]. Historical Open statuses map to receipt Reopened; ledger rows preserved.
CLEAN
