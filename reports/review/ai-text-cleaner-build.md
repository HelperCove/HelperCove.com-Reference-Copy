# ai-text-cleaner — build report (batch-41, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/ai-text-cleaner.html` — 1 file, 1,098 lines, 59,878 B raw / 17,601 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); the SHA line in the page says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-19), Zone 2 CSS (L29-131) + markup (L135-248), Zone 3 logic (L251-679), Zone 4 controller (L681-1095).
- **Functions:** 42 named `function` declarations, each with a JSDoc header directly above, plus inline callbacks (JSDoc count 46 including the theme handlers).
- **`[SEC:]` anchors:** 28, all unique, each block under 60 lines. Risk tags: 2 `[LIMIT]`, 9 `[DECISION]`, 7 `[SECURITY]`, 0 `[ASSUME]`, 0 `[TODO-REVIEW]`.
- **CSP:** P0 exact (L25): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No model meta, no external assets, no storage, no network.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 327 (HTML parse/regex), 362 (entity decode), 386 (invisible char regex), 406 (punctuation regex), 427 (line join regex), 445 (Markdown regex), 468 (emoji regex) |
| `[LIMIT]` | 253 (`LIMITS`: input 200,000 chars, preview 4,000 chars, debounce 150 ms), 590 (preview slice) |
| `[DECISION]` | 257 (all text in `MSG`), 273 (sample text), 328 (htmlTags count vs spec table), 389 (unusual spaces count as replacements), 470 (keep © ® ™), 491 (trim always runs), 510 (pipeline order), 591 (preview is read-only), 683 (memory-only state) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

limits 252 · messages 256 · sample 272 · options 276 · presets 297 · html-strip 326 · entity-decode 361 · invisible 385 · punctuation 405 · pdf-breaks 426 · markdown 444 · emojis 467 · whitespace 490 · analyze 509 · badges 548 · hidden-scan 589 · counts 633 · state 682 · dom-refs 686 · preset-ui 734 · badge-render 750 · hidden-render 769 · run 783 · actions 821 · events 934 · init 1005 · theme 1034 · web-only 1083

## What was built vs the spec

- Default sample (spec text, escaped), seven rule switches in the spec order and defaults (first four on, last three off), live cleaning with 150 ms debounce, character/word/line counters under both panes (characters via `Array.from`).
- Presets: "Clean AI Text", "Fix PDF Copy-Paste" (default), "Strip Hidden Unicode"; the current preset name shows beside the buttons and changes to "Custom" when switches match no preset.
- Buttons: Paste (clipboard readText when allowed, inline message when blocked), Load sample, Clear, Copy (`navigator.clipboard.writeText` with select + `execCommand("copy")` fallback and inline "Copied!"), Download `.txt` as `helpercove-cleaned.txt`, Reset (default preset + sample). Copy and Download stay disabled while output is empty.
- Pure pipeline `analyzeText` in the fixed order: HTML strip (`DOMParser`, script/style/noscript/template removed, `body.textContent`; regex + entity fallback when no DOM), invisible/unusual characters, punctuation, PDF line breaks, Markdown, emoji, whitespace. Audit badges use the spec wording, tones hidden/fix/ok, and "No changes needed" when nothing changed; empty input gives no badges.
- Hidden-character preview: read-only tokens for all 21 listed characters, `[↵]` for CR/LF/CRLF, counts for hidden characters, unusual spaces and line breaks, truncation note after 4,000 characters. Preview never changes the cleaned output.
- Input over 200,000 characters shows "Input is limited to 200,000 characters — nothing changed" and keeps the previous output.
- Page: Design B "Signs" shell, `hue-text`, category link `writing-tools.html` ("Writing and text"), `.keep`, prose with the spec FAQ answers, footer with the two closed panels; theme toggle and file:// hiding of `[data-web-only]` from the shared pattern. No AI model, no storage, no network.

## Self-check

- `node --check` on the extracted app script: PASS. Static scan of the script: 0 matches for innerHTML, outerHTML, document.write, eval, new Function, localStorage, sessionStorage, fetch, XMLHttpRequest, WebSocket, sendBeacon, alert, confirm, prompt, Math.random.
- Node test of Zone 3 on a temp copy outside the repo: all spec cases 1-11 pass for output and named counts (test 9 output `Hello world`; see decision below for `htmlTags`), plus presets/Custom matching, empty input, `cleanText`, sample output (188 chars, 3 lines), badge list for the sample, preview tokens/counts and the 4,000-character truncation flag, list/numbered-item line breaks kept, CRLF handling, HTML fallback with script removal and entity decoding, emoji ZWJ/skin-tone/flag/keycap removal with © ® ™ kept.
- Headless Chromium (`file://`): default sample cleans to 188 chars and shows 9 badges, counters and preview tokens (Hidden 3, Unusual spaces 1, Line breaks 6); preset Clean AI Text applies and marks `aria-pressed=true`; Clear empties output and disables Copy; Reset restores Fix PDF Copy-Paste, 9 badges and the sample; theme toggles light/dark; 200,001-char input shows the limit message and keeps the old output; live debounce cleans a typed input; no sideways scroll at 320 and 768 px; rule labels are 44 px high; 0 console errors, 0 page errors, 0 external requests; `[data-web-only]` elements are hidden on file://.
- Not run: Copy, Paste and Download click paths in the browser (clipboard/downloads need permissions; logic reviewed only), the repo gate and Playwright suites (left to the router), Firefox/Safari visual check.

## Notes and decisions

- `[DECISION]` Spec test case 9 lists `htmlTags 3` for `<p>Hello <b>world</b></p>`, but the rule "count `<[^>]*>` tags" gives 4 for that input (four tags). The rule is kept; the output `Hello world` matches the table.
- `[DECISION]` `normalizeOptions` fills missing switches with the spec defaults, so `analyzeText(text, { stripMarkdown: true })` also runs the default-on rules. Callers that want one rule only pass all seven keys; the UI always passes all seven.
- `[DECISION]` ©, ® and ™ are `Extended_Pictographic` in Unicode, so a match made only of them (plus U+FE0F) is kept, as the spec requires.
- `[DECISION]` "Trimmed N trailing-space line(s)" counts every line with trailing spaces or tabs, including the last line; the whole-text trim always runs even when the collapse switch is off.
- `[DECISION]` The spec badge list has no badge for a change made only by the whole-text trim; in that case the cleaned text changes but the badge row stays empty.
- `[IMPROVE]` None.
