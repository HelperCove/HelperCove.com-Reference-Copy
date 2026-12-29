# qr-code-generator — build report (batch-15, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/qr-code-generator.html` — 108,360 B raw / 27,721 B gzip (budget <= 10 MB / <= 3 MB); 3,266 lines.
- Zones: Zone 1 receipt L1-21 Y; Zone 2 CSS L28-113 + markup L117-251 Y; Zone 3 L254-2823 Y; Zone 4 L2825-3263 Y.
- Functions: 11 in the pure logic engine + 32 in the DOM controller (plus the vendored encoder); 38 unique `[SEC:]` anchors (all listed below).
- CSP: exact P0 meta line from `src/template-master.html` (`connect-src 'none'`); no external resources, no storage, no worker, no wasm.
- Design B "Signs": body class `tool hue-text`, category band "File & Text", workspace card, `.keep` (Download + Inspect Annotated Source, `data-web-only`), prose with capacity table, footer ledger link + 2 closed `<details>`.
- Receipt: Zone 1 filled, SHA line `PENDING_STAMP`.

## Tag table

| Tag | Line | Meaning |
| :--- | :--- | :--- |
| `[DECISION]` | L256 | vendored encoder kept verbatim (one block over 60 lines on purpose) |
| `[SECURITY]` | L257 | encoder is offline only: no network, no eval, no DOM |
| `[DECISION]` | L2557 | dropped ads, tracking, service worker, shared header/settings panel |
| `[LIMIT]` | L2558 | all limits: quiet zone 4, byte caps per ECC, presets, textarea 8000 chars |
| `[SECURITY]` | L2598 | `wellFormedText` normalises user text before encoding |
| `[PERF]` | L2614 | byte count loop is O(n), n capped by textarea maxlength in normal use |
| `[ASSUME]` | L2666 | WIFI: payload format is read by phone cameras; not testable in the page |
| `[SECURITY]` | L2697 | `generateQR` calls the bundled encoder only |
| `[SECURITY]` | L2748 | SVG text built from module numbers only |
| `[SECURITY]` | L2791 | canvas draws rectangles only |
| `[DECISION]` | L2827 | memory only, nothing stored |
| `[PERF]` | L3004 | one redraw timer per keystroke burst |
| `[SECURITY]` | L3060 | short-lived blob: URL for a fixed-name download |
| `[TODO-REVIEW]` | none | no open builder questions |

## [SEC:] anchors (start line)

vendor-encoder L255, constants L2556, messages L2575, utf8 L2590, utf8-count L2605, payload-wifi L2629, payload-security L2641, payload-build L2656, payload-input L2675, compute L2696, geometry L2735, svg-build L2747, cell-size L2776, canvas-render L2790, controller L2826, dom-helpers L2830, state L2840, dom-refs L2842, render-status L2865, render-downloads L2877, render-prompt L2890, render-preview L2911, payload-read L2929, events-options L2943, events-preset L2955, compute-update L2966, render-queue L2996, events-mode L3012, events-wifi L3031, data-url L3042, blob-url L3059, export-png L3084, export-svg L3109, reset L3125, events-input L3147, events-wire L3184, theme L3202, web-only L3251.

## Features vs the live page

- Kept: URL/Text mode (trimmed, live update), Wi-Fi mode (SSID, password, security WPA/WEP/None, password disabled for open networks), `WIFI:T:...;S:...;P:...;;` payload with backslash escaping of `\ ; , : "`, byte mode, versions 1-40, 4-module quiet zone, pure black on white, canvas preview, PNG download (Standard preset 1,600 px target; `qr-code.png` / `wifi-qr-code.png`), SVG download (scale 8; `qr-code.svg` / `wifi-qr-code.svg`), meta line (version, modules, bytes), Clear button, live preview on a zero-delay timer.
- Added: error-correction select L/M/Q/H (default M, same as live), download size presets Small/Standard/Large (512/1,600/2,400 px PNG target; SVG scale 4/8/16), capacity table in the prose, meta line shows the error-correction level, screen-reader label states the version.
- Dropped: ad slots, Google ad script, JSON-LD/SEO head, site header/badge/gear settings panel, service worker, the live page's settings palettes (v2 theme toggle is memory-only). No copy button existed in the live tool, so none was added.
- Vendored: `assets/vendor/qrcode.js` (qrcode-generator 2.0.4, MIT, Kazuhiko Arase) is inlined verbatim from L258 to L2553; the MIT header is kept.

## Self-check

- Static: `node --check` on the extracted script PASS; no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/`fetch`/`XMLHttpRequest`/`localStorage`/`sessionStorage` strings; CSP meta equals P0; 38 anchors, all unique; 4 zones present.
- Headless: Playwright headless Chromium on a temp copy outside the repo (file://) PASS: 0 requests, 0 page errors, 0 console errors. Empty text -> prompt + both downloads disabled. `https://example.com/hello` -> Version 2, 25 x 25 modules, 25 bytes, canvas 759 px with 28.7% black pixels and only pure black/white pixels, label "QR code preview, version 2", downloads enabled. `héllo ✓ 😀` -> 15 bytes. 3000 ASCII at M -> error "Too long for one QR code: 3000 bytes. The limit is 2331 bytes at error correction M", prompt, downloads disabled; 2400 ASCII at L -> Version 36, 161 modules, 2400 bytes, downloads enabled; 2400 at H -> refused with limit 1273. Wi-Fi `Home;Net` / `p:a"ss` WPA -> 35 bytes (matches the escaped payload length); None -> 27 bytes and password field disabled. Clear resets and shows "Cleared."; Escape clears and refocuses. PNG `qr-code.png` (PNG signature, 1584 x 1584 px at Standard; 495 px at Small; `wifi-qr-code.png` in Wi-Fi mode); SVG `qr-code.svg` (XML prolog, quiet-zone viewBox, no payload text inside). Theme button flips to dark. At 320 px scrollWidth = clientWidth = 320. On file:// the `.keep` block is hidden and the brand link has no href.
- Big 5: empty and whitespace-only input -> prompt + disabled downloads; over-capacity -> capacity message with the exact byte count + prompt + disabled downloads; unicode/emoji byte counts; lone surrogate normalised by `wellFormedText`; mode switch keeps text; Wi-Fi escaping round-trip (35 / 27 bytes). All passed in the headless run.
- `[SEC:render-queue]` queues one redraw on a zero-delay timer (an animation frame paused in the headless test, so a timer is used instead); a huge paste is capped by textarea maxlength 8000.
- `[IMPROVE]` None open. Two builder fixes after first assembly: the redraw timer (above) and the capacity message now shows the exact byte count (it showed the capped count before).
- `[DECISION]` The QR stage keeps a fixed white background and black prompt text (`--qr-bg`, `--qr-ink`) in both themes so the code stays scannable.
