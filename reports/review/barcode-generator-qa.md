# barcode-generator — Step 5 QA report (Antigravity (Gemini), 2026-12-27)

Scope: Playwright verification of `src/barcode-generator.html` from `file://` (Big 5 inputs, request log, theme/keyboard at 320/768/1280 px, Design B check, worked numbers across all 6 formats) + review of Steps 1-4 reports and `batch-13-gate.txt`.

## Verification of prior findings
- S2-1 (Med, Fixed): Confirmed closed. 27,499-char / 2,500-line batch input is cut before splitting, capped at 500 rows, and reports truncation in `#batchMsg` without UI freeze.
- L3-1, L3-2, L3-3 (Low, Accepted): Agreed with stated reasons.

## Rubric (rows 1-7)
- CSP/0-Net: PASS (P0 CSP present; 0 network requests, 0 console/page errors, 0 storage/cookies on `file://`; gate OK).
- Security: PASS (XSS payload in Code 128 stays inert text; S2-1 closed).
- Big 5: FAIL (empty, invalid, XSS, huge >20k batch, Escape reset all pass; EAN-13/EAN-8/UPC-A/Code 128/Code 39 worked numbers pass; ITF-14 check digit fails — see Q5-1).
- A11y/Theme: PASS (light/dark toggle works; Escape resets; no sideways scroll at 320/768/1280 px in both themes).
- Size: PASS (63,571 B raw / 19,136 B gzip per `manifests/tools.json`, within budget).
- Sync: N/A (plain P0, no AI twin).
- Redesign: PASS (`hue-text` on body, `.keep` present, `[data-web-only]` hidden on `file://`, 2 closed footer `<details>` panels).

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Q5-1 | High | `[SEC:checksum]` L572 | `checkDigitItf14` uses weights `[1, 3]` instead of `[3, 1]` for 13 data digits (GS1 GTIN-14 requires rightmost data digit weight 3; `0001234560001` yields check digit `0` instead of `2`). | Change `mod10Check(d13, [1, 3])` to `mod10Check(d13, [3, 1])` and update JSDoc EDGE comment. | Open |

Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY Recheck (Round 1, 2026-12-27)
- Q5-1 (High, `[SEC:checksum]` L573): Verified Fixed in Playwright on `src/barcode-generator.html`: ITF-14 `0001234560001` -> `00012345600012` (check digit 2 added), `00012345600012` accepted, `00012345600010` rejected (expects 2), and EAN-13 `590123412345` -> `5901234123457` unchanged. Big 5: PASS.
CLEAN
