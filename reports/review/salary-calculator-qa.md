# QA report — salary-calculator (batch-08, Step 5 TESTER / RE_VERIFY), Antigravity (Gemini), 2026-12-26
Target: `src/salary-calculator.html` (file:// in headless Chromium, Playwright); gate log `reports/review/batch-08-gate.txt` (74/74 passed, `salary-calculator.html` OK, `csp_verified: true`).

## Re-verification of Step 2 & Step 3 findings
- S2-1 (Med, Fixed): Confirmed closed. Offer A $75,000 gross / $10,000 pre-tax (bracket single) -> taxes $11,357.50 (fed $5,620.00 + FICA $5,737.50), net $53,642.50 ($4,470.21/mo).
- S2-2 (Med, Fixed): Confirmed closed. Same offer in effective 15% mode -> taxes $15,487.50 (fed $9,750.00 + FICA $5,737.50), net $49,512.50 ($4,126.04/mo).
- S2-3, S2-4, L3-1, L3-2 (Low, Accepted): Agreed with stated reasons; no new Q5 findings.

## Checks run
- Worked numbers: defaults ($60,000 single -> gross $60,000.00, fed $5,020.00, FICA $4,590.00, net $50,390.00 / $4,199.17 / $1,938.08 / $24.23); hourly $30 -> annual $62,400.00; Escape resets to $60,000.
- Big 5 bad inputs (`""`, `"-5000"`, `"99999999999999999999"`, `"💰€¥"`, `"<img src=x onerror=alert(1)>"`): all 5 show clear text error, `—` net, 0 NaN/Infinity, 0 XSS execution.
- Request log & storage: 0 external network requests, 0 console/page errors, 0 localStorage/sessionStorage items.
- Design B & A11y/Theme: `body.hue-money`, skip link, `#themeBtn` toggles light/dark, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, 0 horizontal overflow at 320/768/1280 px.

## Rubric (rows 1-7)
1. CSP/0-Net: PASS | 2. Security: PASS | 3. Big 5: PASS | 4. A11y/Theme: PASS | 5. Size: PASS (59,543 B raw / 16,408 B gzip) | 6. Sync: N/A (P0) | 7. Redesign: PASS

Verdict: CLEAN
