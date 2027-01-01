# Build report — office-metadata-cleaner (batch-33, Step 1)

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2027-01-01.
- Page: `src/office-metadata-cleaner.html` — 160,023 bytes raw, 42,550 bytes gzip, 3,889 lines. Includes the inlined `fflate` 0.8.4 browser build (about 2,758 lines, unmodified except the ESM export lines, MIT, Copyright (c) 2020 Arjun Barrett; credit in the page prose and prose note).
- Zones: Zone 1 receipt Y · Zone 2 CSS L29–L126 · Zone 2 markup L130–L219 · Zone 3 pure logic L222–L3587 · Zone 4 DOM L3589–L3885.
- Named functions: 41 (23 top-level pure in Zone 3 plus 5 fixture helpers inside `runSelfTest`; 13 in Zone 4).
- Anchors: 27 unique `[SEC:]` anchors: constants, messages, helpers, xml-text, read-core, read-app, strip-core, strip-app, pack-custom, zip-entries, build-zip, validate, clean-package, self-test, test-hook, state, dom-helpers, status, render, busy-ui, events-file, download, events-reset, events-drop, theme, web-only, fflate-vendor.
- CSP: P0 line copied from `src/template-master.html` (`connect-src 'none'`). No network, no storage, no AI, no other library.
- Design B "Signs": `body class="tool hue-pdf"`, category band (link to `pdf-tools.html`, "PDF and documents"), workspace card `.controls`, `.keep` (Download + Inspect Annotated Source), prose with 3 FAQ `<details>`, footer with ledger link and 2 closed `<details>`. Light and dark themes from the template tokens only.

## Tag table (line numbers)
| Tag | Line | Note |
| --- | --- | --- |
| `[SEC:fflate-vendor]` / `[DECISION]` / `[PERF]` | 223 / 224 / 226 | fflate 0.8.4 inlined; only zipSync and unzipSync exposed |
| `[SEC:constants]` | 2981 | named limits, parts, field maps |
| `[LIMIT]` | 2982 | 50 MB file cap; 30 s Blob URL lifetime |
| `[LIMIT]` | 2987 | allowed endings .docx/.xlsx/.pptx |
| `[LIMIT]` | 2989 | `[Content_Types].xml` plus one main part |
| `[DECISION]` | 2996 | fixed ZIP entry time (1 Jan 2000 UTC), no editing time leaked |
| `[DECISION]` | 2999 | empty core and app XML copied exactly from the spec |
| `[SEC:messages]` | 3012 | one MSG object for all user text |
| `[SEC:helpers]` | 3028 | isNum, fromCodePointSafe, bytesToText, textToBytes, formatBytes |
| `[SEC:xml-text]` / `[SECURITY]` | 3091 / 3092 | tolerant XML text matching (no offsets, no DOM) |
| `[SEC:read-core]` / `[SEC:read-app]` | 3140 / 3158 | removed-field readers (local name, prefix allowed) |
| `[SEC:strip-core]` / `[SEC:strip-app]` | 3176 / 3188 | fixed empty replacements |
| `[SEC:pack-custom]` / `[SECURITY]` | 3200 / 3201 | custom part, rel and Override removal by tag matching |
| `[SEC:zip-entries]` / `[SECURITY]` | 3281 / 3282 | unzipSync in try/catch; order and method kept |
| `[SEC:build-zip]` | 3310 | re-zip keeps stored/deflated form |
| `[SEC:validate]` / `[SECURITY]` | 3327 / 3328 | name, size and package checks before unpacking |
| `[SEC:clean-package]` / `[SECURITY]` | 3391 / 3392 | one pure entry point; never throws |
| `[SEC:self-test]` / `[DECISION]` | 3453 / 3454 | runSelfTest: spec rows 1–10 with in-code fixtures |
| `[SEC:test-hook]` | 3574 | read-only `window.OfficeMetaCleaner` handle |
| `[SEC:render]` / `[SECURITY]` | 3619 / 3620 | textContent only for removed values |
| `[SEC:events-file]` / `[SECURITY]` | 3698 / 3699 | File.arrayBuffer(), local only |
| `[SEC:download]` / `[SECURITY]` | 3729 / 3730 | Blob URL download, revoked after 30 s |
| `[ASSUME]` | — | none |
| `[TODO-REVIEW]` | — | none |

## Built vs the spec
- All spec functions: `readCore`, `readApp`, `stripCore`, `stripApp`, `removeCustomPart`, `zipEntries`, `cleanPackage`, `runSelfTest`; all pure and callable from `runSelfTest`.
- Rules 1–4: `docProps/core.xml` and `docProps/app.xml` replaced with the exact empty XML from the spec; `docProps/custom.xml` removed with its `/custom-properties` relationship in `_rels/.rels` and its `Override` in `[Content_Types].xml`; every other entry stays byte-identical and in the same order, stored entries stay stored (method 0), deflated entries are deflated again.
- Limits and messages from the spec: 50 MB cap → "File is too large (limit 50 MB)."; wrong ending, ZIP without `[Content_Types].xml`, corrupt ZIP → "This file could not be read as a DOCX, XLSX or PPTX file."; no core/app/custom → "No removable metadata found" (limit text says exactly `No removable metadata found` in MSG.NO_META; status adds one sentence).
- Output: download name `<name>-cleaned<ext>`; removed list (name + value); summary line bytes in → bytes out and rewritten parts; privacy wording and 3 FAQs from the spec; SEO title and meta description from the spec.

## Self-check done
- Node: Zone 3 extracted and run in a VM; `runSelfTest()` passed 10 of 10 (spec rows 1–10, incl. stored-entry method 0 and entry counts 3→3 / 4→3).
- Playwright Chromium on the `file://` page: no page or console error, 0 network requests, 0 CSP violations; a 1,252-byte .docx fixture gave status "Done: metadata removed. 4 parts were rewritten.", removed list Author / Last modified by / Company / Application / Custom properties: 2; download `Report Q1-cleaned.docx` reopened with 5 entries, empty core part, custom part, rel and Override gone, `word/document.xml` unchanged; `.txt` name and bad ZIP showed the read error and hid the card; Clear and theme toggle worked; no sideways scroll at 320, 768 and 1280 px.
- CSP meta line is byte-identical to the template P0 line; no innerHTML, outerHTML, document.write, eval, new Function, storage, fetch or XMLHttpRequest in the authored code; `node --check` passes on the Zone 3 + Zone 4 script.

## Decisions and notes
- [DECISION] Category band uses `pdf-tools.html` "PDF and documents" with `hue-pdf`, not `hue-text`: Office files sit in the same hub as ZIP & Unzip and PowerPoint to PDF (no File & Text hub page exists).
- [DECISION] Removed list shows only non-empty values; the custom part is listed as "Custom properties: N".
- [DECISION] When nothing can be removed, the download button says "Download original file" and saves the original bytes under the original name.
- [DECISION] The page has no `#run-btn`: it cleans one file as soon as it is chosen (spec has no Run step).
- [ASSUME] Chosen files support `File.arrayBuffer()` (all modern browsers); a missing method shows the read error.
- [IMPROVE] A 50 MB file is unpacked on the main thread; the 50 MB limit keeps this short in practice.
