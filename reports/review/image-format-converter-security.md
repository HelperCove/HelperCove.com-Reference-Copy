# Security Blind Audit — `image-format-converter` (Step 2)

- **Reviewer:** Antigravity (Gemini) · **Date:** 2026-12-26 · **Scope:** `src/image-format-converter.html` (CSP P0, + `_shared/image-io.js`, `_shared/zip.js` read-only)
- **Checks PASS:** CSP exact P0 (L32); 0 network/storage/eval/innerHTML/document.write sinks; `textContent` on row names/errors (L1301-1309); `validateTemplate` + `formatFileName` + `HCImg.zipBlobs`/`HCZip.zip` block path traversal / Zip Slip and cap ZIP at 64 MB/entry, 256 MB total; `encodeBmp`/`icoWrap` output bounds safe under `convertItem` caps (16,384 px / 16.7 MP).

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| S2-1 | High | `[SEC:add-files]` L1237, `[SEC:item-row]` L1294 | `addFiles` creates `URL.createObjectURL(file)` for all files (including rejected `error` rows like SVG/TIFF/>50 MB and un-sniffed pending files) and `itemRow` sets `img.src = it.srcUrl`, feeding untrusted/SVG/pixel-bomb bytes to the browser decoder before `HCImg.load` runs signature, markup, 64 MP, and 256 MB checks. | Never create `srcUrl` or set `img.src` for `error` items; sniff magic bytes, reject markup, and probe/cap dimensions before creating any preview URL (or show thumbnails only from validated `outUrl`). | Open |
| S2-2 | Med | `[SEC:parse-number]` L518 | `/^[+-]?(\d+\.?\d*|\.\d+)$/` has overlapping `\d+`/`\d*` quantifiers when `.` is omitted (quadratic ReDoS: ~1.7 s on 50k digits + `"a"`), and `#maxW`/`#maxH` have no `maxlength`. | Change regex to `/^[+-]?(\d+(?:\.\d*)?|\.\d+)$/` and reject strings over 32 chars (plus `maxlength` on `#maxW`/`#maxH`). | Open |
| S2-3 | Med | `[SEC:convert-all]` L1586-L1594 | `HCImg.runQueue` is called without `isCancelled`, so clicking Cancel does not stop subsequent files from decoding, allocating canvases, and encoding, breaking abort control on heavy/hostile batches. | Pass `isCancelled: function () { return state.cancelled || token !== state.runId; }` in `HCImg.runQueue` options at L1594. | Open |
| S2-4 | Low | `[SEC:mime-for-format]` L548, `[SEC:normalize-format]` L611 | `FORMATS` is a plain object indexed without own-property checks; inherited keys (`"constructor"`, `"__proto__"`) match truthy, returning invalid format keys or `undefined` MIME/ext. | Guard with `Object.prototype.hasOwnProperty.call(FORMATS, f)` or create `FORMATS` via `Object.create(null)`. | Open |
| S2-5 | Low | `[SEC:encode-gif]` L940, L980 | `encodeGifAsync` builds LZW and GIF output in two boxed JS arrays (`bytes = []`, `out = []`) before `new Uint8Array(out)`, amplifying JS heap far beyond `estimateScratchBytes("gif")` on large noisy images. | Buffer LZW sub-blocks and GIF output in typed arrays (`Uint8Array` chunks/pre-sized buffer) instead of JS arrays. | Open |

Verdict: FAIL 5

## Step 7 Recheck (Round 1 — 2026-12-26, Antigravity (Gemini))

Rechecked fixed security blocks from `reports/review/image-format-converter-fixes.md` (`S2-1`..`S2-4` Fixed, `S2-5` Accepted):
- **S2-1 (High) Fixed:** `[SEC:add-files]` L1262 sets `srcUrl: ""` on error rows; `[SEC:vet-thumb]` L1222 reads <= 256 KB, sniffs signature (rejects SVG/markup/AVIF), checks header dimensions <= 16.7 MP before `thumbOk`; `[SEC:item-row]` L1320 gates `img.src` on `thumbOk && status !== "error"`.
- **S2-2 (Med) Fixed:** `[SEC:parse-number]` L513 caps length at 32 chars before non-overlapping regex `/^[+-]?(\d+(?:\.\d*)?|\.\d+)$/`; `#maxW` L267 / `#maxH` L271 have `maxlength="10"`. Node test: 50k-char junk returns `NaN` in 0 ms; `"16,384"` and `"1200.5"` parse.
- **S2-3 (Med) Fixed:** `[SEC:convert-all]` L1621 passes `isCancelled: () => state.cancelled || token !== state.runId` to `HCImg.runQueue`; skipped items enter `onDone` as `"canceled"`.
- **S2-4 (Low) Fixed:** `[SEC:mime-for-format]` L550 and `[SEC:normalize-format]` L613 use `Object.prototype.hasOwnProperty.call(FORMATS, ...)`; Node test confirms `"constructor"` and `"__proto__"` return `null`.
- **S2-5 (Low) Accepted:** `[SEC:encode-gif]` L945, L985 unchanged; output remains bounded by 16.7 MP and 256 MB pool, typed-array rewrite retained as follow-up.
- **Scope note:** `Q5-1` (`L3-9` in `[SEC:validate-template]`) was reopened at Step 5 and is not yet in `image-format-converter-fixes.md` (pending Step 6 Fix + QA recheck).

CLEAN
