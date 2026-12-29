# base64-encoder-decoder — build report (batch-12, Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-26)

- **File:** `src/base64-encoder-decoder.html` — 1,079 lines, 57,480 B raw / 16,845 B gzip (no media, no models).
- **Zones:** Y — Zone 1 receipt (`PENDING_STAMP`), Zone 2 CSS, Zone 2 Markup, Zone 3 Pure Logic Engine (lines 236-670), Zone 4 DOM Controller (671-1076).
- **Anchors:** 25 `[SEC:]` anchors, all unique. **Named functions:** 33, every one with a JSDoc header (what, @param, @returns, EDGE, WHY). One `MSG` object (33 keys); constants for all limits; `textContent` only; CSP exact P0; Design B `body.tool.hue-text`.

## Risk tag table (line numbers in `src/base64-encoder-decoder.html`)

| Tag | Line | Note |
| --- | ---: | --- |
| `[LIMIT]` | 241 | `WRAP_B64 = 76` chars per line (RFC 2045 s6.8) |
| `[LIMIT]` | 242 | `WRAP_HEX = 64` chars per line |
| `[LIMIT]` | 243 | `MAX_TEXT_CHARS = 1000000` encode text input |
| `[LIMIT]` | 244 | `MAX_DECODE_CHARS = 4000000` decode text input |
| `[LIMIT]` | 245 | `MAX_FILE_BYTES = 2 * 1024 * 1024` file / output bytes |
| `[DECISION]` | 252 | Limits mirror the live tool (local work, bounded memory) |
| `[DECISION]` | 534 | Auto-detect reads even-count hex digits as Hex (live behaviour) |
| `[DECISION]` | 580 | Data URI output is never line-wrapped |
| `[DECISION]` | 625 | Decode requires valid UTF-8 text (live behaviour) |
| `[SECURITY]` | 826 | FileReader local read only; size checked before read; file name plain text |
| `[SECURITY]` | 894 | Blob download only; fixed file name; text/plain body |
| `[DECISION]` | 1007 | Escape does nothing inside a field (never wipes typed text) |
No `[TODO-REVIEW]`, no `[ASSUME]`, no `[PERF]` tag (the 2 MB cap bounds every loop; 1,000,000-char encode measured ~0.5-0.7 s in headless Chromium).
## Features vs the live tool (v1-site\Base64Base64urlHexCodec)

- **Kept:** UTF-8 encode/decode (lone surrogate -> U+FFFD, strict decode), formats Base64 / Base64URL / Hex / Data URI, Decode Auto-detect (`data:` header -> data URI, even hex -> Hex, `-`/`_` -> Base64URL, else Base64), line wrap (Base64/Base64URL 76, Hex 64, data URI never), local file encode up to 2 MB (switches to Encode, typing clears the file), live output on every input/change, input/output/byte counts, strict error messages, Copy output with select fallback, Load example (`Café ✓ 😀`).
- **Added:** Download output as fixed `helpercove-base64-encoder-decoder.txt`; Reset button and Escape (outside fields) reset; theme toggle; counts as code points (emoji = 1 character); one status line coloured ok/err/warn.
- **Dropped (not ported):** ads, tracking/analytics, service worker, shared site header/footer, breadcrumb, JSON-LD/FAQ schema, related links, `window.CodecCalc` global, separate error box + status line (merged into `#status-msg`), radio inputs (now two `aria-pressed` chips with `role="group"`), the unused `upper` flag of `bytesToHex`.
- **Changed for review:** the live tool's no-op line in `utf8Decode` was replaced by a correct bounds check (`i + need >= len`); parity against the live engine passes. Message strings end with a period. The generic "number inputs and formulas" FOCUS line does not apply to a text codec.
- **Not ported from live site claims:** live FAQ said offline download keeps ads; v2 page makes no requests and has no ads.
## Self-check (temp copy in `v1-site\hc-scratch\sbx-base64-codec\`, repo file byte-identical)

- Static: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/storage/fetch/XHR/WebSocket/Worker; CSP meta equals P0 exactly; 2 closed footer `<details>`; `[data-web-only]` + brand/category href hidden on `file://`; only external URLs are the two GitHub links (source, ledger) and none is requested.
- Node engine parity vs live `assets/calc.js`: **14,215 checks, 0 differences** (UTF-8 encode/decode on random strings and bytes, Base64/Base64URL/hex/data URI encode+decode, wrap, detect, limits, invalid inputs).
- Headless Chromium from `file://` with the network off: **83 checks, 0 failures** — 0 requests, 0 console/page errors, 0 CSP violations; empty start + empty click; example (`Café ✓ 😀` -> `Q2Fmw6kg4pyTIPCfmIA=`, 14 bytes -> 20 chars); all formats and wrap widths; auto-detect for the four inputs; errors (bad Base64, odd hex, non-UTF-8, bad data URI); file encode, decode-with-file error, typing clears file, >2 MB file rejected unread; HTML payload stays literal text (`window.__xss` unset, no `<img>` made); 1,000,001 chars rejected, 1,000,000 accepted; Escape/copy/download (`helpercove-base64-encoder-decoder.txt`); theme toggle; no sideways scroll at 320/768/1280 in light and dark (fixed table wraps in prose); contrast >= 4.5:1 in both themes.
- **Not run:** the repo gate (`scripts/build_and_stamp.py`, Playwright gate specs) — the router runs it; a real OS clipboard write (copy feedback was checked in headless Chromium only); no screenshots read (no image tool here).
## Handoff notes for Step 2 (Codex, security)

Review: file input handling (`handleFile` line 820), file-name display through `fillTemplate` + `textContent` (never HTML), `base64ToBytes` padding and URL-alphabet handling, `parseDataUri` regex, `hexToBytes`, the limit checks before allocation, Blob download (line 889), and the one status element with `classList` toggles. `countCodePoints` regex is `/[\uD800-\uDBFF][\uDC00-\uDFFF]/g` (no ReDoS: fixed-length classes, linear scan).
