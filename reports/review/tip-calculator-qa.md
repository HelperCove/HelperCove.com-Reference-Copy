# Tip Calculator QA (Step 5 TESTER / RE_VERIFY) — Antigravity (Gemini), 2026-12-26
Scope: `src/tip-calculator.html` in headless Chromium (`file://`), gate log `reports/review/batch-05-gate.txt`, prior build/security/lead/fixes reports.

## Checks Run
- **Request log / CSP (P0):** 0 external requests on load and interaction; 0 console/page errors. Gate log passed all 59 tests (`GATE EXIT 0`).
- **file:// (L3-1 re-verify):** Confirmed `[data-web-only]` (2 elements) hidden (`hidden=true`, `display:none`); `.brand` and `a[data-category]` have no `href`; calculator runs normally.
- **Worked numbers:** $100 / $0 tax / 18% / 1p -> tip $18.00, total $118.00; $100 / $10 tax / 20% preset / 2p -> base $90.00, tip $18.00, total $118.00, each $59.00; $100 / $0 tax / 15% preset / 3p / round total -> $39.00 each, collected $117.00, extra $2.00.
- **Big 5 inputs:** Empty bill, negative bill (-50), tax > bill (50 > 40), over-limit (1000000001) all show validation message and clear summary; max valid ($1e9, 100%, 100p) computes cleanly with >50% tip notice; `Escape` resets inputs.
- **Responsive / Theme / A11y:** No horizontal overflow at 320, 768, 1280 px in light and dark themes; theme toggle works; body contrast 18.88:1 (light) / 18.73:1 (dark).
- **Design B ("Signs"):** `hue-money` on body, shell order (band > main > keep > footer), ledger link + 2 closed `<details>` panels.

## Prior Findings Re-verification
- `L3-1` (High): Confirmed Fixed (`file://` hides `[data-web-only]` and strips brand/category `href`).
- `L3-2` (Low), `L3-3` (Low), `S2-1` (Low): Confirmed Accepted; stated reasons agreed.
- New findings: none.

## Rubric (Rows 1–7)
CSP/0-Net: PASS | Security: PASS | Big 5: PASS | A11y/Theme: PASS | Size: PASS | Sync: PASS | Redesign: PASS

Verdict: CLEAN
