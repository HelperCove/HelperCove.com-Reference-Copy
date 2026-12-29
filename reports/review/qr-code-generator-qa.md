# qr-code-generator — Step 5 QA (`TESTER` / `RE_VERIFY`, `Antigravity (Gemini)`, `2026-12-27`)

- Scope: `src/qr-code-generator.html` (file:// Playwright Chromium run) + `reports/review/batch-15-gate.txt` (186/186 pass, `qr-code-generator` OK, `69,143 B` raw / `19,970 B` gzip, `sha256` `174e2a63863d...`).
- Fixes verified:
  - `L3-1` (Low, Fixed): `MAX_TEXT_CHARS` (8000) wired to `textInput.maxLength` at start-up; confirmed `8000` in browser.
  - `L3-2` (Low, Accepted): Escape clears active form and refocuses (`Cleared.`); matches template shortcut, no storage; agreed.
  - `S2-1` (Low, Fixed): `MAX_WIFI_CHARS` (512) and `MAX_SVG_SCALE` (32) in `[SEC:constants]`; `svgFor` clamps with `MAX_SVG_SCALE`; SSID/password `maxLength` confirmed `512` in browser.
- Big 5 & worked numbers:
  - Empty & whitespace-only -> prompt visible, PNG/SVG disabled.
  - `https://example.com/hello` -> Version 2, 25×25 modules, 25 bytes, ECC M, 759×759 pure black/white canvas (28.7% black), `qr-code.png` & `qr-code.svg` (XML prolog, no user text).
  - `héllo ✓ 😀` -> Version 1, 15 bytes.
  - Over-capacity: 3000 ASCII @ M -> error naming 3000 bytes / 2331 limit, downloads disabled; 2400 @ L -> Version 36 (161×161) enabled; 2400 @ H -> refused (1273 limit).
  - Wi-Fi `Home;Net` / `p:a"ss` WPA -> 35 bytes, `wifi-qr-code.png`; `nopass` -> 27 bytes, password disabled.
- Network, Theme, Keyboard, Design B:
  - 0 external requests, 0 console/page errors, 0 storage entries.
  - Theme toggles light/dark; 0 horizontal overflow at 320/768/1280 px (`scrollWidth === clientWidth`).
  - Body `tool hue-text`; `.keep` hidden and brand link has no `href` on `file://`; 2 closed footer `<details>`.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync N/A · Redesign PASS.
- New findings: none.

Verdict: CLEAN
