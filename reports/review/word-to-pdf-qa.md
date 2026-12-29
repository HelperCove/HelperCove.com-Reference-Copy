# word-to-pdf — Step 5 TESTER / RE_VERIFY — Codex — 2026-12-26

Scope: named brief/reports, ledger, source + shared ZIP/PDF code, manifest and built page; full suite not rerun (gate log: 49 tests, exit 0). Runtime limit: Chromium launch failed with spawn EPERM in Node REPL and shell; no live page/request log, browser input, keyboard, theme or viewport result is claimed.
Big 5: UNVERIFIED (browser blocked); big_5_tests=PENDING. P0 fallback: N/A.
Checks run: 11 targeted Node checks of production core; parser cases use fixture DOM objects, bypassing browser XML parsing. No network requests made by QA.
Fixed rechecks: S2-1/L3-2 prototype keys __proto__/constructor isolated; S2-2/L3-1 rejects 65 columns, 20,001 rows and >20,000 cells; 64-column image widths >=1 pt. Fixed rechecks: S2-3 handles 100 nested sdt controls without overflow; L3-3/L3-4 notes match guards; reduced page-cap probe throws toomanypages.
Accepted L3-5 retained: oversized rows can clip; complex table layout is a documented limitation and pagination requires a wider change.
Accepted L3-6 retained as scoped deferral only: feature restoration is outside this fix pass; F1/R3 and F2/R7 historical Fixed claims remain UNVERIFIED and are superseded by Reopened rows.
F1 probe: inherited style numbering produces an ordinary paragraph without a marker. F2 probe: gridSpan=2 produces equal-width rectangles and a merged-cells warning.

| Row | Rubric | Result | Evidence |
| --- | --- | --- | --- |
| 1 | CSP / 0-Net | UNVERIFIED | Exact P0 and no network/storage/HTML sinks statically; browser request log unavailable. |
| 2 | Security | FAIL | Confirmed fixes above; S2-4 acceptance rejected as Q5-1. |
| 3 | Big 5 | UNVERIFIED | No browser input/UI run. |
| 4 | A11y / Theme | UNVERIFIED | Keyboard, theme button and 320/768/1280 light/dark rendering blocked; principal token pairs >=7.28:1 statically. |
| 5 | Size | PASS | Read built artifact: 437,116 B raw / 204,512 B Node gzip, within budgets (manifest gzip 206,091 B). |
| 6 | Sync | UNVERIFIED | Manifest/stamp digest matches and repaired blocks occur in dist; F1/F2 historical behavior claims not verified. |
| 7 | Redesign | FAIL | Band/workspace/keep/prose, hue-pdf and two closed footer panels present; required ledger link absent. |

Q5-1 | Med | [SEC:wrap-runs] L1283-1395 | S2-4 Reopened: 400,000 words (2 MB text) exceed a 1,000 ms VM deadline before the first generator yield; 16 MB/page caps do not bound synchronous wrapping. Fix: bound lines/ops or yield within wrapping, preserving Cancel.
Q5-2 | Med | Zone 2 footer L358-369 (no SEC anchor) | Required Design B ledger link is missing. Fix: add the page audit link to the footer.
Design B limits: saved file:// execution and sideways scrolling unverified; static CSS has no gradients/shadows/webfonts. Anti-slop detector unavailable offline (ENOTCACHED); no detector verdict claimed.
Next: Step 6 fixes Q5-1/Q5-2; Step 7 reruns targeted checks with a working browser, including Big 5, request log, keyboard/themes/widths and saved copy.
Verdict: FAIL 2

## Step 6 TESTER / RE_VERIFY — round 1 — Codex — 2026-12-26

Scope: Q5-1/S2-4 work-cap and Q5-2 footer-link fixed blocks only; 14 targeted production-core/static checks passed. No source edits or full-suite rerun.

- Q5-1 Fixed: original 2 MB / 400000-word input and 2M unbroken characters return toobig (~3146/3489 ms in Node VM); message stays "This paragraph is too large to lay out safely."
- Boundaries: 150000 words accepted, 150001 rejected; 149999 unbroken characters accepted, 150000 rejected (word + character units). Budget spans runs and resets between paragraphs; normal 5000-word document succeeds (7 pages).
- Q5-2 Fixed: canonical GitHub ledger URL, noopener noreferrer, data-web-only wrapper and two closed panels verified. Production hideWebOnly with DOM stubs retains the wrapper on https and hides it on file; no remote URL request made.

Limitations: no browser input, request log, theme/keyboard/viewport or saved-file rendering run; prior UNVERIFIED checks remain outstanding. Multi-second synchronous preprocessing persists; the cap proves bounded work, not browser responsiveness.
Distribution rebuild remains required; historical R3/R7 claims remain UNVERIFIED. This CLEAN verdict covers only the two fixed source blocks; final_signoff stays PENDING.
CLEAN

## Step 6 TESTER / RE_VERIFY — round 2 — Codex — 2026-12-26

Scope: Q5-1/S2-4 and Q5-2 fixed blocks; router browser supplement explicitly supplied for closing runtime rows. Codex did not rerun the full suite or browser tests.

- Q5-1 Fixed: current source/dist wrapping blocks match; fresh production-core Node probes reject 2 MB/400000 words and 2M unbroken characters with toobig (~3064/3457 ms). Normal 5000-word paragraph succeeds (~70 ms, 7 pages). Bounded work is verified; multi-second preprocessing remains.
- Q5-2 Fixed: canonical ledger link, data-web-only wrapper and two closed footer panels are present in current dist. Router saved copy hides all 3 web-only elements. New Fix Log rows F29/F30 are current for these findings.
- Router evidence (16 word-to-pdf records in reports/review/batch-02-browser-qa.txt, also in batch-02-gate.txt): outside=0, own-extra=0; storage writes ls/ss/cookie=0; page and console errors=0 before/after conversion. Request-log and runtime error/storage gaps are closed.
- Big 5 PASS for supplied fixtures: empty file gets a message, wrong type gets a message with action disabled, hostile filename causes no injected image/dialog, normal file is accepted, and conversion downloads helpercove-word-to-pdf-20261226-0553.pdf (858 bytes). Oversize and other unlisted fixtures are not inferred.
- Theme/keyboard/overflow PASS for logged coverage: light to dark and back, first Tab reaches skip link, no overflow at 320/768/1280 in light/dark. Saved file:// PASS: pageerrors=0, web-only shown=0/3, HTTP requests=0, theme toggle works. No broader keyboard/a11y audit claimed.

Rubric rows 1-7: CSP/0-Net PASS; Security PASS (rechecked bound); Big 5 PASS; A11y/Theme PASS (logged coverage); Size PASS; Sync PASS (fixed blocks and current artifact); Redesign PASS (fixed footer and runtime shell checks). Previous runtime UNVERIFIED rows are superseded by this evidence.
Current sha256_dist: f26aeeb2aeb9bedac28dd4b797be8eaf092cb2fb3fb56c017e80f6dfef4dbdd1 (manifests/tools.json, dist stamp and independently recomputed normalized digest agree). Gate: current build, 49 tests, exit 0; no suite rerun.
Historical R3/R7 remain UNVERIFIED under L3-6; this recheck does not restore those features. Next: Step 8 PR review, then owner-run Step 9; final_signoff remains PENDING.
CLEAN
