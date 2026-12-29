# Build report — HTML Tag Stripper (`html-tag-entity-stripper`), batch-20

- Built by: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27.
- File: `src/html-tag-entity-stripper.html` — 986 lines, 48,945 B raw / 14,691 B gzip.
- Zones: 1 receipt Y · 2 CSS+Markup Y · 3 Pure Logic Y · 4 DOM Controller Y (markers match template-master.html).
- Functions: 42 named, each with a JSDoc header; anchors: 26 unique `[SEC:]` lines; CSP: exact P0 meta (`connect-src 'none'`).
- Design B "Signs": body class `tool hue-text`; band (File & Text), workspace card, `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link + 2 closed `<details>`; light/dark from template tokens only.

## Risk tags

| Tag | Lines |
|---|---|
| [SECURITY] | 335 `[SEC:decode-dom]` escape `</textarea` + inert DOMParser; 525 `[SEC:strip-parse]` inert DOMParser text walk only; 544 `[SEC:fallback-strip]` regex on plain string only; 746 `[SEC:copy]` temporary textarea fallback |
| [LIMIT] | 208: MAX_INPUT_CHARS = 2,000,000 characters; larger input shows MSG.tooLong and clears output |
| [DECISION] | 218: all script-written text in one frozen MSG object; 636: output, timer id and theme choice in memory only, no storage; 872: Escape clears the form like the template |
| [ASSUME] | none |
| [TODO-REVIEW] | none |

## Features vs live copy (`v1-site/HTMLTagStripper`)

- Kept: two modes (Strip Tags to Text, Decode HTML Entities); live render on input and mode change (120 ms debounce); inert DOMParser body walk with block to new line, br/hr to at most one blank line, ul/ol bullets and numbers with two-space nesting, td/th spacing, pre whitespace, script/style/noscript/template skipped; entity decode via DOMParser textarea RCDATA trick (single pass, `</textarea` escaped) with table fallback (named table, decimal/hex numeric, Windows-1252 C1 map, U+FFFD for invalid); normalize blank lines; stats characters / words / lines; Copy with Clipboard API + temp-textarea execCommand fallback and status messages; Clear; output only through textarea.value and textContent.
- Added: `Clean text` button (explicit action + "Cleaned on your device."), `Copy result` label, mode radios in a labelled fieldset styled as chips, Escape clear, 2,000,000-character cap with named message, own-property entity/tag lookup (`&constructor;` and `<constructor>` no longer match), Design B shell and page prose.
- Dropped: ad slots and ad scripts, `theme-init.js`/site header/settings/theme/site scripts, FAQPage/WebApplication JSON-LD, shared footer links, service worker. No storage, no network.

## Self-check (source page opened from `file://`; scripts in `v1-site/hc-scratch/sbx-html-tag-entity-stripper/`)

- Static: exact P0 CSP meta; 26 anchors unique; all JS ids exist; every named function has a JSDoc header; `node --check` on the inline script rc 0; no innerHTML/outerHTML/document.write/insertAdjacentHTML/eval/new Function/localStorage/sessionStorage/fetch/XHR/worker/wasm/external resource; only 3 https refs (CSP text, source link, audit link).
- Headless Chromium smoke (81 checks, 81 pass; offline context, file://): 0 external requests, 0 console/page errors; default empty state, copy disabled, stats "0 characters · 0 words · 0 lines"; strip `<p>Hello &amp; welcome</p>` to `Hello & welcome`; headings/br, ul/ol, nested list, table cells, pre, comments, skipped script/style/noscript/template, whitespace collapse, entities once, malformed HTML, stray angle; XSS input stays text, no injected element, no request, no script run; decode mode keeps tags as text, single pass, numeric/named decode, unknown and inherited names unchanged, `</textarea><script>` stays text; mode switch, Clean button, Copy status, Clear, Escape, over-limit error, 2000-paragraph input (2000 lines), theme toggle + labels; contrast >= 4.5:1 on body/band/stats/main button in light and body/band in dark; no sideways scroll at 320/768/1280 px; details closed and web-only hidden on file://.
- Node fallback logic (24 checks, 24 pass; Zone 3 run without DOMParser): table decoder, numeric edge codes, inherited names, fallback strip, stats, constants.
- Not run: dist build/stamp and repo Playwright gate (router runs after Step 1); live-vs-built diff test not scripted.

## [IMPROVE] / [DECISION] notes

- [DECISION] DOMParser is used only on inert documents; text is copied out as text nodes, never inserted into the live page.
- [DECISION] Escape clears the form; typing a literal `&amp` without `;` in Decode mode follows the browser parser and becomes `&` (same as live).
- [IMPROVE] Fallback strip uses regex approximations (ordered-list numbering simplified) and runs only when DOMParser fails.
