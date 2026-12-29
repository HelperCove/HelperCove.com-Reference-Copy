# signature-generator build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-26)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26.
File: `src/signature-generator.html` — 1,737 lines, 78,877 B raw / 21,431 B gzip.
Zones: 4/4. Named functions: 66, all with a JSDoc header. `[SEC:]` anchors: 35, unique. One `MSG` object. `textContent` only; P0 CSP exact; no network, no storage, no eval.
Simulated dist (minify + stamp on a scratch copy): 45,737 B raw / 13,569 B gzip, sha `be9241951598…` (the gate sets the real values).

## Anchor blocks (line ranges, grep `[SEC:`)
[SEC:constants] 273-300 · [SEC:styles] 301-324 · [SEC:inks] 325-334
[SEC:messages] 335-367 · [SEC:file-name] 368-415 · [SEC:parse-name] 416-430
[SEC:parse-size] 431-476 · [SEC:compute-canvas] 477-537 · [SEC:compute-path] 538-581
[SEC:parse-draw] 582-604 · [SEC:parse-ink] 605-624 · [SEC:compute-pen] 625-639
[SEC:compute-background] 640-663 · [SEC:compute-summary] 664-689 · [SEC:state] 690-713
[SEC:dom-refs] 714-741 · [SEC:render-status] 742-766 · [SEC:render-name] 767-818
[SEC:render-checker] 819-847 · [SEC:render-canvas] 848-870 · [SEC:render-type] 871-934
[SEC:render-draw] 935-986 · [SEC:events-draw] 987-1068 · [SEC:render] 1069-1079
[SEC:export-png] 1080-1147 · [SEC:copy-summary] 1148-1222 · [SEC:events-mode] 1223-1257
[SEC:events-style] 1258-1353 · [SEC:events-ink] 1354-1435 · [SEC:events-bg] 1436-1464
[SEC:events-pen] 1465-1535 · [SEC:events-form] 1536-1597 · [SEC:theme] 1598-1647
[SEC:web-only] 1648-1660 · [SEC:init] 1661-1729

## Risk and review tags
| Line | Tag | Note |
|---|---|---|
| 278 | [LIMIT] | `CANVAS_MAX_WIDTH = 4096` px |
| 279 | [LIMIT] | `CANVAS_MAX_HEIGHT = 2048` px |
| 297 | [LIMIT] | `MAX_STROKES = 200` strokes per signature |
| 298 | [LIMIT] | `MAX_POINTS = 12000` stored points per signature |
| 820 | [DECISION] | checkerboard on a second canvas (no CSS gradient); exported PNG stays transparent; cached per wrap size [PERF] |
| 936 | [PERF] | each pointer move redraws at most 12,000 points; moves under `MOVE_EPSILON` are skipped |
| 1085 | [SECURITY] | blob/data PNG download via a temporary `<a download>` link; fixed file name |
| 1149 | [DECISION] | Copy summary added on top of the live tool; fixed wording in `MSG` + `summaryText` |

No `[TODO-REVIEW]` and no `[ASSUME]` left open.

## Features kept / added / dropped vs live
- Kept: Type mode (name 1-60 chars after trim, styles Classic cursive / Slanted script / Bold brush, sizes 32/48/64/96 px, 4 ink presets + custom #RGB/#RRGGBB, transparent or white background, 2x PNG); Draw mode (pointer/touch/stylus, pen 1-12 px default 4, Undo last stroke, Clear, midpoint-quadratic smoothing, 640x280 CSS px exported 1280x560); checkerboard preview; output pixel size; Download PNG disabled until a valid signature exists; Reset; UTC date in names (`helpercove-signature-<slug>-<YYYYMMDD>.png` type, `helpercove-signature-<YYYYMMDD>.png` draw or empty slug).
- Added: Copy summary button (plain-text settings summary, clipboard with textarea fallback); Escape resets when focus is not in a field; swatch/style/size/bg buttons expose `aria-pressed`; name errors only for 61+ chars (empty start is silent).
- Dropped: ads, tracking, shared header/footer, breadcrumb, JSON-LD and related-tool links (live site parts).

## Self-check (scratch copy under hc-scratch/sbx-signature, outside the repo)
- Stand-in build: `build_and_stamp` helpers accept the page as P0, CSP survives minify, one `PENDING_STAMP` replaced, stamp verifies; `node --check` on the script passes.
- Headless Chromium on the stamped copy from `file://`: 60/60 checks passed — defaults, empty state, trimmed name, 61-char error, 60-char OK, styles/sizes, swatches, 3/6-digit hex, bad-hex hint + blur restore, background, copy status, PNG download names and PNG IHDR size (type dims match; draw 1280x560), draw/undo/clear/pen, reset, Escape, theme toggle, no sideways scroll at 320/768/1280 px, 0 network requests, 0 console/page errors, `.keep` hidden on `file://`.
- Edge checks: 60 × "W" at 96 px fits the cap (4061 × 273 px); non-Latin or symbol-only names fall back to `helpercove-signature-<UTC date>.png`; accented names are slugged (`jose-nunez`).
- Not run here: the repo gate (router runs it), a real OS clipboard read (status shows copied or the fallback message).

## [DECISION] / [IMPROVE] notes
- [DECISION] Name field keeps the live `maxlength="80"` so 61-80 chars show the error; the rule stays 60 after trim.
- [DECISION] Ink field applies valid hex while typing but is only rewritten on blur or swatch click (the user can type a full hex).
- [DECISION] Stroke limits 200 strokes / 12,000 points ([LIMIT]); a status line says "Signature is full" when hit.
- [DECISION] Canvas labels stay sampled from `MSG`; theme is memory only; no storage.
- [IMPROVE] Cursive stacks depend on fonts on the device (same as live); Draw mode is the exact-shape option.
