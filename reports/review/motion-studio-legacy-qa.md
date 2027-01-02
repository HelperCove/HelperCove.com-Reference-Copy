# Motion Studio (Web) — Pre-PR QA (S5 QA / RE_VERIFY) — Freebuff — 2026-12-27

- **Target:** `workspace/WebMotion/dist/motion-studio.html` (S4 build, unchanged during QA)
- **Size / hashes:** `188,990 B` raw / `57,273 B` gzip; stamp `9e2006a10266830bb8001cad12e150e9d773878cbaf283577e35cefc3afcb590`; file bytes SHA-256 `622039354062e239fae7607300bdecee5d2733ff51850a731bee3756d30c15b6`
- **Method:** headless Chromium via Playwright 1.66.1 in a temp folder; the 198-test gate ran against a temp copy of `WebMotion-Download/dist` (83 HTML pages + models) with `motion-studio.html` replaced by the S4 build. `src/motion-studio.html`, `dist/motion-studio.html`, `reports/motion-studio.json`, and `manifests/tools.json` were not edited.

## 198-test Playwright gate (refresh)

- Specs: `scripts/verify_offline.spec.js` + `scripts/verify_content.spec.js`
- Result: **198 passed, 0 failed** (47.1 s), exit 0
- `motion-studio.html` checks:
  - `stamp present, CSP profile ok, requests limited, empty input graceful` — PASS
  - `file:// offline load makes no request, error or CSP violation` — PASS
- Receipt replaced with the new run: `reports/review/motion-studio-gate.txt` (old log covered the pre-S3 155,816 B build). The old log is in Git history; the new file keeps the full 198-test output.

## A11y and theme checks (25/25 PASS, headless Chromium on `file://` dist)

- **Structure:** `html lang="en"`, title present, single `h1` = Motion Studio, `main#main` landmark with `tabindex="-1"`, no duplicate ids, 3 live status regions (`role="status"`, `aria-live="polite"`), heading order H1 -> H2 -> H3 with no skipped level, preview canvas has `aria-label="Composition preview"`.
- **Controls:** all visible buttons, links, inputs, and selects have accessible names; Tab reaches named controls; focused controls show an outline or box-shadow focus ring (first 12 tab stops).
- **Theme:** light -> dark with keyboard Enter on `#themeBtn` (`data-theme`, body background, `#themeLabel`, and `aria-label` all change); toggles back with mouse click.
- **Contrast (CSS tokens, >= 4.5:1):** light `--ink/--bg` 18.88, `--muted/--bg` 10.37, `--link/--bg` 7.91, `--accent/--bg` 18.88, `--on-accent/--accent` 18.88; dark `--ink/--bg` 18.73, `--muted/--bg` 11.67, `--link/--bg` 9.63, `--accent/--bg` 18.73, `--on-accent/--accent` 21.00.
- **Layout:** no sideways scroll at 320 px, 768 px, 1280 px (`scrollWidth` = `innerWidth`); Demo button loads 5 layers; `file://` hides `data-web-only` blocks; 2 footer details closed by default.
- **Runtime:** 0 CSP violations, 0 external network requests, 0 page errors, 0 console errors.

## Deferred label reconciliation (next source-modifying release only)

- `src/motion-studio.html` Zone 1 receipt header L15 (also in `dist/motion-studio.html`) still prints `CSP profile:      P2 (no-AI engine; connect-src 'none'; media-src blob:; no worker, no wasm)`.
- The actual CSP meta is the trimmed P0 line; kit `detect_csp_profile` reports `P0`, and the manifest entry has `csp_profile: "P0"`.
- The draft receipt `reports/motion-studio.json` still has `"csp_profile": "P2"` and `"final_signoff": "PENDING"`.
- All three were left unchanged in QA so the S4/S8 dist stamp stays valid. Reconcile them on the next source-modifying release (it needs a new build and stamp).
