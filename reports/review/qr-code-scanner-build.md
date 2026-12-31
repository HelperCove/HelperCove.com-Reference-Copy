# Build report — qr-code-scanner (batch-32, Step 1 BUILDER / SELF_SMOKE)

- Builder: Freebuff Desktop (Freebuff subagent, Step 1). Date: 2026-12-31. Class A / effort M.
- Files: `src/qr-code-scanner.html`, `reports/review/qr-code-scanner-build.md`, `audit/qr-code-scanner/AUDIT.md`.
- Spec: `C:\WEBSITES\_team\specs\build\qr-code-scanner.md` (no live copy). CSP: P0 (exact template line, `connect-src 'none'`).
- Size: raw 338,455 B / gzip 80,223 B (11,648 lines; 269 KB of that is the inlined jsQR 1.4.0 engine).
- Zones: Y (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). 4 zone markers exact.
- Functions: 53 named functions / 54 JSDoc blocks in the main script (theme and web-only blocks from the template included).
- Anchors: 24 unique `[SEC:]` anchors (lines 10574-11616 in the main script).

## Tag table (line numbers in src/qr-code-scanner.html)
| Line | Tag | Note |
|---|---|---|
| 10576 | [LIMIT] | `MAX_FILE_BYTES = 20 MB` file cap |
| 10577 | [LIMIT] | `DECODE_EDGES = [1600, 2400]` px longest edge, two passes |
| 10578 | [LIMIT] | `CAMERA_EDGES = [1600]` px per camera frame |
| 10579 | [LIMIT] | `PREVIEW_MAX_EDGE = 480` px preview canvas |
| 10580 | [LIMIT] | `SCAN_INTERVAL_MS = 250` ms camera scan loop |
| 10583 | [DECISION] | jsQR 1.4.0 inlined unmodified in its own `<script id="jsqr-engine">` tag |
| 10584 | [DECISION] | decode sizes and 20 MB cap per spec; preview/camera edges named |
| 10613 | [ASSUME] | WIFI: field names and escapes follow the ZXing convention |
| 10721 | [SECURITY] | payload classified with fixed regexes + URL parser; nothing opened/executed |
| 10969 | [DECISION] | native BarcodeDetector fast path first, jsQR fallback |
| 10987 | [SECURITY] | user image drawn to canvas; only ImageData pixels go to jsQR; canvas released |
| 10988 | [ASSUME] | inline jsQR bundle sets `window.jsQR` (UMD global branch) |
| 11042 | [SECURITY] | decoded text reaches the DOM only via textContent and textarea value |
| 11139 | [SECURITY] | clipboard write only on user click; no read, no storage |
| 11168 | [SECURITY] | link opens only on confirm-anchor click; only http/https reach href |
| 11169 | [DECISION] | inline confirm panel instead of window.confirm (host visible, no popup) |
| 11199 | [SECURITY] | file type/size checked before read; object URLs revoked |
| 11200 | [DECISION] | createImageBitmap with `imageOrientation:"from-image"`, Image element fallback |
| 11290 | [SECURITY] | camera frames stay in a canvas; tracks stop on stop/tab switch/hide/pagehide |
| 11291 | [DECISION] | camera stops on first decoded code; Start camera scans again |
| 11439 | [SECURITY] | picked, dropped and pasted files all pass checkFile/handleFile |

## What was built vs the spec
- Image tab: picker, drag/drop on the page, paste (Ctrl+V), preview canvas, one file, PNG/JPG/WebP/BMP/GIF, max 20 MB.
- Camera tab: Start camera -> `getUserMedia({video:{facingMode:{ideal:"environment"}}, audio:false})`, preview, frame check every 250 ms only while visible, Stop camera, tracks stopped on stop/tab switch/hidden tab/pagehide. Unsupported/denied messages per spec; upload stays usable.
- Option: "Inverted codes (light on dark)" default on (`attemptBoth`); off -> `dontInvert`; changing it re-scans the last file.
- Decode: native `BarcodeDetector` (`qr_code`) fast path, then jsQR `1.4.0` at 1600 px and 2400 px (images scaled down, never upscaled; white canvas background first). jsQR is vendored inline byte-for-byte with its Apache-2.0 LICENSE text in a comment.
- Outputs: decoded payload text (selectable textarea, `dir="auto"`), format chip (URL / Wi-Fi / Contact / Email / Phone / SMS / Event / Text), details table, Copy button, "Open link" button + host confirm panel (http/https only), "Scanned locally" line. No localStorage, no history, no auto-open.
- Parsing: URL, WIFI (S/T/P/H with `\;` `\:` escapes), vCard (FN/ORG/TEL/EMAIL/ADR), MATMSG/mailto, tel/SMSTO/sms, VEVENT (SUMMARY/DTSTART/DTEND/LOCATION), plain text. Malformed known formats -> Text + note, raw shown.
- Messages: exact spec text for "No QR code found..." and "Camera not available here — upload a screenshot or photo instead."; all strings in one `MSG` object.
- SEO title/description and the 4 FAQs match the spec. Design B "Signs", `body class="tool hue-text"`, band link `writing-tools.html` ("Writing and text"), light/dark themes, 320/768/1280 px.

## Self-check (run on the real file; scripts and fixtures kept in %TEMP%, outside the repo)
- Headless Chromium (Playwright) from `file://`: 76/76 PASS, 0 network requests, 0 page/console errors, 0 browser dialogs.
- Spec tests 1-10: `Hello World` -> text; `https://helpercove.com` -> url, host, confirm panel + cancel removes href; WIFI TestNet/WPA/secret; vCard Ada Lovelace + ada@example.com -> Contact; mailto -> Email; tel -> Phone; blank image -> no-code message, result cleared; inverted fixture off -> not found, on -> decodes; VEVENT -> Event with summary/start; malformed `WIFI:not-a-ssid` -> Text + note + raw; non-image file -> not-image error; 21 MB file -> too-large error; picker still works after errors.
- Parser units: SMSTO/sms:?body, MATMSG, escaped WIFI, empty/non-string, bad mailto, empty vCard, unicode URL, `javascript:` stays Text, VTODO stays Text.
- UI: tabs, run button on empty input ("Choose an image first..."), Copy message, Escape in textarea ignored / on page clears, Clear button, theme toggle, no sideways scroll at 320/768/1280 in both themes, camera unavailable and permission-denied messages.
- Minified output: the real `build_and_stamp.minify_html` was called on a copy in %TEMP% (script not run against the repo); the jsQR engine block stays byte-identical, CSP stays P0, and the minified copy decodes vCard and inverted fixtures with no page errors.
- Static repo checks: `test_T42_accessibility.py` 168 pages, 0 failing; `test_T53_escape_guard.py` 168 pages, 0 failing.
- Not run at this step (UNVERIFIED): full gate, Big 5 UI run, contrast measurement, dist verify, `tests/scan.test.js` (no repo test file was created; tests are not an owned Step 1 file).

## [DECISION] / [IMPROVE] notes
- No [TODO-REVIEW] left open. [DECISION] jsQR 1.4.0 is Apache-2.0 (its LICENSE and package.json, not MIT as the spec says); inlined unmodified with the license text. Step 1 owns only 3 files, so no separate license file was added.
- [DECISION] jsQR sits in `<script id="jsqr-engine">` so the build minifier (which only rewrites bare `<script>` blocks) keeps it verbatim; the `sourceMappingURL` comment line was dropped.
- [DECISION] Camera stops after the first decoded code; an inline confirm panel replaces `window.confirm`; camera and preview edge sizes are named limits.
- [IMPROVE] The engine adds 269 KB raw (about 64 KB gzip); a smaller QR decoder would shrink the page, but the spec names jsQR 1.4.0.
