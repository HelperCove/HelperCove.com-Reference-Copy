# password-generator build report (Step 1 BUILDER / SELF_SMOKE, Claude Sonnet, 2026-12-26)

File: `src/password-generator.html`, 994 lines per Grep line count, profile P0, no AI, no storage, no network.
Size raw/gzip: NOT MEASURED (no shell in this session; the router gate reports it).
Zones: 1-4 present (markers as in template). Functions: about 53 per Grep (named, handlers and IIFEs). `[SEC:]` anchors: 19.

## Tag table (line numbers from Grep on the written file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 266 | constants block: length 8-128, words 3-8, list 1-100, check 1000 chars, 10000 retries |
| [ASSUME] | 279 | 10 billion guesses/s offline rate |
| [DECISION] | 301 | hyphenated "yo-yo" removed from the picker |
| [LIMIT] | 400 | MAX_ATTEMPTS retry cap in generatePassword |
| [ASSUME] | 494, 559 | level thresholds 28/40/60/80 bits; pattern list is not a dictionary |
| [LIMIT] | 579 | MAX_CHECK_CHARS cut in analyzePassword |
| [TODO-REVIEW] | 622 | CSV cells starting with = + - @ are not prefixed (would change the password); spreadsheets may read them as formulas |
| [SECURITY] | 676, 699, 778, 799, 814 | status/renderOutput/copy/saveFile/renderCheck: textContent only, fixed download names |

## Features vs live copy
- Kept: random password (length 8-128 slider + number, 4 sets, look-alike filter, include-each-set by whole-password rejection, exact BigInt entropy), passphrase (3-8 words, separator, capitalize, digit), strength line with offline/online crack time, Copy, New, Hide/Show, list of 1-100 with Copy all / TXT / CSV, local strength checker (common list, repeats, runs, years, dictionary words), Reset, pagehide clearing.
- Added: Reset settings button; checker input cut at 1000 chars; Intl.NumberFormat for numbers.
- Dropped [DECISION]: "Copy settings link" and URL presets (file:// has no stable URL, and no query parsing keeps the attack surface small); "Select text" button (copy failure now selects the text itself); execCommand copy fallback; ads, tracking, service worker, shared header, JSON-LD, FAQ schema, separate word-list files (EFF list inlined with attribution in Zone 3 and the page text).
- Changed: random picks use `window.crypto` passed in as a parameter; generators return `{ok,error}` instead of throwing.

## Self-check
- Ran: static Grep only. No innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR in code (one prose mention of Math.random on line 245, text only).
- NOT run: no browser, no Node, no tests, no 320/768/1280 screenshots, no contrast measurement, no gzip size. Everything runtime is UNVERIFIED.
- CSP meta copied exactly from template (P0).

## Notes for reviewers
- [IMPROVE] verify the word count printed by `PASSPHRASE_WORDS.length` (live copy says 1,295; entropy uses the real length at run time).
- [IMPROVE] check Hide mask keeps copy of the real value and that `output` element reads sensibly in screen readers.
- [IMPROVE] range handler writes the number input before validating; confirm no flicker on invalid values.
- [DECISION] tab-like mode switch uses two aria-pressed buttons, not role=tab, to match template chips.
