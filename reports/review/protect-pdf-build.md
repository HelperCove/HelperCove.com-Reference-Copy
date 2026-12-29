# Unlock / Protect PDF — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-28)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE)
File: `src/protect-pdf.html` — 1,919 lines; 3,123,755 B raw / 1,038,567 B gzip (budget: <= 10 MB raw / <= 3 MB gzip). Most of the raw size is the inlined qpdf.wasm base64 (2,968,008 chars).
Zones: Z1 Y (1-20) · Z2 Y (CSS 28-139, markup 143-296) · Z3 Y (649-1109) · Z4 Y (1111-1915). CSP: P2 exact (line 25).
Functions: 42 named functions, 48 JSDoc headers (Zone 3 + Zone 4). Anchors: 25 unique `[SEC:]` anchors.
Inlined engine (data blocks at 298-303; no external file, no CDN):
- qpdf.wasm 2,226,004 B (qpdf 12.4.2, Apache-2.0) as base64 in `<script type="application/octet-stream" id="qpdf-wasm-b64">`; SHA-256 `b7530183edceab1471f3a36847f2b8a11736434d5ce4e107a93806f16f84b4ab` (same as ENGINES.md).
- Blob worker source in `<script type="text/plain" id="qpdf-worker-src">` (75,061 chars): unmodified logic of @mssio/qpdf-wasm 1.1.0 `errors.js`, `progress.js`, `jobs/{job,encrypt,decrypt,info}.js`, `engine.js`, `wasm/qpdf.mjs` (Emscripten glue; `import.meta.url` replaced by `self.location.href`, ESM export removed) plus a small adapter (`hcB64ToBytes`, `hcHandleJob`, `onmessage`).
- Licence: Apache-2.0 (@mssio/qpdf-wasm 1.1.0 and bundled qpdf 12.4.2); attribution comment at 298-303.

## Risk tag table
| Tag | Line | Note |
| --- | --- | --- |
| `[DECISION]` | 650 | 2.2 MB wasm stored as base64 in the page because P2 `connect-src 'none'` blocks loading a separate file; decoded only in the blob worker |
| `[LIMIT]` | 651 | constants: 150 MB file cap, 20 MB warning, 256-char password cap, 80-char name base, 24-char random owner password, wasm byte count |
| `[SECURITY]` | 846 | file name, MIME type and size checked before any bytes are read |
| `[SECURITY]` | 953 | random owner password uses `crypto.getRandomValues` only; never shown or stored |
| `[DECISION]` | 954 | blank owner password becomes a random 24-char one (same as live); not shown so it cannot be copied out |
| `[SECURITY]` | 1144 | worker source and wasm bytes come from data blocks in this page; no URL is fetched |
| `[SECURITY]` | 1401 | download bytes come only from worker output; blob URL revoked after 5 s; name sanitized |
| `[SECURITY]` | 1423 | file bytes reach the worker only after type/size/empty checks; first file only; busy guard |

`[ASSUME]`: none. `[TODO-REVIEW]`: none. `[PERF]`: none beyond the size limits above (the worker keeps the page responsive).

## `[SEC:]` anchor table (line)
649 constants · 670 messages · 782 format · 811 parse-filename · 846 parse-file-meta · 875 password-strength · 899 validate-protect · 929 validate-unlock · 953 owner-password · 1008 describe-pdf · 1037 inspection-state · 1088 map-error · 1111 controller · 1129 state · 1144 engine-client · 1250 busy-ui · 1374 render · 1401 export · 1423 file-load · 1518 events-file · 1602 events-protect · 1706 events-unlock · 1790 events-register · 1855 theme · 1898 web-only

## Features kept vs live (`v1-site\PdfProtect`)
- Add password: open password with Show/Hide, 4-segment strength meter and hint, optional owner password (random 24-char when blank), Print / Copy text and images / Edit and annotate checkboxes with "not a security guarantee" wording, AES-256 default / AES-128 for older readers, `helpercove-protected-<name>.pdf`.
- Remove password: current password with Show/Hide, authorization checkbox required, blank password for restriction-only PDFs, clear wrong-password message, no guessing/cracking/recovery, `helpercove-unlocked-<name>.pdf`.
- Inspection on pick and tab change: "already needs a password" (protect), locked / restricted / not protected (unlock); non-PDF, empty and >150 MB refused before reading bytes; >20 MB warning.
- Re-open verification before download: protected copy must need the password and keep the page count; unlocked copy must open plain and keep the page count; both block download on mismatch.
- Progress bar with qpdf percent lines, engine warning lines shown in the warn box, error mapping, engine loaded on first use, passwords cleared after success, reset / start over, Escape reset, pagehide worker stop.
- Design B "Signs" shell: category band, workspace card, `.keep` (Download + Inspect Annotated Source), prose (how it works, outputs, honest limits, privacy), footer ledger link + 2 closed details, light/dark themes, 320/768/1280 layouts, labels/aria/tabs arrow keys.
- Dropped from live: ads, tracking, service worker/offline manifest, old shared header/footer, FAQ and related-tools sections (replaced by the v2 prose and footer details), print CSS. Not ported: live's two ad slots (ads are off).

## Self-check (run on 2026-12-28, temp copy outside the repo)
- `node --check` on the page script and on the assembled worker: OK.
- `scripts/build_and_stamp.py` `csp_in_head()` returns the exact P2 string (trailing ; ignored by the build); `minify_html()` keeps both data blocks; the minified page script passes `node --check`.
- Playwright Chromium, page opened from `file://` (source page and minified copy): 26/26 checks pass — zero page errors, zero console errors, zero network requests, zero CSP violations; 320 px viewport has 0 px horizontal overflow; theme toggle switches to dark.
- Protect: picked a 2-page plain PDF, empty password blocked with inline error; protected with `Correct-Horse-42` (blank owner password) → result box, `helpercove-protected-plain.pdf`, 2 pages, AES-256; PyMuPDF confirms `needs_pass=1`, correct password opens 2 pages, wrong password rejected, permission flags print=allowed, copy=not allowed, edit=not allowed (accessibility bit 512 stays set by the PDF spec).
- Unlock: protected file in Remove password tab → locked message; checkbox required; wrong password → "Wrong password…" message; correct password → `helpercove-unlocked-protected.pdf`, PyMuPDF confirms plain PDF, 2 pages, page text kept.
- Not tried: >20 MB warning, 150 MB refusal, AES-128 run, drag-and-drop path, Firefox/WebKit, real screen reader. No `[TODO-REVIEW]` left.

## Notes / [IMPROVE]
- The worker adapter is new code (it replaces the vendor network wasm loader with the in-page base64 block); reviewers should focus on `hcHandleJob` / `onmessage` in `#qpdf-worker-src` and on `createEngine` at 1144-1250 for message, transfer and error mapping.
- Big 5 input checks belong to Step 5 QA; this report lists only the self-check above.
- Gate fix (builder, 2026-12-28): `#run-btn` was `disabled` on the empty state, so the Big 5 empty-input gate check timed out. Protect now stays clickable when idle; an empty click shows `MSG.errChoosePlain`. Gate rerun: 270 passed, GATE EXIT 0.
