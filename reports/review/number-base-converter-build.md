# Build report - number-base-converter (batch-18, Step 1)

- File: `src/number-base-converter.html` - 46,609 B raw / 14,169 B gzip, 858 lines
- Zones: Zone 1 Y, Zone 2 Y (CSS + Markup), Zone 3 Y, Zone 4 Y. Named functions: 27 (all with JSDoc). `[SEC:]` anchors: 14.
- CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`); no external resources. Builder: Freebuff subagent (Step 1 BUILDER / SELF_SMOKE), 2026-12-27.
- Source: live HelperCove engine Row 479 (`v1-site/NumberBaseConverter/assets/convert.js`, `app.js`).

## Tag table (line numbers)
| Tag | Line | Note |
| :--- | :-: | :--- |
| `[LIMIT]` | 255 | MAX_DIGITS caps the digits of one number; BigInt keeps each conversion exact. |
| `[LIMIT]` | 257 | MAX_INPUT_LENGTH caps the raw text box (digits + group separators + sign); matches maxlength on #value-input. |
| `[LIMIT]` | 259 | MIN_BASE and MAX_BASE bound every base value, including the custom base box. |
| `[LIMIT]` | 262 | GROUP_BIN and GROUP_HEX are the reading-group sizes (bits per group / digits per byte). |
| `[ASSUME]` | 266 | BigInt is available (all current browsers); a 256-digit base-36 value is at most 1324 bits, so conversion stays fast. |
| `[DECISION]` | 267 | Whole numbers only (no fractional digits); matches the live tool and keeps BigInt exact. |
| `[SECURITY]` | 334 | Parses user digits into a BigInt; length is checked before the loop and no eval is used. |
| `[SECURITY]` | 589 | Builds the error list with createElement + textContent only; message text comes from MSG. |
| `[SECURITY]` | 615 | Clipboard write with a manual textarea fallback; touches only result text, never user markup. |
| `[SECURITY]` | 689 | Renders all result text with textContent; number text is never parsed as markup. |

No `[TODO-REVIEW]` left.

## `[SEC:]` anchors (line ranges for reviewers)
`constants` 254-304, `parse-base` 305-332, `parse-digits` 333-371, `compute-base` 372-440, `compute` 441-506, `describe` 507-553, `dom-refs` 554-587, `render-errors` 588-613, `copy` 614-666, `state` 667-687, `render` 688-727, `events` 728-788, `theme` 789-838, `web-only` 839-854

## Features kept / added / dropped vs live
- Kept: number text box (spaces and underscores as group separators, one leading minus); base select binary / octal / decimal / hexadecimal / custom 2-36; custom base box shown only for Custom; result cards for bases 2, 8, 10, 16 plus the custom base; bit length, grouped binary (4-bit groups), grouped hex (byte pairs), digit count; per-card Copy and Copy all; inline error list with the bad digit position; Reset to sample 255 in decimal; exact BigInt math up to 256 digits.
- Added: v2 Design B "Signs" shell (theme button, skip link, `.keep` download block, prose, examples table, FAQ, footer panels); Convert via form submit / Enter and live typing; Escape resets to sample; errors in a `role="alert"` box; status line shows headline or error state.
- Dropped: ads and ad script, old site header/footer/settings, breadcrumbs, related links, JSON-LD and meta tags, service worker, external stylesheets/scripts (all inlined).
- Changed: all text in one `MSG` object; ASCII punctuation in messages; card labels match the live tool (custom base 20 shows "Base 20 (base 20)"; standard base via Custom shows "(custom)").

## Self-check done
- Static: CSP meta exact P0; no innerHTML, outerHTML, document.write, eval, new Function, localStorage, sessionStorage, fetch, XMLHttpRequest, Worker or WebAssembly; `node --check` pass.
- Logic: Node `vm` test of Zone 3 - 72/72 pass (live TODO cases 255, 1010 base 2, FF base 16, -10, 0, Z base 36, separators, 999 base 8, G base 16, base 40, 256 ones -> 78-digit decimal and 64 F, 257 digits rejected, empty/blank, "-", "-_1", "- 1", "+1", "1.5", custom card labels, base 2/36 boundaries, base 1/37/2.5/abc rejected, summary text, helpers, 256 Z base 36 = 399 digits / 1324 bits).
- Browser: Playwright Chromium on a temp `file://` copy passed: initial 255 -> 11111111 / 377 / FF, binary 1010, custom 20, base 40 and empty base errors, bad digit G, -ff, blank prompt, 256/257 digits, details toggle, card Copy and Copy all status, Enter submit, Escape, Reset, theme toggle (dark bg #121212), 0 requests, 0 console/page errors, no sideways scroll at 320/768/1280 px (prose table uses `table-layout:fixed` so 320 px does not overflow). Not viewed in a desktop browser.

## Notes
- [DECISION] Whole numbers only (no fractions), same as the live tool; BigInt keeps results exact.
- [ASSUME] BigInt is available (all current browsers); the largest value (256 digits base 36) is 1324 bits.
- [IMPROVE] Custom base cards repeat the base twice in the card label, as in the live UI; left as parity.
