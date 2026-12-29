# compress-pdf — Step 2 Security Audit (BLIND_AUDIT)
Model: Antigravity (Gemini) · Date: 2026-12-26 · Page: src/compress-pdf.html (CSP P0)
Checked OK: exact P0 CSP; zero network/storage/eval/innerHTML; textContent-only DOM sinks; linear regexes; null-prototype dicts; 200 MB/500k-obj/300-img/search bounds.

| ID | Sev | Where | Problem | Fix | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| S2-1 | High | [SEC:jpeg-header] L708-L716 | `jpegFrameSize` skips non-`0xFF` bytes and reads a 2-byte length for `0x00` byte-stuffing (`FF 00`), letting a crafted JPEG jump into `APPn` to spoof a small SOF0 and bypass pre-decode dimension/256 MB memory gates in `[SEC:inspect-image]` (L802) and `[SEC:encode-candidate]` (L1514). | Reject non-`0xFF` bytes between markers (`return skip(...)`) and reject `marker === 0x00` before reading segment length. | Open |
| S2-2 | Med | [SEC:compress-pdf] L1626, [SEC:evaluate-candidate] L1832 | `HCPdf.writePdf` is called without `maxBytes`; a <= 200 MB PDF with many `PdfStream` dicts holding high-bit strings expands ~4x via `serialiseString` (`\ooo`) in `directNums` (bypassing `MAX_WRITER_SCRATCH`) into > 600 MB output + copy before discard. | Pass `maxBytes: MAX_FILE_BYTES` (or `snap.bytes.length`) to `writePdf` and treat output-budget refusal on base rebuild / trial as not smaller (`rebuiltWon = false` / `noGain: true`). | Open |
| S2-3 | Med | [SEC:compress-pdf] L1602-L1619, [SEC:evaluate-candidate] L1833 | Indirect `catalogRaw.Info` (`PdfRef`) is deleted from `cleanCatalog` (L1619) but never added to `dropNums` (L1602), leaving the raw `/Info` object in rebuilt PDF bytes; L1833 also hardcodes `metadataRemoved: true` even when no metadata existed. | Add `catalogRaw.Info instanceof HCPdf.PdfRef` to `dropNums` at L1602 and propagate `metadataRemoved` into `evaluateCandidate` at L1833. | Open |
| S2-4 | Low | [SEC:sanitize-name] L895 | `sanitizeBaseName` leaves DEL (`\u007f`), C1 controls (`\u0080-\u009f`), and Unicode bidi overrides (`\u202a-\u202e`, `\u2066-\u2069`, `\u200e-\u200f`, `\u061c`), enabling RLO filename spoofing in `a.download` and `#downloadLabel`. | Strip `[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\\/:*?"<>|]+` in `sanitizeBaseName`. | Open |
| S2-5 | Low | [SEC:classify-image] L964-L965, [SEC:encode-candidate] L1510-L1511 | `classifyImage` does not cap `filters.length` before checking prefix filters or joining all filter names into DOM skip text, and `encodeCandidate` calls `ascii85Decode`/`asciiHexDecode` without `maxOut` tied to `doc.jobRemaining()`. | Reject `filters.length > 16` in `classifyImage` and pass `doc.jobRemaining()` as `maxOut` to `ascii85Decode`/`asciiHexDecode`. | Open |
| S2-6 | Low | [SEC:download] L1947 | `downloadResult` hardcodes Blob type `"application/pdf"` even when downloading JPG/PNG/WebP image results (`r.kind === "image"`), causing a MIME/extension mismatch. | Store output `mime` on `result` and pass `{ type: r.mime || "application/pdf" }` to `new Blob`. | Open |

Verdict: FAIL 6

## Step 7 Recheck (Round 1 — `SECURITY` / `RE_VERIFY`, Antigravity (Gemini), 2026-12-26)
- `S2-1` (High, `[SEC:jpeg-header]` L708-L714): **Fixed** — rejects non-`0xFF` bytes between markers and rejects `0x00` and `0x02-0xBF` before reading any segment length.
- `S2-2` (Med, `[SEC:msg]` L504, `[SEC:compress-pdf]` L1629, `[SEC:evaluate-candidate]` L1836): **Fixed** — both `HCPdf.writePdf` calls pass `maxBytes: MAX_FILE_BYTES` and `maxBytesMessage: MSG.outputTooBig`.
- `S2-3` (Med, `[SEC:compress-pdf]` L1603/L1651, `[SEC:evaluate-candidate]` L1807/L1837): **Fixed** — indirect `catalogRaw.Info` added to `dropNums`; `metadataRemoved` passed into and returned by `evaluateCandidate`.
- `S2-4` (Low, `[SEC:sanitize-name]` L896): **Fixed** — strips DEL (`\u007f`), C1 (`\u0080-\u009f`), bidi marks/overrides/isolates (`\u061c`, `\u200e-\u200f`, `\u202a-\u202e`, `\u2066-\u2069`), zero-width chars (`\u200b-\u200d`), and BOM (`\ufeff`).
- `S2-5` (Low, `[SEC:classify-image]` L966, `[SEC:encode-candidate]` L1513-L1514): **Fixed** — skips filter chains longer than 3 before join/prefix checks; passes `MAX_FILE_BYTES` as `maxOut` (clamped to 64 MB per stream in `makeDecodeSink`).
- `S2-6` (Low, `[SEC:download]` L1949-L1951): **Fixed** — derives Blob MIME (`image/png`, `image/webp`, `image/jpeg`, `application/pdf`) from the sanitized download filename extension.
- CSP P0 meta (L34) and zero-network/storage/eval/`textContent`-only invariants unchanged.

CLEAN

## Step 7 Recheck (Round 2 — `SECURITY` / `RE_VERIFY`, Antigravity (Gemini), 2026-12-26)
- Shared `_shared/pdf-core.js` changes verified inside rebuilt `dist/compress-pdf.html` (187,308 B):
  - `[SEC:core-cmap]` (`dist` L751-L809): linear `indexOf` `nextBlock` scanner, bounded hex/array regexes, and `await charge()` before skip checks; eliminates CMap ReDoS with no regression.
  - `[SEC:copy-clone-value]` (`dist` L2150-L2176): drops `/Type /EmbeddedFile` streams and `/Type /Filespec` / `/Type /EmbeddedFile` dicts; strips `/F`/`/FFilter`/`/FDecodeParms` on streams and `/AF`/`/EF`/`/EmbeddedFiles` on dicts; no regression.
  - `[SEC:copy-annotation]` (`dist` L2255-L2271): rejects `PdfRef`/`PdfName` annotation targets and extends denylist (`AF`, `EF`, `JavaScript`, `RichMediaContent`, `3DD`, `Rendition`, `Sound`, `Movie`); no regression.
- Earlier findings confirmed **Fixed** in rebuilt `dist/compress-pdf.html` with no regression from shared or Q5-1 edits: `S2-1` (`dist` L2504), `S2-2` (`dist` L3082/L3255), `S2-3` (`dist` L3061/L3256), `S2-4` (`dist` L2621), `S2-5` (`dist` L2641/L2982), `S2-6` (`dist` L3342).
- CSP P0 meta (`dist` L29) and zero forbidden sinks verified; Step 6 `Q5-1` footer link (`dist` L190) is a static `rel="noopener noreferrer"` anchor in `data-web-only`.

CLEAN
