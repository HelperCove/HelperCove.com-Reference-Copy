# pdf-metadata-cleaner — build report (batch-12, Step 1 BUILDER / SELF_SMOKE, Freebuff)

File: `src/pdf-metadata-cleaner.html` — 2,679 lines; 131,857 B raw / 35,666 B gzip. Tool: PDF Metadata Viewer & Remover (live path `/file-and-text/pdf-metadata-cleaner/`, rank 90). CSP P0 exact (`connect-src 'none'`), Design B "Signs", `body.tool.hue-text`.

## Zones and shape
- Zone 1 receipt (SHA line `PENDING_STAMP`): YES. Zone 2 CSS + markup (2 START/END pairs as in the template): YES. Zone 3 Pure Logic Engine: YES. Zone 4 DOM Controller: YES.
- 92 named function declarations, all with JSDoc headers; 30 unique `[SEC:]` anchors (no duplicates); one `MSG` object (all user text); named `LIMITS`, `INFO_FIELDS`, `XMP_FIELDS`, `PDFDOC_SPECIALS`; `textContent` only; 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`; 0 `fetch`/XHR/`sendBeacon`/`WebSocket`/`EventSource`/`new Worker`/storage; 0 external resources or inline URLs in CSS/markup.

## Risk tag table (line numbers in src/pdf-metadata-cleaner.html)
| Tag | Lines |
| :-: | :--- |
| [SECURITY] | 731 (tokenizer), 1667 (writer -> Blob), 1949 (summary/result text), 2006 (textContent only), 2352 (Blob object URL) |
| [LIMIT] | 289 (LIMITS table), 1249 (xref sections/rows), 1272 (classic xref rows), 1387 (ObjStm objects), 1645 (XMP bytes) |
| [DECISION] | 290 (no file-size cap), 291 (name follows live PDF tool), 1583 (Flate/ASCIIHex only; XMP in attachments not inspected), 1668 (plain-JS writer, no pdf-lib) |
| [ASSUME] | 1457 (`DecompressionStream`/Blob/Response exist in current browsers) |
| [PERF] | 1072 (linear byte scan), 1130 (PNG predictor row cap), 1533 (page-tree visited set) |
| [TODO-REVIEW] | none |

## Features kept from the live tool
- Reads Title, Author, Subject, Keywords, Creator, Producer, Creation Date, Modification Date and Page Count; missing values show `Not set`.
- Parses classic xref tables and xref streams (FlateDecode + PNG predictor), object streams (`/ObjStm`), incremental updates (`/Prev`), indirect `/Info` references, UTF-16BE/LE and PDFDocEncoding text, literal/hex strings, keyword arrays, custom Info keys; page count walks the `/Pages` leaves.
- XMP: reads the catalog `/Metadata` stream, shows 8 common fields in a closed `<details>`; bad XML shows "Found, but no common fields could be read"; the whole packet is removed on strip either way.
- Strip Metadata & Download: writes a fresh PDF 1.7 (classic xref) without the Info dictionary or catalog `/Metadata`, keeps page content streams byte-for-byte, re-opens the copy to verify (no Info fields, no XMP, same page count), downloads `<name>-cleaned.pdf`; original bytes are never changed.
- Errors: no file, not a PDF, empty file, encrypted/password-protected, damaged/unreadable, unreadable compression (messages in `MSG`). Drop or pick one PDF; Clear; DRAFT→clean reset on Escape; dark/light theme with no storage.

## Added vs live
- Copy summary (clipboard; on a blocked clipboard the summary text is shown for manual copy) and Download summary (`helpercove-pdf-metadata-cleaner.txt`).
- Result panel shows what was removed plus the verification line; `#status-msg` live region and `#announce` for screen readers.
- Unreachable objects are dropped from the cleaned file (stricter than live: removes leftover old Info objects from incremental updates too).

## Dropped / changed vs live
- No pdf-lib bundle (plain-JS reader/writer in the same file; owner rule: plain P0, no library); only FlateDecode and ASCIIHexDecode streams are decoded (metadata and xref streams normally use Flate); other filters show a clear error or "XMP not listed".
- No ads, tracking, service worker/offline manifest, shared header/footer, breadcrumb, JSON-LD, related links; FAQ text is plain prose (no extra footer panels).
- Encrypted PDFs are rejected (same message as live); signatures may be invalidated by a rewrite (stated in prose); XMP inside attachments/custom app data is not inspected (same as live).

## [DECISION] / [IMPROVE] notes
- [DECISION] Page name "PDF Metadata Viewer & Remover" follows the live PDF-only tool; the plan label "EXIF / Metadata Viewer & Remover" is wider than the tool.
- [DECISION] Writer expands ObjStm members and drops ObjStm/XRef stream objects; output is a self-contained classic-xref PDF.
- [DECISION] XMP packets over `LIMITS.xmpBytes` (4 MB) are not listed but are still removed.
- [IMPROVE] A future pass could add ASCII85/LZW stream decoding for rare old PDFs (none of the fixtures need it).

## Self-check done (temp copy; the repo file is byte-identical)
- Static: CSP P0 exact and single; zone markers; anchors unique; every named function has a JSDoc header; forbidden sink scan clean; file sizes above.
- Node engine tests on the live fixtures (read-only): 109 checks vs pdf-lib — Info fields, page count, stripped copy loads in pdf-lib with 0 Info fields, 0 catalog XMP, same page count, metadata strings absent. Plus 32 checks on synthetic PDFs: classic xref, UTF-16 title, escaped literal strings, keyword array, custom key, date with offset, incremental update (newest Info wins, old Info bytes dropped), pdf-lib-made 2-page doc with drawn text (sizes and content kept), bad inputs.
- Headless Chromium from `file://`: 113 checks — initial state, `[data-web-only]` hidden, brand/category href removed, full-metadata load (all 9 cells + 8 XMP rows), strip download name/bytes verified with pdf-lib, result and verify lines, xmp-only load/strip, errors (corrupt, encrypted, .txt, empty, partial), drop, Escape, Clear, theme toggle, contrast >= 4.5 light/dark, no sideways scroll at 320/768/1280 in both themes (loaded + XMP open + result shown), Tab order, 44 px targets, XSS payload in metadata stays text, copy success (stub) and fallback, summary download content, and a full load+strip in an offline context (network off): 0 requests, 0 errors, 0 dialogs, 0 CSP violations.
- Not run: the repo gate (the router runs it), a real clipboard write on the OS, and screenshot review.

## Handoff notes for reviewers
- Focus spots: `[SEC:pdf-tokenizer]` `parseLiteralString`/`parseNumberOrRef`, `[SEC:pdf-xref]` classic table row parsing + hybrid `/XRefStm`, `[SEC:pdf-reader]` `parseIndirectAt`/`findStreamEnd`, `[SEC:pdf-writer]` `buildCleanedPdf` reachability + `serializeStream` `/Length`, `[SEC:pdf-verify]`, and `[SEC:file-load]` stale-sequence guard.
- `[ASSUME]` DecompressionStream: without it compressed PDFs show `MSG.errInvalid`; a reviewer may prefer a clearer "compression not supported" message.
- `[ASSUME]` Trailer `/Root` is an indirect reference (PDF spec); a direct catalog returns `MSG.errInvalid`.
