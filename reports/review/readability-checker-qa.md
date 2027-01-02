# readability-checker — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2027-01-01)

- **Target:** `src/readability-checker.html` / `dist` (`batch-40`, P0 plain page, `sha256_dist`: `c40ac5b9079c79670390cb3ee6229f748a2d55eeac54dd106ea771e307957303`).
- **Build & Gate:** `python -I scripts/build_and_stamp.py --verify` PASS (203 pages match); `batch-40-gate.txt` exited 0 (435 Playwright offline tests passed).
- **Fix verification:** `L3-1 / S2-1` (Low, `[SEC:render]` L649 + `[SEC:messages]`) confirmed **Fixed** — grade card displays `Grade 4.3` on sample, `Grade 0` on short text, `—` on empty/punctuation-only, and fits inside the grade card at 320/768/1280 px.
- **Big 5 & Spec checks (Playwright `file://`):**
  - Empty & punctuation-only (`... !!! ???`) -> placeholder state (`—`, `0 words`, `0 sentences`, `0 syllables`, no `NaN`).
  - Sample (T1): `41 words`, `5 sentences`, `58 syllables`, `8.2 words`, `1.41 syllables`, `2%`, `Grade 4.3` (`Elementary`), `78.8 / 100` (`Fairly easy`); Clear resets to placeholder.
  - Short/edge (T2-T5): T2 `6/1/6`, `Grade 0`, `100 / 100`, short-text note; T3 `5/2/6`; T4 `10/2/10` (`Dr.`/`3.50` kept); T5 `13/5/14`.
  - XSS (T10): `<b>Hello</b> world.` -> `2 words`, `1 sentence`, 0 `<b>` elements rendered.
  - Large & Cap (T11): 1,000-sentence draft (`8,200 words`, `1,000 sentences`) analyzed in 20 ms; >200,000 chars shows cap note and truncates to 40,000 words.
- **Network / Errors:** 0 external requests, 0 console errors, 0 page errors.
- **Design B / A11y / Theme:** `body.tool.hue-text`, 1 `h1`, `[data-web-only]` hidden on `file://`, 2 closed footer `<details>`, exact SEO title & meta description, buttons >= 45 px, keyboard Enter toggles `light` -> `dark`, 0 horizontal overflow at 320/768/1280 px.
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (31,589 B raw / 10,384 B gzip) · Sync PASS · Redesign PASS.
- **Findings:** none.

Verdict: CLEAN
