# jwt-decoder — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2027-01-02)

- **Scope:** Re-verified Step 2/3 findings (S2-1..S2-3, L3-1..L3-3), ran `python -I scripts/build_and_stamp.py --verify` (213 pages OK; canonical `sha256_dist` `22a2a5a31030...`), and ran 32 Playwright checks on `src/jwt-decoder.html` via `file://`.
- **Step 2/3 Fixes Confirmed:**
  - `S2-1` / `L3-1` (Fixed): Editing the secret input immediately resets the badge to `Not verified` before debounce and bumps `decodeState.seq`; wrong secret then shows `Signature does NOT match this secret`.
  - `S2-2` (Fixed): Dynamic verification, expiry, and claim-status strings live in `MSG` via `fillMsg()`.
  - `L3-2` (Fixed): `exp: 1e12` renders banner `Expires far in the future` and table status `valid (far future)`.
  - `S2-3` / `L3-3` (Accepted): Agreed — builder report wording only (not editable); source has 20 `[SEC:]` anchors and P0 CSP at L25.
- **Big 5 & Spec Cases (32/32 PASS):**
  - Empty input prompt; 2-part (`a.b`), bad header (`bm90LWpzb24.e30.`), bad payload, and >16 KB errors match spec.
  - Demo token decodes `HS256`/`JWT`, `John Doe`, `1234567890`, `1516239022`, `No exp claim`, `Not verified`.
  - Valid secret (`your-256-bit-secret`) -> `Signature valid for this secret`; wrong secret -> `Signature does NOT match this secret`.
  - UTF-8 `Zoë` decodes cleanly; HTML payload claim (`<img onerror=...>`) stays inert (`textContent`); `alg: none` never verifies as valid; `Bearer ` + spaces stripped; Clear empties token and secret.
- **Design B, A11y & Network:**
  - `hue-text`, `.keep`, 2 closed footer `<details>`, exact SEO title/description, 3 spec FAQs, `file://` hides `[data-web-only]`.
  - Theme toggle switches `data-theme`; 0 sideways scroll at 320, 768, and 1280 px.
  - 0 external requests, 0 console errors, 0 page errors.
- **Rubric:** CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS (37,749 B raw / 11,725 B gzip) | Sync PASS | Redesign PASS.
- **Findings:** None.
Verdict: CLEAN
