# case-converter — Step 1 build report (Freebuff, 2026-12-26)

File: `src/case-converter.html` — 1,001 lines, 51,739 B raw / 15,139 B gzip.
Tool: Case Converter / Slug Generator (live `/file-and-text/text-case-slug-converter/`, rank 94). Plain P0, no AI, no storage, no network.
Zones: Zone 1 Y · Zone 2 CSS Y · Zone 2 Markup Y · Zone 3 Y · Zone 4 Y. Named functions: 34 (each has a JSDoc header). `[SEC:]` anchors: 38, all unique.

## Risk and review tags (line numbers)
| Tag | Lines | What |
| :-- | :-- | :-- |
| `[LIMIT]` | 273 | `MAX_INPUT_CHARS = 200000` (Unicode code points per conversion) |
| `[DECISION]` | 277 | `EXAMPLE_TEXT` shows small words, an acronym, an accent, a number and an emoji |
| `[DECISION]` | 281 | `UPDATE_FALLBACK_MS = 50` ms timer when animation frames pause (hidden tab, headless browser) |
| `[PERF]` | 688 | at most one `convert()` per frame or 50 ms; 200,000 chars is one pass of normalize + word split |
| `[SECURITY]` | 379 | `splitWords`: NFKD normalize + fixed character-class regexes |
| `[SECURITY]` | 734 | `legacyCopy` helper textarea filled by the value property (never markup), removed after copy |
| `[ASSUME]` | none | — |
| `[TODO-REVIEW]` | none | — |

## Features kept from the live tool (`v1-site\TextCaseSlugConverter`)
- Eight outputs with the same engine rules: Title Case, Sentence case, lowercase, UPPERCASE, camelCase, snake_case, kebab-case, URL slug.
- Outputs update as the user types; per-card Copy button enabled only when that output has text; clipboard API with legacy textarea fallback and success/error status line; Clear button; plain `textContent` rendering.
- Small-word Title Case rule (first, last, after a colon), hyphen/slash compounds, short all-caps acronyms kept when the input has lowercase; sentence starts and pronoun I; identifier outputs split existing camelCase/PascalCase/acronym/snake_case/kebab-case boundaries and strip Latin accents.

## Added
- 200,000-character limit with live character counter (emoji count as one), clear over-limit message.
- Copy all results (labeled summary, header + footer) and Download .txt (`helpercove-case-converter.txt`).
- Load example button; Escape clears everything except while typing in the text area; status clears on typing.
- Memory-only theme toggle (light/dark, follows system until toggled); `[data-web-only]` hidden and brand/category links lose `href` on `file://`.

## Dropped or changed vs live
- Dropped: ads and ad slots, tracking, JSON-LD/FAQ schema, shared site header/settings panel, service worker/offline manifest, `window.CaseTool` global export.
- Changed: Title Case splits only on spaces and hyphen/slash segments (live rule), so `getHTTPResponse` becomes `Gethttpresponse` in Title Case; identifier outputs still split camelCase.

## Self-check (temp copy in `hc-scratch/sbx-case-converter`, repo file byte-identical)
- Static: exact P0 CSP equal to template; one inline script; no remote script/style/image; no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/`localStorage`/`sessionStorage`/`fetch`/`XMLHttpRequest`/worker/wasm; 38 unique anchors; every named function has a JSDoc header with `@returns`.
- Node engine parity vs live `assets/case.js`: 5,190 checks (39 fixed cases + 600 random fuzz), 0 differences. Limit checks: 200,000 allowed, 200,001 rejected; emoji counts as one.
- Headless Chromium from `file://`: 161/161 checks pass. Defaults, live typing, Title Case small words/colon/hyphen/acronym, sentence cases, camel/snake/slug on mixed input, example button, single Copy (clipboard API, legacy fallback, failure message), Copy all summary, Download name and content, Clear, Escape inside/outside the text area, 200,000-char valid input (~0.4 s) and 200,001 over-limit message, emoji counting and emoji-only input, whitespace-only and punctuation-only input, XSS payload shown as text (no injected nodes, no script run), theme toggle, no sideways scroll at 320/768/1280 px in light and dark, tap targets >= 44 px, contrast >= 4.5:1 on all measured pairs, 0 non-file requests, 0 console errors, 0 CSP violations.
- Not run: the repo gate (`build_and_stamp` + Playwright specs; the router runs it after this hand-off), a real OS clipboard write, real screen readers.
