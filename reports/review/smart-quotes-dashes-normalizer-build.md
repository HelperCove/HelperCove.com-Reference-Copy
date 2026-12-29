# Build report — smart-quotes-dashes-normalizer (batch-16, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/smart-quotes-dashes-normalizer.html` — 774 lines; 40,911 B raw / 12,542 B gzip (budget <= 10 MB / <= 3 MB).
- Zones: Z1 Y, Z2 Y (markup + CSS), Z3 Y, Z4 Y. Functions: 22 named + 5 arrow callbacks; 27 JSDoc blocks; 18 unique `[SEC:]` anchors.
- Live source: `v1-site\SmartQuotesNormalizer` (`assets/calc.js` PunctNormCalc, `assets/app.js`). One plain P0 file, no AI, no storage, no network.

## Tag table (line numbers in src/smart-quotes-dashes-normalizer.html)

| Line | Tag | Note |
| :--- | :--- | :--- |
| 246 | [LIMIT] | MAX_TEXT_CHARS = 1,000,000 characters per run; over-limit text is refused before any pass |
| 254 | [DECISION] | Em dash becomes `--`, ellipsis becomes `...`, same as the live tool |
| 335 | [PERF] | normalizeToPlain is one linear pass, O(n) over MAX_TEXT_CHARS |
| 374 | [PERF] | normalizeToTypographic is one linear pass, O(n) over MAX_TEXT_CHARS |
| 443 | [SECURITY] | processText is the single entry for user text; output is plain text only |
| 444 | [LIMIT] | Over-limit input refused with MSG.tooLong |
| 558 | [SECURITY] | legacyCopy helper textarea is created, filled, copied and removed in one call |
| 624 | [SECURITY] | Download Blob URL from plain text only; revoked after the click |
| 692 | [DECISION] | Escape clears the workspace, same as Clear and the template shell |

Anchors: constants 245, messages 266, counts 279, normalize-plain 334, normalize-typographic 361, normalize-typographic-loop 373, normalize 429, process 442, state 462, dom-helpers 470, render 495, mode 539, copy 557, download 623, events-input 661, init 696, theme 709, web-only 758.
No `[TODO-REVIEW]` left open. `[ASSUME]`: none.

## Features vs the live tool
- Kept: To Plain ASCII mode (curly single/double quotes, low-9/reversed variants, en dash -> `-`, em dash -> `--`, minus sign -> `-`, ellipsis -> `...`); To Typographic mode (context straight quotes, `--` -> em dash, spaced ` - ` -> en dash, `...` -> ellipsis); live update on typing; replacement counts (total, quotes, dashes, ellipses); Copy text with clipboard fallback; Clear; character map; tips; FAQ; same element ids (`inputText`, `outputText`, `modePlain`, `modeTypographic`, `countTotal`, `countQuotes`, `countDashes`, `countEllipses`, `copyBtn`, `clearBtn`, `copyStatus`, `countsRow`).
- Added: Download .txt button with fixed file name `helpercove-smart-quotes-dashes-normalizer.txt`; Excel-style `1,000,000` limit message; Escape clears the workspace.
- Dropped: shared site header/settings gear, palette switcher, ad slots, JSON-LD and SEO tags, offline-manifest, localStorage (P0 memory only).
- Rewritten for v2: Design B "Signs" shell, hue-text band, single file with inline CSS/JS; output textarea stays read-only and the input text is never changed.

## Self-check (run on 2026-12-27, temp copy outside the repo)
- CSP meta line equals P0 exactly (`connect-src 'none'`); `node --check` on the inline script: pass.
- Static scan: no innerHTML/outerHTML/document.write/eval/new Function/fetch/XMLHttpRequest/localStorage/sessionStorage/Worker/WASM.
- Node logic checks: 28/28 (plain map, low-9 variants, null/number input, newlines/tabs/CJK, typographic quotes, `'90s`, `dogs'`, `O'Brien`, nested quotes, `--`, ` - `, `...`/`....`/`..`, roundtrip, unknown mode, count labels, non-string, empty, 1,000,001-char refusal, XSS literal).
- Playwright headless on `file://` temp copy: 27/27 checks — initial button states, plain output `"Hello," she said--'it's fine...' - really?` with counts 5/2/1 and total 8, typographic output, literal XSS text, too-long error blanks output, download file name, copy status, Clear, Escape, theme toggle, `[data-web-only]` hidden on file://, no sideways scroll at 320/768/1280 px, 0 non-file requests, 0 console/page errors.
- Full gate (`build_and_stamp.py`, offline + content Playwright): not run here; the router runs it.

## [DECISION] / [IMPROVE] notes
- [DECISION] No storage: a reload starts empty, as with the other plain P0 pages. The live tool had no save feature for text either.
- [DECISION] Escape clears both boxes to match the template shell; the risk is losing typed text, so the message line says "Cleared."
- [IMPROVE] For very long input the transform runs on every keystroke; the 1,000,000-character cap keeps each pass short, and a debounce could be added later if needed.
