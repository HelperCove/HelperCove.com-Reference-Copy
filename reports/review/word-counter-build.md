# Build report: word-counter (batch-11, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/word-counter.html`, 1,007 lines, 51,661 B raw / 15,018 B gzip.
Live copy: `v1-site\WordSpeakingTimeCounter` (index.html, assets/calc.js, assets/app.js, assets/styles.css, TODO.md). Live path `/file-and-text/word-character-speaking-time-counter/`, rank 20.
CSP profile: P0 (`connect-src 'none'`) — exact template line, one occurrence. Body class `tool hue-text`. Design B "Signs" shell from `src/template-master.html`.
Zones: all 4 present — CSS 29-127, Markup 132-257, Logic 260-640, Controller 642-1001.
Functions: 30 (28 named functions + 2 IIFE initializers: theme and web-only). Every function has a JSDoc header (80 `@param`/`@returns` lines).
Anchors: 32 unique `[SEC:]` blocks. All user text is in `MSG`; all limits are in `LIMITS`; `textContent` only.

## Tag table
| Line | Tag | Note |
| ---: | :--- | :--- |
| 274 | [LIMIT] | 200,000 characters counted per paste (MAX_INPUT_CHARS constant) |
| 278 | [LIMIT] | Same cap as a tag line: longer text is cut and flagged in the status line |
| 315 | [SECURITY] | User text goes through the word regex only; it never reaches the page as markup |
| 336 | [DECISION] | Over-limit pastes are counted to the limit and flagged, not rejected; the textarea keeps the text |
| 470 | [ASSUME] | Seconds = words / WPM * 60, rounded to the nearest second (live calc.js secondsFor) |
| 807 | [DECISION] | Download summary (.txt) is new in v2 (live had none); fixed name in LIMITS.DOWNLOAD_NAME |
| 918 | [DECISION] | Escape clears only when focus is outside the textarea and both sliders |

No [TODO-REVIEW] tags. All risk tags match lines above (checked by grep on the built file).

## Features vs live
Kept: textarea with live updates; Example text (identical string); Speaking WPM slider 100-220 (default 150) and Reading WPM slider 120-400 (default 200) with `aria-valuetext` and WPM outputs; counts Words, Characters (with spaces), Characters (no spaces), Sentences, Paragraphs; Reading time and Speaking time with "at N WPM" notes; Clear (keeps WPM); Copy summary (same seven lines, clipboard API + execCommand fallback); same element ids (draftInput, exampleBtn, speakingWpm, readingWpm, stat*, clearBtn, copySummaryBtn, copyStatus); same regexes and labels (calc.js ported function by function).
Added: Download summary (.txt) button (fixed file name `helpercove-word-counter.txt`, title + seven lines + footer); status line for copy, download, clear and limit; theme toggle; skip link; named 200,000-character count limit; Escape reset outside the text box/sliders.
Dropped: ads, tracking, service worker, shared site header/footer, breadcrumb, JSON-LD, related links, `window.WordTimeCalc` global test API and the separate assets files (all code is inline in one file).
Changed: Copy summary copies the same text as live; Download adds a title and footer line; a "1 week"-style wording change does not apply here (no new labels); "Is there a text size limit?" FAQ entry added for the new cap.

## Self-check (temp copy in `v1-site\hc-scratch\sbx-word-counter`, outside the repo)
- Static: exact P0 CSP once; PENDING_STAMP once; no external script/style; no banned API text; 21 element ids exist in markup; all 8 zone markers; body class `tool hue-text`; footer ledger link; 2 closed footer details + 7 closed FAQ details; JSDoc above every function.
- Node engine parity vs live `assets/calc.js`: 0 differences on 318 texts (worked example, empty, whitespace, unicode, emoji, CRLF, abbreviations, decimals, 300 random) for all five counts, and on all 21 analyzeText fields + summaryText for 7 WPM pairs (defaults, limits, bad values, floats, null).
- Worked example (live EXAMPLE_TEXT): 45 words, 273 chars, 227 chars no spaces, 5 sentences, 2 paragraphs, reading 14s at 200 WPM, speaking 18s at 150 WPM.
- Headless Chromium on `file://` (Playwright): all checks passed — initial zeros and disabled buttons, example values, sliders 220/400 update labels/notes/times (12s, 7s), live typing, Escape in textarea keeps text and Escape outside clears, copy success text and failure message, download name `helpercove-word-counter.txt` and file body, 200,000-character limit message and count, status clears under limit, theme toggle both ways, `.keep` hidden and nav links lose href on `file://`, 2 footer details closed, no sideways scroll at 320/768/1280 px (also 320 with the example), 0 network requests, 0 console/page errors.
- Contrast (computed, WCAG): light ink 18.88:1, muted 10.37:1, band 16.48:1, ok 7.38:1, err 7.28:1, link 7.91:1; dark ink 18.73:1, muted 11.67:1, band 17.14:1, ok 11.16:1, err 9.18:1, link 9.63:1.
- Not run: the repo gate (Playwright spec) and a real clipboard write on a non-headless browser; the router runs the gate after this step.

## Notes for review
- [IMPROVE] The 200,000-character cap is cut by UTF-16 code units, so a cut can split a surrogate pair at the very end; counts on the kept prefix are unaffected.
- [DECISION] Reading 14s for 45 words at 200 WPM and 18s at 150 WPM match live `formatDuration` rounding.
- [ASSUME] The live tool has no size limit; the v2 cap protects the regex on huge pastes. The cap is stated in the FAQ and in MSG.LIMIT_CUT.
