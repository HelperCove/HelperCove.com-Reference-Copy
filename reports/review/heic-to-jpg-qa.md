# QA report — heic-to-jpg (batch-24, Step 5 TESTER / RE_VERIFY)
Date: 2026-12-27 · Model: Antigravity (Gemini) · Target: `src/heic-to-jpg.html` (`file://`) + `reports/review/batch-24-gate.txt`

## Rubric (rows 1-7)
1. CSP/0-Net: PASS — exact P0 CSP (`connect-src 'none'`), 0 external requests, 0 CSP violations, 0 console/page errors, 0 localStorage/sessionStorage.
2. Security: FAIL — S2-1 (High, residual: first frame still decodes before `MAX_PIXELS` check) and S2-2 (Med: no vendor handle/context release) remain Open for Step 6.
3. Big 5: PASS — corrupt `.heic` -> `Unsupported/corrupt HEIC file`; `.txt` skipped with notice; XSS filename `<img src=x onerror=window.__xss=1>.heic` rendered as text (`__xss=0`); Clear All -> 0 rows; 62-file batch capped at 60 with notice. (No `.heic` fixtures in repo to re-run real decode worked numbers.)
4. A11y/Theme: PASS — light/dark theme toggle works; keyboard Tab focuses `#dropzone`; no sideways scroll at 320/768/1280 px.
5. Size: PASS — `1,403,197 B` raw / `361,126 B` gzip (budget `<= 10 MB / <= 3 MB`).
6. Sync: PASS — `reports/review/batch-24-gate.txt` 260/260 passed, `GATE EXIT 0`.
7. Redesign: PASS — Design B shell (`body.tool.hue-text`, 1 H1, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, no overflow at 320/768/1280 px).

## Findings & Verification
- L3-1 (Low): Accepted reason agreed (build report omits `[SEC:events-quality]` at line 1293; anchor is unique and reviewed).
- S2-1 (High, residual): Open — needs Step 6 vendor line 307 metadata-only size read before decode.
- S2-2 (Med): Open — needs Step 6 vendor line 307 handle/context release API.
- New Q5 findings: none.

Verdict: FAIL 2


## Step 6 TESTER / RE_VERIFY — round 1 — 2026-12-27

Reviewer: `Codex (QA fallback; Antigravity quota)`.

- **S2-1 — High — Reopened:** Extracted-function Node VM test confirms a 6000 x 6000 ispe rejects before decoder construction. A buffer without ispe still reaches the eager pixel getter before the 25 MP rejection. The raw byte scan does not establish authoritative dimensions or fail closed on missing/inconsistent metadata; S2-1 cannot be closed. This isolated control-flow test does not claim a demonstrated real-file exploit.
- **S2-2 — Med — Fixed:** Instrumented success, empty frames, invalid frame, decode exception, null display and display exception paths release context; existing image handles are released first. The actual vendor free method releases once and clears its pointer when invoked twice. All assertions passed.
- **Limits:** Named HEIC fixtures are absent; no native real-file regression test, browser run or gate rerun. Scope was only the changed decode/vendor blocks. Other rubric categories were not reverified.
- **Receipt:** Updated current QA signer, Step 6 result and finding history. `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned `[OK]` (exit 0). Step 7 remains pending; final sign-off remains PENDING.

FAIL 1


## Step 6 TESTER / RE_VERIFY — round 2 — 2026-12-27

Reviewer: `Codex (QA fallback; Antigravity quota)`.

- **S2-1 — High — Reopened:** The round 2 guard fixes missing-ispe acceptance. Node VM checks confirm missing, zero-dimension, wrong-size and truncated ispe data reject decodeError before constructing the decoder. Oversized metadata, including a small box followed by an oversized box, rejects tooManyPixels before construction. Small metadata/small decoded image succeeds.
- **Residual:** A small decoy ispe is sufficient to pass the scan. With the mock decoder reporting 6000 x 6000 pixels, eager pixel getters run before tooManyPixels rejection. This confirms the residual documented by the fixer: metadata is not authoritative for the decoded item. It is a control-flow reproduction, not a real-file exploit demonstration. S2-1 remains open.
- **Scope and evidence:** Eight targeted cases passed against the extracted decodeHeic function. S2-2 and other unchanged blocks were not re-read or re-tested; round 1 results stand. No native real-file regression test, browser or gate rerun this pass. Step 7 remains pending.
- **Receipt:** Round 2 finding history, Step 6 result and fallback QA signer updated. `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned `[OK]` (exit 0). Final sign-off remains PENDING.

FAIL 1


## Step 6 TESTER / RE_VERIFY — round 3 — 2026-12-28

Reviewer: `Codex (QA fallback; Antigravity quota)`.

- **S2-1 — High — Reopened (residual):** Round 3 explicitly contains no code change and acknowledges the decoy/inconsistent-ispe path still reaches eager pixel decoding before the cap. No fixed block is newly available to verify. Round 2 isolated mock evidence stands; no real-file exploit is claimed.
- **Acceptance status:** ACCEPTED-PENDING-LEAD is pending disposition. The round 3 notes leave the finding Open for a lead decision, so QA does not mark it Accepted or Fixed.
- **Scope:** Unchanged source and S2-2 were not re-read or re-tested. S2-2 remains Fixed from round 1. No new native fixture tests, browser or gate run. Step 7 and final sign-off remain pending.
- **Receipt:** `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned `[OK]` (exit 0) before and after updates. Round 3 status/history and the fallback QA signer were updated. Schema validity does not close S2-1.

FAIL 1


## Step 6 TESTER / RE_VERIFY — round 4 — 2026-12-28

Reviewer: `Codex (QA fallback; Antigravity quota)`.

- **S2-1 — High — Reopened (residual):** Round 4 contains no code change and explicitly leaves the decoy/inconsistent-ispe residual Open. No new fixed block can be verified. Round 2 mock evidence is carried forward; no real-file exploit is claimed. Recommended lead acceptance has not become an acceptance decision.
- **Scope:** Unchanged source and other findings were not re-read or re-tested. S2-2 remains Fixed from round 1. No new source tests, native real-file tests, browser or gate run. A lead decision or verified mitigation is required before S2-1 can close; Step 7 and final sign-off remain pending.
- **Receipt:** Updated round 4 history, Step 6 result and fallback QA signer. `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned `[OK]` (exit 0). Schema validity does not resolve the security finding.

FAIL 1


## Step 6 TESTER / RE_VERIFY — round 5 — 2026-12-28

Reviewer: `Codex (QA fallback; Antigravity quota)`.

- **S2-1 — High — Accepted:** Verified owner decision (Dave, 2026-12-28) in the round 5 fixes notes and Fix Log #15, expressly confirmed by this QA request. The reason records eager decoder dimension getters, lack of a metadata-only API in this build and the historical fixer's inability to safely build/test a parser. This QA session is unrestricted. Acceptance retains the crafted-file pre-cap allocation risk; it does not claim that risk is fixed.
- **Guards verified by read-back:** decodeHeic rejects missing valid ispe metadata and oversized scanned dimensions before decoder construction; MAX_PIXELS is 25000000. The post-decode cap rejects and releases before ImageData/output allocation. release() frees handles then context and remains present on the decode outcomes. The scan is not authoritative for coded dimensions; that residual is accepted. Vendor follow-up remains a pre-pixel-decode size API or decoder size limit.
- **Other findings and scope:** S2-2 remains Fixed from round 1 and L3-1 remains Accepted. No unresolved rechecked findings remain. Prior runtime evidence stands; no new browser, native fixture or gate run for this unchanged-source acceptance check. No prior Chromium spawn EPERM failure occurred in this QA sequence. Local-file/no-network rationale is retained from the acceptance, not freshly runtime-verified. Step 7 and final sign-off remain pending.
- **Receipt:** Counts are 3 total, 1 Fixed, 2 Accepted; latest finding statuses match. Round 5 history, Step 6 CLEAN result and fallback QA signer updated. `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned `[OK]` (exit 0).

CLEAN
