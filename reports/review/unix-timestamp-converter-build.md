# Build report - unix-timestamp-converter (batch-19, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-27. File: `src/unix-timestamp-converter.html`.
Size: 68,100 B raw / 18,863 B gzip; 1,298 lines. Zones: 1 Y, 2 Y (CSS + markup), 3 Y, 4 Y. Functions: 47 named. Anchors: 28.
CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). Model(s): none. Hue: `hue-text`. No storage, no network, no worker/wasm.

## Anchor and risk tag table (line numbers in src/unix-timestamp-converter.html)

| Anchor | Line | Risk tags and purpose |
| --- | :-: | --- |
| [SEC:constants] | 283 | [LIMIT] L288 Auto ms threshold 1e11; L289 MAX_MS 8.64e15; L290 same as BigInt; L291 MAX_EPOCH_CHARS 24; L292 MAX_ISO_CHARS 40; debounce 200 ms, tick 1 s, relative limits |
| [SEC:messages] | 304 | One frozen MSG object for every message and dynamic text fragment |
| [SEC:number-helpers] | 347 | pad (2/3/4 digits), floorDivBig (floor toward negative infinity) |
| [SEC:parse-epoch] | 376 | [SECURITY] L377 regex and length checks before BigInt; [DECISION] L398 auto unit by magnitude; range and finite checks |
| [SEC:format-utc] | 415 | utcParts, utcDateString, utcTimeString (getUTC* only) |
| [SEC:format-local] | 460 | [ASSUME] L483 IANA zone name; Intl.DateTimeFormat local text; zoneLabel name + offset at that date |
| [SEC:relative-time] | 498 | Intl.RelativeTimeFormat with plain-seconds fallback |
| [SEC:compute-timestamp] | 522 | timestampResult: all Timestamp -> Date fields from one checked instant |
| [SEC:validate-date] | 557 | [ASSUME] L566 browser zone rules; real calendar date built at local noon |
| [SEC:compute-from-ms] | 577 | epochResultFromMs: finite and range check, floored seconds, ISO |
| [SEC:compute-local] | 605 | dateFieldsToEpoch: integer checks, local date via setFullYear |
| [SEC:parse-iso] | 630 | [SECURITY] L631 40-char cap + anchored regex; [DECISION] L666 date-only UTC, no-offset local, space to T; date/time/offset checks |
| [SEC:parse-local] | 677 | [SECURITY] L678 anchored YYYY-MM-DD and HH:MM[:SS] regex |
| [SEC:compute-date] | 706 | dateToResult: non-empty ISO text takes priority over local fields |
| [SEC:local-now] | 721 | localNowFields for load and Reset defaults |
| [SEC:state] | 739 | els map + in-memory state (mode, debounce timer id, tick timer id) |
| [SEC:ui-messages] | 782 | [SECURITY] L783 textContent + createElement only; setStatus, clearNode, makeNode, showErrors |
| [SEC:render] | 842 | updateNow, setMode, fillTimestamp, fillDate |
| [SEC:render-queue] | 912 | [SECURITY] L913 debounced timer only; scheduleCompute, runScheduledCompute, compute |
| [SEC:copy] | 997 | [SECURITY] L998 plain-text clipboard; copyFallback temp textarea + execCommand; copyText |
| [SEC:events-copy] | 1058 | onCopyClick delegated copy buttons (rows and Now) |
| [SEC:events-form] | 1083 | onFormSubmit, onFieldInput (4 fields), onUnitChange |
| [SEC:events-tabs] | 1122 | onTabClick, onTabKeydown (arrows, Home, End) |
| [SEC:events-reset] | 1159 | [DECISION] L1165 Escape resets like #reset-btn; resetAll |
| [SEC:events-pagehide] | 1194 | stopTimers, startClock |
| [SEC:theme] | 1218 | applyTheme, initTheme (follows system until clicked; memory only) |
| [SEC:web-only] | 1267 | hideWebOnlyOnFile (file:// hides [data-web-only], removes brand/category href) |
| [SEC:init] | 1280 | initFields, startClock, setMode("ts") |

[TODO-REVIEW]: none. [SECURITY] L377, L631, L678, L783, L913, L998. [LIMIT] L288-L292. [DECISION] L398, L666, L1165. [ASSUME] L483, L566.

## Features kept / added / dropped vs live (v1-site/UnixTimestampConverter)

- Kept: live Now strip with Copy; Timestamp -> Date with Auto/Seconds/Milliseconds (100,000,000,000 threshold); whole-number only; ISO 8601 UTC, local date/time, zone name + offset, UTC weekday, relative time, epoch seconds and milliseconds, UTC components; Date -> Timestamp with local date/time fields defaulting to now and optional ISO text (Z or offset honored); per-row Copy with execCommand fallback; Reset; debounced live preview; FAQ and limit text.
- Added: WAI-ARIA tabs with arrow/Home/End keys; role=alert error box; Escape resets; 24/40 character caps with clear messages; ISO space separator, +HHMM offset and 1-9 fraction digit handling; Copy Now works before results show; stale results hide on error.
- Dropped: ads and ad slots, analytics, external CSS/theme-init/shared header/site scripts, related-tools links to old pages, old SEO/OG/Twitter meta (not in the v2 template).

## Self-check

- `node test_logic.js` on the built file (Zone 3 only): 96/96 pass (auto/forced units, -1 ms floor, 2038, max/min 8.64e15, decimals, letters, 25+ chars, leap day, bad calendar/time/offset, ISO offsets/space/fraction, local fields, year 1/9999).
- `node browser_smoke.js` on a temp copy (headless Chromium, offline context, file://): 93/93 pass; 0 requests, 0 console/page errors, 0 CSP violations; empty Convert shows a message with no NaN/Infinity/undefined; results for 1700000000, 1700000000000, -1 ms and both range ends; Copy and fallback status; tabs + arrow/Home keys; Reset + Escape; theme toggle; contrast >= 4.5:1 on tested text pairs in light and dark; no sideways scroll at 320/768/1280 px (with results); 2 closed footer details; `.keep`/nav hidden and no visible .html links on file://.
- Static: CSP line equals template P0; 0 duplicate ids; all label/aria targets exist; every button has type; no innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR/worker/wasm; `node --check` on the inline script rc 0.
- Not run: the repo gate (scripts/build_and_stamp.py + Playwright) is left to the router; no commit or push.

## Notes

- [DECISION] Escape resets the whole form, like the template shortcut.
- [DECISION] Date-only ISO text is UTC midnight; date-time text without an offset is local time (ECMAScript Date.parse); space separator normalized to T.
- [IMPROVE] A preset-chip row (now, 2038, epoch 0) could be added later; left out for a compact workspace.
