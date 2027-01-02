# fancy-text-generator — build report (batch-41, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/fancy-text-generator.html` — 1 file, 955 lines, 52,061 B raw / 15,953 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); the SHA line in the page says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-21), Zone 2 CSS (L29-130) + markup (L134-220), Zone 3 logic (L223-623), Zone 4 controller (L625-951).
- **Functions:** 21 named functions (2 are setup IIFEs: `initTheme`, `hideWebOnlyOnFile`), each with a JSDoc header; event handlers are named and carry headers; inline promise/array callbacks are anonymous.
- **`[SEC:]` anchors:** 45, all unique and lowercase, each block under ~60 lines (style tables are one anchor per table, 8 lines each).
- **CSP:** P0 exact (L27): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network, no library, no font files.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 508 (text mapped code point by code point, rendered with textContent), 699 (DOM rows built with textContent only), 772 (temporary textarea copy fallback, removed at once) |
| `[LIMIT]` | 225 (`MAX_CHARS` 2,000 code points) |
| `[DECISION]` | 536 (partial = fewer than half of Unicode letters; digits ignored), 599 (over-limit cut for preview only, original count in note) |
| `[ASSUME]` | 247 (code point values follow Unicode 15.1; unmapped slots are null) |
| `[TODO-REVIEW]` | none |

## What was built vs the spec

- All 19 styles in the fixed order: Bold, Italic, Bold Italic, Sans Bold, Sans Italic, Sans Bold Italic, Script, Bold Script, Fraktur, Bold Fraktur, Double-Struck, Monospace, Small Caps, Superscript, Subscript, Circles, Fullwidth, Strikethrough, Underline. No library, no font file; own mapping tables built from Unicode 15.1.
- Every mapped table has 62 slots (A–Z, a–z, 0–9) with `null` holes written explicitly: Italic `h` = U+210E; Script B/E/F/H/I/L/M/R and e/g/o; Fraktur C/H/I/R/Z; Double-Struck C/H/N/P/Q/R/Z; digits null for italic, bold italic, sans italic, sans bold italic, script, bold script, fraktur, bold fraktur, small caps, superscript/subscript letters; Small Caps Q and X null; combining styles use null tables plus mark U+0336 (strikethrough) or U+0332 (underline) on every non-space code point.
- Pure DOM-free functions: `STYLES`, `STYLE_TABLES`, `sampleInput`, `codeSlot`, `findStyle`, `applyStyle` (throws `Unknown style: <id>`), `isPartial`, `applyAll`, `copyAllRows`, `compute`. Iterates with `Array.from`, never splits surrogate pairs. Unmapped characters (punctuation, emoji, CJK, Arabic, accented letters) pass through unchanged.
- Controller: text box default `Hello World`, live update with 150 ms debounce; fixed-order results with label, `dir="auto"` styled text, Copy button; partial rows dimmed with a `partial` tag (still copyable); "Show only styles that work for my text" filter with a note; empty prompt "Type or paste text to see 19 copy-ready styles."; whitespace-only note; over 2,000 code points cut to 2,000 with a note giving the original count; Copy all plain-text list `Label: styled text` (disabled with no rows); Copy uses `navigator.clipboard.writeText` with a select + `execCommand("copy")` fallback; status "Copied <label>." / "Copied all styles." or "Copy blocked — select the text and copy manually."; Reset restores the sample text and default toggle; theme toggle; saved-copy (`file://`) hides `[data-web-only]`.
- Page: Design B "Signs" shell, `body class="tool hue-text"`, category band link to `writing-tools.html` ("Writing and text"), `.keep` with Download + Inspect Annotated Source, prose with how-to, limits and privacy, the 3 spec FAQs as closed `<details>`, footer with ledger link and 2 closed panels. SEO title `Fancy Text Generator — 19 Copy-and-Paste Text Styles` (52 chars) and meta description match the spec.

## Self-check

- `node --check` on the page script (temp copy outside the repo): PASS.
- Static scan of own code: 0 `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, storage, `fetch(`, `XMLHttpRequest`, `Math.random`, external scripts/styles.
- Node test of Zone 3 (temp script outside the repo): 49 checks pass — all 11 spec cases (A bold U+1D400, z bold U+1D433, 0 bold U+1D7CE, B script U+212C, H fraktur U+210C, R fraktur U+211C, C double-struck U+2102, Z double-struck U+2124, monospace `Hello 123`, a italic U+1D44E, h italic U+210E, é unchanged + partial true, half-mapped not partial, ab underline U+0332 with spaces unmarked, strikethrough U+0336, 😀 hi bold, 2,001 code points cut to 2,000 with original count), empty and blank states, non-string input, 19 rows, partial filter hides 17 rows for `é` and keeps strike/underline, `copyAllRows`, unknown style error, table lengths and mapped-slot counts, Small Caps `Hello World`, circles digits, fullwidth, sub/superscript digits.
- Headless Chromium on `file://` (temp script outside the repo): 31 checks pass — 19 rows, first row Bold `𝐇𝐞𝐥𝐥𝐨 𝐖𝐨𝐫𝐥𝐝`, empty prompt, whitespace note, `é` gives 17 partial rows and 17 tags, onlyMapped leaves 2 rows with the hidden note, 2,001-char truncation note and 2,000-char styled text, Reset text/status/focus, row copy status "Copied Bold.", Copy all status "Copied all styles.", theme toggle, `aria-label` "Copy Bold", `dir="auto"`, no sideways scroll at 320 px and 768 px, 0 console/page errors, 0 external requests.
- Not run: the repo gate (`build_and_stamp.py` / Playwright suites) is left to the router after this hand-off; real copy/paste into other apps and Firefox/Safari visual check not run.

## Notes and decisions

- `[DECISION]` This is a new climb page: there is no old live copy, so the spec is the source of truth for all behavior, copy and limits.
- `[DECISION]` Small Caps maps uppercase and lowercase letters to the small-cap letter and uses `null` for Q and X (no small-cap X in Unicode; spec names small-cap Q as null). Superscript and subscript map only the code points Unicode provides (plus digits), with all other letters and uppercase left unchanged per the spec example.
- `[DECISION]` Over-limit text is not blocked at the text box; `compute` cuts the preview to 2,000 code points and the visible note gives the original count, so the user is never silently changed without a message.
- `[IMPROVE]` Copy uses the clipboard API when the browser allows it and a temporary off-screen textarea with `execCommand("copy")` otherwise, so it still works from `file://`.
