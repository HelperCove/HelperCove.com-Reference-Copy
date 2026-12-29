# collage-maker — Step 1 build report (Freebuff, 2026-12-26)

Page: `src/collage-maker.html` — one self-contained file, no external resources.
Size: 66,913 B raw / 18,982 B gzip · 1,402 lines · 28 unique `[SEC:]` anchors · 38 functions, 42 JSDoc blocks.
Zones: 4/4 — Zone 1 receipt (lines 1–19) · Zone 2 CSS (28–144) · Zone 2 markup (148–260) · Zone 3 logic (263–577) · Zone 4 DOM (579–1399).
CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). P0 page: no AI, no storage, no network, no requests, works from `file://`.
Design B "Signs": `body class="tool hue-text"`; band category "File & Text"; workspace card; `.keep` (Download + Inspect Annotated Source); prose; footer ledger link + 2 closed `<details>`; light and dark themes; 320/768/1280 px.

## Tag table (line numbers in src/collage-maker.html)

| Tag | Line | What it marks |
| --- | :-: | --- |
| `[LIMIT]` | 265 | 24 images per join; gap 0–80 px; canvas side ≤ 16384 px, area ≤ 100 MP; preview 560×300 (max 2×); file ≤ 50 MB; name base ≤ 110 chars |
| `[ASSUME]` | 368 | Layout math and limits match live `assets/join.js` `computeLayout` (reviewer can diff the block) |
| `[SECURITY]` | 529 | Untrusted file name used only as a download attribute value, after sanitizing |
| `[SECURITY]` | 961 | Untrusted picked/dropped files: type check, 50 MB cap, decode skip; names/messages via `textContent` only |
| `[DECISION]` | 962 | 50 MB per-file cap new in v2 (live had none); bounds decode memory |
| `[SECURITY]` | 1066 | PNG blob and `blob:` URL only; local download anchor, nothing leaves the page |
| `[DECISION]` | 1168 | Reset only resets layout, gap and color (live behaviour); Clear all removes images |
| `[DECISION]` | 1319 | Escape wipes loaded images (same as Clear all); live had no Escape key |

`[TODO-REVIEW]`: none. `[PERF]`, `[MODEL]`, `[FALLBACK]`: none (P0 page, no model).

## Features kept vs live (`v1-site\ImageGridJoiner\assets\join.js` + `app.js`)

- Kept: layouts Side by Side / Top to Bottom / 2-Column Grid; gap 0–80 px (default 16); background color (default `#ffffff`); live preview canvas (max 560×300, max 2× upscale); multi-file picker and drag/drop; `createImageBitmap` with `Image` fallback; Add images (append); up/down reorder with focus recovery; remove one; Clear all; 24-image cap with extra-file message; skip non-image / bad files with a message; canvas guard (side > 16384 px or area > 100 MP); full-size PNG download through `canvas.toBlob`; name `<first>-joined.png` (sanitized); aspect ratio kept; odd grid cell filled with the background color; transparent PNG areas show the chosen background.
- Added for v2: 50 MB per-file cap (`[DECISION]`); Escape = Clear all; all text in one `MSG` object.
- Dropped: ads and ad slots, shared site header/settings panel, JSON-LD, service worker, related links, `window.JoinTool` global (live modules merged into one file).
- `[DECISION]` The download name keeps the live pattern `<first-name>-joined.png` (sanitized), not a fixed `helpercove-*.png` name.

## Self-check (temp copy in `hc-scratch/sbx-collage-maker`, outside the repo)

- `node --check`: pass. Static: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/storage/`fetch`/XHR/Worker; the only `http` links are GitHub source and ledger links.
- Headless Chromium from `file://`, network off: 62/62 checks pass, 0 requests, 0 page/console errors, 0 CSP violations.
  Idle state; 2 PNGs by picker → `Output: 316 × 100 px`, preview pixels (red image, white gap); vertical → `200 × 316`; gap 0 and 80; color output; PNG download 200 × 380 (vertical, gap 80, green) with name `first photo-joined.png`; reorder → name `second-joined.png`; grid with 3 images → `416 × 316` and pixels (blue top-left, red cell 2, white gap, white empty cell, green row 2); Reset keeps images; remove; Clear all → "Cleared."; `.txt` skipped message; hostile name stays text and download name is sanitized; 51 MB file skipped with message; 25 files → 24 loaded, extra skipped message, then full message; Escape clears; theme light/dark; no sideways scroll at 320/768/1280; contrast ≥ 4.5 in light and dark; too-large guard (2 × 12000 px wide) disables download with a message and recovers when switched to vertical.
- Not run: repo gate (the router runs it), real OS file picker, screenshot review.
