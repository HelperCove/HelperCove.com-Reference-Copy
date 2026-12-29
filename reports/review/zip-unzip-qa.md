# zip-unzip — Step 5 QA (RE_VERIFY) — Antigravity (Gemini), 2026-12-27

- **Target:** `src/zip-unzip.html` via `file://` in headless Chromium (Playwright); gate log `reports/review/batch-16-gate.txt` (196/196 passed, EXIT 0).
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync N/A · Redesign PASS.
- **Request log:** 0 external requests, 0 console errors, 0 page errors; P0 `connect-src 'none'` blocked `fetch(blob:)`.
- **Fixes verified (browser run):**
  - `S2-1` (High, Fixed): > 2 GB `.zip` rejected with `TOO_LARGE_ARCHIVE` before `arrayBuffer()` was called.
  - `S2-2` (Med, Fixed): `__proto__`, `constructor`, `toString` round-tripped through Create ZIP and Unzip with exact byte lengths (4, 2, 3 B).
  - `S2-3 / L3-1` (Med, Fixed): EOCD `0xFFFF` fallback listed all 3 entries with `size` and `compressedSize` populated.
- **Accepted findings reviewed (agreed):**
  - `L3-2` (Med, Accepted): fflate pre-sizes output buffers from declared header sizes already capped in `validateArchive`; streaming guard is outside P0 scope.
  - `L3-3` (Low, Accepted): 30 s pill revoke is polish; auto-download already saved files.
  - `L3-4` (Low, Accepted): duplicate raw names collapsing to one key is rare.
- **Big 5 & worked numbers:** empty create blocked; `.rar` and corrupt `.zip` rejected while keeping prior archive; 600 B text + 256 B binary (856 B) compressed to 463 B (`46% smaller`), `my:bad/name` -> `my-bad-name.zip`.
- **Design B & A11y:** `body.tool.hue-text`, `[data-web-only]` hidden on `file://`, 2 closed footer `<details>`, skip link present, theme toggle works, tab Left/Right arrows and Escape blur work, no horizontal overflow at 320/768/1280 px.
- **Size:** `104,423 B raw / 30,749 B gzip` (`manifests/tools.json`, within <= 10 MB / <= 3 MB).
- **Findings:** none (no Q5 findings).
Verdict: CLEAN
