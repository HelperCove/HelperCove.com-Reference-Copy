# readability-checker — build report (batch-40, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **File:** `src/readability-checker.html` — 802 lines, 46,659 B raw / 14,145 B gzip. No library (plain browser JavaScript).
- **Zones:** Y — Zone 1 receipt (L1-24), Zone 2 CSS (L33-214) + markup (L218-612), Zone 3 pure engine (L616-775), Zone 4 controller (L779-798).
- **Functions:** 26 named functions and handlers, each with a JSDoc header.
- **`[SEC:]` anchors:** 26, all unique.
- **CSP:** exact P0 line (L31): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No external resources, no storage, no worker/wasm.
- **Shell:** Design B "Signs" from `src/template-master.html` (category band, workspace card, `.keep`, prose, footer ledger link + 2 closed `<details>`), `body class="tool hue-text"`, light + dark themes. No ads.

## Risk tags (line numbers)

| Tag | Line | Where |
|---|---|---|
| `[LIMIT]` | 250 | `[SEC:limits]` MAX_CHARS 200,000: longer drafts are cut and the note is shown |
| `[DECISION]` | 255 | `[SEC:syllable-exceptions]` 85-word exception map (spec list + common extras; spec asks 70+) |
| `[ASSUME]` | 271 | `[SEC:abbreviations]` lowercase abbreviation lists as named in the spec |
| `[SECURITY]` | 275 | `[SEC:word-pattern]` Unicode word token regex (letters, digits, apostrophes, hyphens, dotted forms, numbers) |
| `[SECURITY]` | 278 | `[SEC:pattern-mask]` angle-bracket spans masked before word counting |
| `[DECISION]` | 281 | `[SEC:messages]` one MSG object holds every user-facing string |
| `[DECISION]` | 620 | `[SEC:state]` draft and results stay in page memory only |

`[TODO-REVIEW]`: none.

## `[SEC:]` anchor index

limits 249 · syllable-exceptions 254 · abbreviations 270 · word-pattern 274 · pattern-mask 277 · messages 280 · words 319 · token-before 333 · sentence-boundary 348 · sentences 385 · syllables 418 · analyze 447 · format 501 · grade-band 542 · ease-band 560 · guidance-note 579 · status 598 · state 619 · render 638 · refresh 670 · events-input 681 · events-actions 692 · theme 730 · init-theme 743 · web-only 779 · events-init 792

## Built vs spec

- **Kept:** paste-only textarea with the spec placeholder, live update on input, Load sample and Clear (≥44 px), input cap 200,000 characters with the exact note, empty/punctuation-only placeholder state, Flesch-Kincaid Grade Level (clamped at 0 for display), Flesch Reading Ease (clamped 0-100), band labels and guidance notes, summary counters (words, sentences, estimated syllables, average sentence length, average syllables per word, long-word share), short-text warning, honest limits note, exact SEO title and meta description, 3 FAQs, 68-char title without "v2".
- **Pure functions (Node-testable):** `getWords`, `splitSentences`, `countSyllables`, `analyzeText`, `gradeBandLabel`, `readingEaseLabel`, `gradeNoteFor`, `formatStatus`, plus `fmtFixed`, `fmtUnit`, `fmtCount`, `tokenBefore`, `isBoundary`.
- **Constants:** `MAX_CHARS`, `SAMPLE_TEXT`, `SYLLABLE_EXCEPTIONS`, `ALWAYS_ABBREVIATIONS`, `END_ABBREVIATIONS`, `WORD_RE`, `TAG_MASK_RE`, `MSG`.
- **Dropped vs v1:** site shell ads, localStorage draft, network; the page is a new v2 single file. No file upload (v1 has none).

## Self-check

- `node --check` on the extracted script: PASS. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function` and 0 storage/network sinks.
- Engine tests in Node (temp file outside repo): spec cases 1-11 PASS — T1 41 words / 5 sentences / 58 syllables / 1 long word / grade 4.3 / ease 78.8; T2-T5 words, sentences, syllables and bands; T6-T7 placeholder; T8 syllable words (1, 5, 4, 2, 2, 1, 2, 1, 1, 1, 2, 2); T9 formatting; T10 literal markup text = 2 words; T11 8,200 words / 1,000 sentences; over-cap note; alias/map size.
- Playwright on `file://` src (temp script outside repo): 0 external requests, 0 page errors, 0 console errors, 0 CSP violations; placeholder then Load sample -> `41 words, 5 sentences. Grade 4.3. Reading ease 78.8.`; Clear and punctuation-only -> placeholder; `<b>Hello</b> world.` -> 2 words, 1 sentence; 1,000-sentence draft updated in ~152 ms; over-cap note shown; theme toggles; 2 footer details closed; no sideways scroll at 320 px; every visible control ≥24 px.
- Not run: full gate, T42 accessibility script, Big 5 browser suite (router runs the gate). Accessibility checked by hand: one h1, no skipped heading levels, labels, live status, keyboard focus.

## Decisions / notes

- `[DECISION]` The spec asks for a 70+ word exception map and lists 40 words. The map keeps all 40 and adds 45 common extras (85 total); no extras change the spec test values.
- `[DECISION]` `<b>Hello</b> world.` must count as 2 words per test 10, so angle-bracket spans are masked before word counting (`TAG_MASK_RE`); this is counting only and never HTML parsing.
- `[ASSUME]` The cap slices the draft at the first 200,000 characters before counting; the note stays visible while the textarea holds more.
- `[IMPROVE]` none open.
