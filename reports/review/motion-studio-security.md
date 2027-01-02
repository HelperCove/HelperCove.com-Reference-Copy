# motion-studio — Step 2 SECURITY (BLIND_AUDIT)

- **Reviewer:** Antigravity (Gemini) fallback (for Codex)
- **Date:** 2027-01-02
- **Target:** `src/motion-studio.html` (CSP P2, no-AI engine, vendored `fflate` MIT only)

## Checks
- **CSP (L31):** Exact P2 line (`default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'; worker-src blob:; media-src blob:`).
- **Sinks & Storage:** Zero `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`document.write`/`eval`/`new Function`/storage/network sinks in app code; only 2 GitHub links with `rel="noopener noreferrer"`.
- **ZIP & Media Caps:** `[SEC:parse-project-zip]` (L1777) enforces 128 MB ZIP cap, 64 entry cap, 100 MB per-file / 200 MB total uncompressed caps, strict `project.json` + `media/[A-Za-z0-9._-]{1,160}` filter, and `Object.create(null)` map from `fflate.unzipSync`. `[SEC:import-files]` (L2173) and `[SEC:open-project-file]` (L2363) enforce file type, size, 40 MP image, and 1800 s video/audio caps with Blob URL revocation.
- **Validation & Export:** `[SEC:normalize-project]` / `[SEC:normalize-layer]` (L1189-1360) clamp all numeric fields and whitelist enums/fonts/hex colors; `[SEC:export-video-2]` (L3231) and `[SEC:export-audio]` (L3377) enforce 180 s / 1080p caps and clean up AudioContext, MediaRecorder, and Blob URLs.

## Findings

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |

Verdict: CLEAN
