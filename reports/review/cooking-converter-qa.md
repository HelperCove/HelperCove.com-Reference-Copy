# cooking-converter — Step 5 QA (Antigravity (Gemini), 2027-01-01)

- **Scope:** Re-verified Step 3 fixes (L3-1/S2-1, L3-4/S2-2, L3-3, L3-2), spec test cases 1–11, Big 5 inputs, SEO/FAQs, Design B "Signs" at 320/768/1280 px (light/dark, `file://`), and `build_and_stamp.py --verify`.
- **Fixes confirmed:**
  - `L3-1 / S2-1` (Med): Confirmed Fixed — `#density` `maxlength="80"`; 41-char `1.000...` → `1 g`.
  - `L3-4 / S2-2` (Low): Confirmed Fixed — `1-1/2` accepted (`354.8823547 mL`); `1--1/2` and `1 - 1/2` rejected with `MSG.badNumber`.
  - `L3-3` (Low): Confirmed Fixed — `[DECISION]` comment sits beside `needTwoVolume` in `MSG`.
  - `L3-2` (Low): Confirmed Accepted — denormal-range (~1e-320 mL) underflow only; error message stays truthful.
- **Worked numbers & Big 5:** All 11 spec test cases match (`236.5882365 mL`, `16 US tbsp`, `4.226752838 US cup`, `1.056688209 US cup`, `118.2941182 mL`, `28.34952313 g` / `28.349523125 g`, `125 g` approx, `113.5 g` approx, reverse `1 US cup`, `0 mL`, `591.4705912 mL`); Big 5 errors (blank, `abc`, `1/0`, `-1`, `1e309`, density `0`) return exact spec messages.
- **Design B, A11y & Offline:** `body.hue-home`, 2 closed footer `<details>`, 3 FAQs, exact SEO title/description, `[data-web-only]` hidden on `file://`, 0 sideways scroll at 320/768/1280 px, keyboard theme toggle works, contrast >= 4.5:1 in light and dark, 0 external requests, 0 console/page errors, 0 storage.
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (43,159 B raw / 12,618 B gzip) · Sync PASS (`--verify` OK, `sha256_dist` `549c3f4f9a02...`) · Redesign PASS.
- **Findings:** none.

Verdict: CLEAN
