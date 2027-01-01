# Batch-34 Step 1 build report — hash-generator

- Date: 2027-01-01
- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE)
- Source: `src/hash-generator.html` — 929 lines, 48,587 bytes raw, 14,524 bytes gzip (approx; see self-check)
- Spec: `C:\WEBSITES\_team\specs\build\hash-generator.md`; shape: `src/template-master.html`, `docs/01-CODING-ANNOTATION-RULES.md`
- CSP: P0, exact meta line from the template (`connect-src 'none'`); no network, no storage, no worker/wasm, no library file.
- Design B "Signs": body class `tool hue-text`; band link `writing-tools.html`; workspace card; `.keep` (Download + Inspect Annotated Source); prose; footer with ledger link and 2 closed `<details>`; light/dark via tokens; works from `file://`.

## Zones and shape
- Zone 1 receipt header (lines 1-19), Zone 2 CSS (29-138), Zone 2 markup (142-245), Zone 3 pure logic (248-559), Zone 4 DOM controller (561-925).
- Functions: 28 (`function` declarations plus inner helpers); `[SEC:]` anchors: 13 unique, lowercase, hyphenated.
- All output uses `textContent`/`.value`; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`.

## Tag table
| Tag | Line | Note |
|---|---|---|
| [SEC:constants] + [LIMIT] | 249-250 | `MAX_FILE_BYTES` 100 MB, `CHUNK_BYTES` 4 MB, `TEXT_DEBOUNCE_MS` 200 ms |
| [SEC:messages] | 264 | one `MSG` object holds all text |
| [SEC:encode] + [SECURITY] | 282-283 | UTF-8 text -> bytes |
| [SEC:hex-base64] | 295 | hex upper/lower, standard base64 |
| [SEC:compare] + [SECURITY] + [ASSUME] | 330-332 | trim + lowercase, equal-length only; assumes hex input |
| [SEC:md5] + [SECURITY] + [DECISION] | 375-377 | own RFC 1321 MD5 instead of vendored js-md5 |
| [SEC:webcrypto] + [SECURITY] + [DECISION] | 533-535 | `crypto.subtle.digest`; one `arrayBuffer()` read, MD5 fed in 4 MB slices |
| [SEC:controller] + [SECURITY] | 562-563 | DOM writes, size check before read |
| [SEC:state] | 565 | memory only, no storage |
| [SEC:events-input] | 825 | typing debounce, tabs, file pick/drop |
| [SEC:boot] | 853 | defaults from table, sample text `abc`, context note |
| [SEC:theme], [SEC:web-only] | 864, 913 | same pattern as the template |

## What was built (vs the spec)
- Mode tabs Text (sample `abc`) / File (100 MB cap, any file type, drop + picker); algorithms SHA-256 (on), SHA-512 (on), SHA-384 (off), SHA-1 (on, legacy label), MD5 (on, legacy label); uppercase toggle; compare field.
- Per algorithm card: name, hex digest, Copy hex (clipboard with `execCommand` fallback), Show/Hide base64 in text mode, Match / No match badge when lengths match.
- Messages: `File is over 100 MB — use a command-line tool`, `Choose a file first.`, `Select at least one algorithm.`, `Could not read this file.`, insecure-context note, copy status. Empty text hashes the empty string.
- SHA-1/SHA-256/SHA-384/SHA-512 via `crypto.subtle.digest`; MD5 via own incremental RFC 1321 code (empty, 55/56/64-byte, 1000-byte, UTF-8 and 200,000-byte chunked cases match Node `crypto`).
- SEO title/description and the legacy note come from the spec. No FAQ blocks were added beyond the template's 2 closed `<details>`; the spec FAQ text is not shown on-page (see [DECISION] below).

## Self-check done
- Node smoke (temp script outside the repo): inline script syntax OK; 42 checks PASS, 0 FAIL. Vectors: MD5 `abc`, `""`, `é`, 55/56/64/1000-byte strings, 200,000-byte incremental vs one-shot; SHA-256 `abc`/`""`/`é`, SHA-1, SHA-512, SHA-384; base64 of SHA-256(`abc`); compare match/no match/skip/length; formatBytes; static P0/zone/tag checks.
- Chromium (Playwright, local `file://`): 22 checks PASS, 0 FAIL. Boot digests, 4 default cards, uppercase, compare badge, empty text, 5 cards with SHA-384, base64 toggle value, no-algorithm message, file-mode prompt, file hashing (`abc` file), no base64 in file mode, theme toggle, web-only hidden on saved copy, no sideways scroll at 320/768 px, 0 page errors, 0 network requests.

## [DECISION] / [IMPROVE] notes
- [DECISION] MD5 is our own RFC 1321 implementation (verified against Node `crypto`), not a vendored js-md5 file, so the page stays one self-contained file with no extra asset or license text to ship.
- [DECISION] The file is read once with `file.arrayBuffer()` (100 MB cap); MD5 is still fed in 4 MB chunks from that buffer because WebCrypto needs the full bytes.
- [DECISION] Base64 shows the digest bytes in standard base64; compare accepts hex text only (the page's badges work on hex).
- [DECISION] Spec FAQs are answered by the on-page notes (legacy note, privacy line, limits line, empty-text note) instead of extra FAQ markup; the page keeps the 2 template `<details>` panels.
- [ASSUME] On an insecure context (no `crypto.subtle`), SHA rows show a plain unavailable note and MD5 still computes; reviewer should confirm this fallback is acceptable.
- [TODO-REVIEW] none.
