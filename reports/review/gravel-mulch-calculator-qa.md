# Step 5 TESTER / RE_VERIFY — gravel-mulch-calculator — Antigravity (Gemini) — 2027-01-02

- **Gate & Sync:** `python -I scripts/build_and_stamp.py --verify` PASS (213 pages, hashes, sizes, models and licences match; `sha256_dist` `9026eb886b902ee2dcc0b5434273de03fce3d15ff103b490a71c1a71d8389629`, 59,406 B raw / 15,999 B gzip).
- **CSP / 0-Net:** PASS — exact P0 CSP (`connect-src 'none'`), 0 external requests, 0 console/page errors, 0 `localStorage`/`sessionStorage` keys in headless Chromium (`file://`).
- **Fixes verified (all closed):**
  - `S2-1` (Fixed): direct area `1e308` at depth 1200 and tiny bag yield `0.(320 zeros)1` both block with `These numbers are too large to calculate. Check the size, depth and bag yield.` and clear stale results.
  - `S2-2` (Fixed): default 10×20 ft, 3 in, 10% gives 110 bags Imperial and 110 bags metric (`14.1584 L`).
  - `S2-3` (Fixed): depth `0.0000001` in converts to `0.000000254` cm in metric and stays valid (1 bag).
  - `S2-4 / L3-1` (Fixed): metric length `304801` blocks with `Bed length must be 304,800 m or less.`; `304800` accepted.
  - `L3-2` (Fixed): metric bag `28317` blocks with `Bag yield must be 28,316.8 L per bag or less. Check the bag label.`
  - `L3-3` (Accepted): agreed — spec caps lengths only; `S2-1` blocks overflow and bag-count warning covers large areas.
- **Big 5 & Spec checks:** PASS — worked cases 1, 2, 3, 6, 7, 8 match spec (147, 134, 25, 27, 17 bags); `1,5` rejected; `$6.00` accepted; `<img src=x onerror=alert(1)>` in project name inert; Reset clears results.
- **A11y / Theme / Design B:** PASS — `body.tool.hue-home`, `.keep` links, 2 closed footer panels, 3 spec FAQs, exact SEO title/description, theme toggle (`light` ↔ `dark`), 0 sideways scroll at 320/768/1280 px, `file://` hides all 5 `[data-web-only]` elements.
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- **Findings:** none.

Verdict: CLEAN
