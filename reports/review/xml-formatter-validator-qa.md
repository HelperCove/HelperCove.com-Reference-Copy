# xml-formatter-validator — Step 5 QA (RE_VERIFY) — Antigravity (Gemini) — 2026-12-26

- Target: `src/xml-formatter-validator.html` (file:// Playwright Chromium) + `reports/review/batch-12-gate.txt` (156/156 passed, GATE EXIT 0, `sha256_dist` `ccc37798f15f66c2521d1378655c80b54ba9b60fb8d71c13502314b576f92e84`).
- Fixes verified:
  - `S2-2 / L3-1 / L3-2` (Fixed): duplicate `__proto__` attribute rejected (`Line 1: Duplicate attribute "__proto__" on <root>.`, `aria-invalid="true"`); `__proto__` root/child keys preserved in JSON output.
  - `S2-1 / L3-3` (Fixed): 5,000 nested `<a>` elements (35,000 chars) return `tooDeep` error in format, minify, and JSON with `aria-invalid="true"` and 0 page errors.
  - `S2-1 (output size)` (Accepted): agreed; input cap (2,000,000 chars) and `tooDeep` guard bound output without crashing.
  - `S2-3 / L3-4` (Accepted): agreed; Low finding, full anchor table recorded in `reports/review/xml-formatter-validator-fixes.md`.
- Big 5 & worked numbers: empty/whitespace graceful; sample format (305→306 chars, 7 elements, 5 attrs), minify (204 chars), validate, JSON (`@` prefix, 315 chars); XXE entity rejected; XSS stays text; mismatched tag reports Line 3; 2,000,007-char input rejected with over-limit error.
- Network / CSP: 0 non-file requests, 0 console errors, 0 page errors, `connect-src 'none'` P0 meta present.
- A11y / Theme / Keyboard / Design B: `body.tool.hue-text`, skip link, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`; Escape ignored inside input and clears outside; light/dark theme toggle works with no sideways scroll at 320/768/1280 px.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (44,460 B raw / 13,885 B gzip) · Sync N/A · Redesign PASS.
- Findings: none.

Verdict: CLEAN
