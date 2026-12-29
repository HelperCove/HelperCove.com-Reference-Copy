# QA report — url-encoder-decoder (batch-10 Step 5 TESTER / RE_VERIFY), Antigravity (Gemini), 2026-12-26

Checked: `src/url-encoder-decoder.html` in headless Chromium (`file://`) + `reports/review/batch-10-gate.txt` (84/84 passed, GATE EXIT 0).

- Big 5 & worked numbers: PASS — empty state shows 0-char status with Copy/Swap/Download disabled; example chip (`https://example.com/a b?x=1&y=é#h z`) encodes/decodes accurately across Full URL, Component, and Form (round-trip via Swap); malformed `%E2%9C` and `%ZZ` trigger `role="alert"` and clear output; 1,000,001 chars rejected with alert; 900,000 spaces (2,700,000 encoded chars) accepted.
- S2-1 fix verified: PASS — downloading the 2,700,000-char result produces `helpercove-url-encoder-decoder.txt` of exact length 2,000,000 chars including `\n[output cut at 2,000,000 characters]\n`.
- Accepted findings: L3-1 (sync revoke works in Chromium), L3-2 (Escape clears by design), L3-3 (fallback copy focus is cosmetic) — all reasons agreed.
- Request log & CSP: PASS — 1 request (`file://` page only), 0 external requests, 0 console/page errors; gate verified P0 CSP and `sha256_dist`.
- A11y / Theme / Layout: PASS — 0 sideways scroll at 320/768/1280 px in light and dark themes; theme toggle and Escape work; contrast >= 16.48:1 (light) and >= 17.14:1 (dark) across body, h1, labels, inputs, buttons, status.
- Design B: PASS — `body.tool.hue-text`, header/main/`.keep`/footer with 2 closed `<details>`, `[data-web-only]` hidden on `file://`.
- Size & Sync: Size PASS (`27,278 B` raw / `8,831 B` gzip); Sync N/A (no shared files).

Findings: none.
Verdict: CLEAN
