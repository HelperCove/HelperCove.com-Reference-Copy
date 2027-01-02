# certificate-maker — security audit (batch-40, Step 2 SECURITY / BLIND_AUDIT, Antigravity (Gemini) fallback)

- **File:** `src/certificate-maker.html` (P0 plain page, no live copy; checked against `_team/specs/build/certificate-maker.md` and build tag table).
- **CSP:** Exact P0 at L27 (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`).
- **Sinks / Network / Storage:** Static scan clean — no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`, no network APIs, no `localStorage`/`sessionStorage`/`indexedDB`/`cookie`.
- **DOM & SVG safety:** `esc()` (L473) escapes `& < > " '` for all user text and attributes in `buildSVG()` (L1004); `renderSvg()` (L1189) parses via `DOMParser` (`image/svg+xml`) + `importNode` with `parsererror` guard.
- **Image & file inputs:** `readImageFile()` (L1243) enforces PNG/JPEG/WebP MIME, 2 MB byte cap, and `isSafeImageData()` (L739) base64 data URL allowlist + 3 MB cap; `padUp()` (L1330) validates canvas PNG data URL.
- **Exports & limits:** `svgToCanvas()` (L1352) and `downloadBytes()` (L1398) revoke Blob URLs; `sanitizeName()`/`safeBatchLabel()`/`exportName()` (L699-L730) prevent path traversal and ReDoS; `parseBatch()` (L810) caps at 200 names; `normalizeState()` (L752) clamps enums/lengths and drops unsafe image URLs; geometry/date/validation match spec.

## Findings

| ID | Severity | Where ([SEC:name] + line) | Problem | Fix | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| — | — | — | No security or spec-adherence defects found. | — | — |

Verdict: CLEAN
