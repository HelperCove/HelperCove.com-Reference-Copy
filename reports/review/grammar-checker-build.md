# Grammar Checker — build report (Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE) — 2026-12-27
File: `src/grammar-checker.html` — 1,478,164 B raw / 695,775 B gzip — 1,656 lines
Zones: Y (Zone 1 receipt with `PENDING_STAMP`; Zone 2 CSS + markup; Zone 3 pure logic; Zone 4 DOM controller; all markers present)
Functions: 64 `function` declarations; anchors: 66 `[SEC:]` anchors, all unique
CSP: exact P0 string from `src/template-master.html` (compared by script: equal). No `wasm-unsafe-eval`.

## Tag table (line numbers)
| Tag | Line | Meaning |
| --- | ---: | --- |
| `[SECURITY]` | 395 | Decode reads a fixed inline string, never user input; plain object keys only. |
| `[SECURITY]` | 497 | Skip-range regex has no nested quantifiers; input caps at 50,000 characters. |
| `[SECURITY]` | 532 | Spelling reads user text as data; results are strings, never HTML. |
| `[SECURITY]` | 750 | Analyze input is user text; results are plain data for `textContent`. |
| `[SECURITY]` | 1198 | Issue rows reach the page only through `createElement` and `textContent`. |
| `[LIMIT]` | 241 | MAX_CHARS 50000, MAX_CUSTOM_WORDS 200, MAX_CUSTOM_WORD_LEN 40, MAX_SUGGESTIONS 5, MAX_SUGGEST_WORD_LEN 24, MAX_HISTORY 30, MAX_SAFE_PASSES 4, MAX_DICT_PREFIX 35, SNIPPET_MAX 60. |
| `[LIMIT]` | 381 | 370,105 words (dwyl/english-words `words_alpha.txt`, The Unlicense) front-coded into one 1,397,914-char string. |
| `[DECISION]` | 382 | Full word list packed inline (about 1.4 MB), no fetch, no separate file; page stays under the 3 MB raw budget. |
| `[DECISION]` | 912 | All state in memory (rules, ignore lists, My words, undo). No storage API; reload starts clean. |
| `[PERF]` | 383, 394, 1062 | Decode once on the first check only; about 395 ms for 370,105 words in Node. |
| `[PERF]` | 496, 749, 1127, 1530 | One regex pass per rule; analyze 50,000 chars 206 ms, applyAllSafe 256 ms in Node; input re-check after first Check. |
| `[TODO-REVIEW]` | — | none |
| `[ASSUME]` | — | none |

## Features kept vs live (`v1-site\GrammarSpellChecker`)
- Kept: offline spelling against the full 370,105-word list; 8 rules with toggles, description and example each (5 on by default + `wordiness`, `curlyQuotes` optional); suggestions (edit distance 1, up to 5, first one is the Fix); issues list with badge, before/after snippets, plain-language message, Fix / Ignore / Ignore this rule; Apply all safe fixes (up to 4 passes); Undo; Copy corrected text; Clear; My words; summary line ("N in M words: ..."); 50,000-char cap; dictionary word count; URLs/emails skipped; contractions, acronyms and possessives skipped.
- Added: read-only "Corrected text (preview of safe fixes)" box (`#tool-output`, refreshed on every check/fix); Undo history (30 steps); hyphenated custom words accepted as a whole token; Enter in My words adds the word; visible character counter; loading note while the dictionary decodes; Enter/UX messages in one `MSG` object; footer ledger link + 3 plain funding links; `.keep` download block.
- Changed / dropped: `fetch('assets/vendor/.../words_alpha.txt')` and lazy load -> inline front-coded list decoded on first check (same 370,105 words); `localStorage` of My words and ignored rules -> memory only; Print report + print-only section -> dropped; ads, Google ad script, JSON-LD, shared site header/footer/theme script/styles, offline manifest -> removed; design B "Signs" tokens and shell replace old styles.

## Self-check (temp copy outside the repo; scripts since deleted)
- Static: CSP equals template P0; no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `wasm`; 24 ids, 0 duplicates; all `for` and `aria-labelledby` targets exist; `aria-describedby` lists two existing ids; 1 H1; 3 `<details>`, all closed (Rules panel + 2 footer); all external links have `rel="noopener noreferrer"`; 0 `<img>`, 0 `<script src>`, 0 `<link>`; every button has `type`; 66 unique `[SEC:]` anchors.
- Syntax: `node --check` OK on the raw script and on the script after `minify_html` (run in memory; build script not run).
- Engine (Node): `decodeDictionary` returns 370,105 words (decode about 395 ms); `analyze` and `applyAllSafe` results identical to live `core.js` on 10 texts (spelling, double words, spaces, punctuation space, caps, abbreviations, confused words, wordiness, curly quotes, URLs/emails, contractions, acronyms, possessives); ignoreRules / ignoreIds / custom words / summary / normalize / blank text / unicode OK; 50,000 chars: analyze 206 ms (3,030 issues), applyAllSafe 256 ms.
- Playwright Chromium on a temp copy from `file://` (offline context): page load 0 outside requests, 0 console errors, web-only hidden, brand href removed, light theme; empty Check -> "Paste or type some text first."; real check (first check incl. decode 486 ms) -> 5 issues, summary, preview, `Dictionary ready: 370,105 words (bundled).`; Fix one -> "Fixed: ..."; Undo; Apply all safe fixes (5 applied, preview equals editor); Ignore this rule (checkbox follows); wordiness toggle; My words (add + Enter, not flagged); Clear; Copy (clipboard blocked on `file://` -> select fallback message); theme toggle; no sideways scroll at 1280/768/320 px; `<img onerror>` text adds no element and runs no code; `héllo 😀 <script>x</script>` status has no NaN/undefined.
- Not run: gate (`build_and_stamp.py` + Playwright suite), contrast measurement, screenshots, Firefox/Safari, typing at the 50,000-char cap.

## Notes
- [DECISION] Word list packing: sorted list, each word stored as one prefix-length char (`0-9`, `A-Z`) plus the suffix, cap 35; 4.2 MB text becomes 1.4 MB; decode is a single pass with no regex.
- [DECISION] The Rules panel is a third closed `<details>` in the workspace (as in the live tool); the footer has the two closed details required by design B.
- [IMPROVE] Decode is synchronous on the first Check (about 0.4-0.5 s, shown by a loading note); a worker would remove the pause but needs P2.
- [IMPROVE] Print report from the live tool was dropped; "Copy corrected text" covers the common need.
