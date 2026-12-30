# QA report — sod-calculator (batch-28, Step 5, RE_VERIFY)
Date: 2026-12-29 | Model: Antigravity (Gemini) | Spec: `C:\WEBSITES\_team\specs\build\sod-calculator.md`

## Checks run
- Spec test cases 1-10 (Chromium, `file://`): all 10 PASS (Imperial rect/circle, Metric rect, waste 0/5/10%, optional price $513.50, epsilon ceil 30 exact).
- Big 5 inputs & security fixes: empty, negative, over-limit (2001 ft), 40k+`x` input (S2-1: `MAX_INPUT_CHARS = 40` + linear regex), and `10^308` price (S2-2: `!Number.isFinite(cost)` -> `MSG.priceHuge`) all reject cleanly with `#result-body` hidden and `aria-invalid="true"`.
- Accepted findings: L3-1 (Escape resets from anywhere) and L3-2 (field-name wording) confirmed acceptable.
- Network/CSP: 0 non-file requests, 0 console/page errors; P0 CSP (`connect-src 'none'`); `batch-28-gate.txt` exit 0.
- Design B & A11y/Theme: `hue-home` body class, `.keep`, 2 closed footer `<details>`, 3 closed FAQs, `[data-web-only]` hidden on `file://`, theme toggle works, Escape resets, no sideways scroll at 320/768/1280 px.
- SEO & Sync: title and meta description match spec; `python -I scripts/build_and_stamp.py --verify` OK; `sha256_dist` matches `manifests/tools.json` (`4ac65b0639b2...`); raw 32,760 B / gzip 10,161 B.

## Rubric (1-7)
1. CSP/0-Net: PASS
2. Security: PASS
3. Big 5: PASS
4. A11y/Theme: PASS
5. Size: PASS
6. Sync: PASS
7. Redesign: PASS

## Findings
None.
Verdict: CLEAN
