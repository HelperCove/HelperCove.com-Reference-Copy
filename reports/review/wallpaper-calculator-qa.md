# QA review — wallpaper-calculator (Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-29)

- **Scope:** spec `wallpaper-calculator.md`, build/lead/fixes/security reports, `batch-28-gate.txt`, `build_and_stamp.py --verify`, Chromium headless `file://` run (44/44 passed).
- **Rubric:** CSP/0-Net `PASS` · Security `PASS` · Big 5 `PASS` · A11y/Theme `PASS` · Size `PASS` (28,635 B raw / 9,517 B gzip) · Sync `PASS` (`--verify` OK, canonical sha256 `a1e79831d1e1...`) · Redesign `PASS`.
- **Spec & worked numbers:** Test cases 1–10 all match (imperial/metric defaults, repeat 10 in / 30 cm, price $35 → $210.00, roll shorter than drop 144 in error, 0 / −1 field errors). Hint line, SEO title/meta description, and 3 FAQs match spec.
- **Fixes verified:**
  - `S2-1 / L3-1` (Med): 10.075 ft × 1 ft displays `10.08 ft²` (half-up). Confirmed Fixed.
  - `S2-2 / L3-2` (Med): price `1e308` and `1e306` return error, no `Infinity`/`∞`. Confirmed Fixed.
  - `S2-3 / L3-2` (Med): repeat `0.000…1` (308 zeros) returns error, no `∞ in`. Confirmed Fixed.
  - `S2-4` (Low): unit-switch status text renders from `MSG`. Confirmed Fixed.
  - `L3-3` (Low): Accepted (no issue in `MSG` block); agreed.
- **Big 5 & UX:** empty, 100-digit huge, negative, text, unicode `٤٠`, emoji `🧱`, `Infinity` all blocked cleanly; Enter/Escape keyboard and theme toggle work; no sideways scroll at 320/768/1280 px; `hue-home`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`; 0 external requests, 0 console/page errors.
- **New findings:** none.

Verdict: CLEAN
