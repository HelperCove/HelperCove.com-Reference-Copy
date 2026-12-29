# Build report — url-encoder-decoder (batch-10, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/url-encoder-decoder.html`.

- Size: 43,244 B raw / 12,956 B gzip; 788 lines; 28 named functions (all with JSDoc headers); 21 unique `[SEC:]` anchors.
- Zones: Zone 1 receipt Y (SHA line `PENDING_STAMP`), Zone 2 CSS + Markup Y, Zone 3 pure logic Y, Zone 4 DOM controller Y.
- CSP: exact P0 line (`connect-src 'none'`); no network calls, no storage, no worker, no wasm, no external resources.
- Design B "Signs": body `tool hue-text`; header (brand, `All tools` nav, theme button), band with category link `index.html#text`, workspace `.controls`, `.keep` (Download this tool + Inspect Annotated Source), prose (How to use / How the encoding works / Limits and safety / 3 FAQ `<details>`), footer with ledger link + 2 closed `<details>`. Light/dark via tokens; theme kept in memory only.
- Engine: `convert()` uses `encodeURIComponent`/`decodeURIComponent` (Component), `encodeURI`/`decodeURI` (Full URL), `encodeURIComponent` with `%20`→`+` and `+`→space before decoding (Form / query). Same error strings and defaults as the live `assets/calc.js`.

## Tags

| Tag | Lines |
|---|---|
| `[SECURITY]` | 277 (parse-request), 331 (compute-encode), 352 (compute-decode), 459 (render), 535 (fallbackCopy), 594 (handleDownload) |
| `[LIMIT]` | 241 (`MAX_INPUT_CHARS` 1,000,000; `MAX_DOWNLOAD_CHARS` 2,000,000; fixed file name), 299, 438 (JSDoc notes) |
| `[DECISION]` | 332 (`[PERF]` note), 489 (Copy/Swap/Download disabled on empty), 502 (live update, no debounce/worker), 599 (Download summary added) |
| `[ASSUME]` | 372 (browsers follow ECMAScript / WHATWG URL for encode/decode URI functions) |
| `[PERF]` | 332 (one pass, max 1,000,000 chars) |
| `[TODO-REVIEW]` | none |

## Features kept / added / changed / dropped vs live (`v1-site\UrlEncoderDecoder`)

- Kept: Encode/Decode; modes Component / Full URL / Form; live update on input and mode change; input/output character counters (`en-US` grouping); error banner (`role="alert"`) with output cleared on malformed decode or lone surrogate; status line `Encoded N characters → M characters (Mode).`; Copy output with clipboard + textarea fallback; Swap (output → input, flips action, keeps mode); Clear (resets to Encode, keeps mode); example chip `https://example.com/a b?x=1&y=é#h z`; 1,000,000 character limit; empty-input state shows the 0-character status without error.
- Added: Download summary `.txt` (`helpercove-url-encoder-decoder.txt`, capped at 2,000,000 chars); Escape clears (skipped during IME composition); theme toggle + follow system; `[data-web-only]` hidden and brand/category `href` removed on `file://`; prose and FAQ kept as closed `<details>`.
- Changed: Copy/Swap/Download stay disabled while input and output are both empty (live left Swap enabled); example chip is a button with the same text; status and summary use one `MSG` object.
- Dropped: shared site header/footer, breadcrumb, JSON-LD/FAQ schema, related-tools links, ad slots, analytics, print/PDF (live had none extra).

## Self-check (temp copy in `v1-site\hc-scratch\sbx-urlenc`, outside the repo)

- Static: P0 CSP line exact x1; `PENDING_STAMP` x1; all 4 zone markers present; 21 unique anchors; JSDoc header above every function; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket text in the file.
- `node --check` on the inline script: pass.
- Engine parity vs live `assets/calc.js` (node vm): 3,135 checks, 0 failures — all 10 live test cases + edge cases (lone surrogates, bad mode/action, empty, emoji, 1,000,001-char limit, defaults) + 3,000 random encode/decode inputs.
- Headless Chromium (Playwright, `file://`): 58 checks passed — default state, encode/decode, error state, example, swap, clear, Escape, form round-trip, download event (`helpercove-url-encoder-decoder.txt` content), copy message, theme toggle, `file://` hiding, 0 sideways scroll at 320/768/1280 px and with 5,000 unbroken characters at 320 px; 1 request (the file), 0 console errors.
- Not run here: the repo gate (the router runs it), real clipboard write on `file://`, contrast measurement.
