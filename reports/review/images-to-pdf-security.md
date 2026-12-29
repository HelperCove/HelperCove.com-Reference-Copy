# Security Review — images-to-pdf (Step 2 BLIND_AUDIT)

- Scope: `src/images-to-pdf.html` (P0, high-risk image header parser & PDF writer), `reports/review/images-to-pdf-build.md` tag table (52 `[SEC:]` anchors verified).
- Clean checks: exact P0 CSP (`connect-src 'none'`), zero network/storage/eval/`innerHTML`/`document.write` sinks, safe DOM build (`createElement`/`textContent`), hardcoded download name (`images-to-pdf.pdf`, `rel="noopener"`), linear regexes (no ReDoS), safe `hasOwnProperty` lookup (no prototype pollution), bounded EXIF (`<=512` entries), WebP (`<=64` chunks), and ICC (`<=255` chunks, `<=4096` tags) parsers.

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | `[SEC:strip-jpeg]` L840-842, `[SEC:verify-stripped]` L757 | JFIF APP0 (`tx=0, ty=0`) checks `len >= 16` instead of `len === 16`, letting up to 65,519 trailing metadata bytes bypass JPEG stripping and verification. | Require `len === 16` in `verifyStrippedJpeg` and rebuild an 18-byte JFIF header in `stripJpegMetadata` when `len > 16`. | Open |
| S2-2 | Med | `[SEC:canvas-target]` L1015 | `Math.round` can round up past `CANVAS_MAX_PIXELS` (e.g. `5000x5000` -> `4087x4087 = 16,703,569` > 16.7 MP), violating the redraw cap and failing `HCMake.addImageRaw`. | Use `Math.floor` (clamped to `CANVAS_MAX_SIDE`) so `w * h <= CANVAS_MAX_PIXELS` always holds. | Open |
| S2-3 | Med | `[SEC:embed-choice]` L2029-2058 | `embedForPdf` re-reads `item.file` without re-checking `MAX_FILE_BYTES` (50 MB) or running `preflightImage`/`MAX_PIXELS` (100 MP) before decode, leaving a TOCTOU cap bypass. | Check `file.size`/`bytes.length <= MAX_FILE_BYTES` and run `preflightImage` (`<= MAX_PIXELS`) before decode/embed. | Open |
| S2-4 | Low | `[SEC:preflight-image]` L583-595 | JPEG preflight does not reject `marker === 0x00` or `offset + len > n` and omits `len >= 8` on SOF before reading `bytes[offset + 3..7]`. | Reject `marker === 0x00`, check `offset + len <= n`, and require `len >= 8` on SOF markers. | Open |

Verdict: FAIL 4

## Step 7 Security Recheck (Round 1, 2026-12-26)
- Rechecked the four Step 3 fixed security blocks in `src/images-to-pdf.html` (source read + Node VM probes of Zone 3 helpers).
- `S2-1` (`[SEC:strip-jpeg]` L838-850, `[SEC:verify-stripped]` L756-757): **Fixed** — JFIF APP0 (`len=22, tx=0, ty=0` + `"SECRET"`) rejected raw, rebuilt to canonical 18-byte JFIF header (`len === 16`), and passes `verifyStrippedJpeg`.
- `S2-2` (`[SEC:canvas-target]` L1013-1016): **Fixed** — `Math.floor` keeps `5000x5000` (`4086x4086 = 16,695,396`) and `5500x4000` (`4791x3485 = 16,696,635`) within 6000 px / 16.7 MP.
- `S2-3` (`[SEC:embed-choice]` L2029-2039): **Reopened** — post-read `bytes.length <= MAX_FILE_BYTES`, format match, `preflightImage`, and `<= MAX_PIXELS` are now enforced before decode, but `item.file.size > MAX_FILE_BYTES` is still omitted before `await item.file.arrayBuffer()` (L2030), letting an oversized swapped file allocate RAM before rejection.
- `S2-4` (`[SEC:preflight-image]` L585-591): **Reopened** — `marker === 0x00` and SOF `len < 8` now return `null`, but `offset + len > n` is still omitted at L588; a 12-byte JPEG with SOF `len = 65535` still returns `{ width: 1, height: 1 }`.

FAIL 2

## Step 7 Security Recheck (Round 2, 2026-12-26)
- Rechecked the two Step 6 fixed security blocks in `src/images-to-pdf.html` (`[SEC:embed-choice]` L2030-2052 and `[SEC:preflight-image]` L585-591; source read + Node VM probes).
- `S2-3` (`[SEC:embed-choice]` L2031-2052): **Fixed** — `item.file.size > MAX_FILE_BYTES` now throws `MSG.tooLarge` before `await item.file.arrayBuffer()` (`arrayBufferCalled: false` on a mocked 60 MB file); post-read 50 MB, format match, `preflightImage`, and 100 MP checks remain in place, and JPEG passthrough returns re-read `dims.width`/`dims.height`.
- `S2-4` / `Q5-2` (`[SEC:preflight-image]` L586-591): **Fixed** — `if (len < 2 || offset + len > n) return null;` added at L589; 12-byte JPEG with SOF `len = 65535`, `marker === 0x00`, and SOF `len = 7` all return `null`, while a valid 3x2 SOF returns `{ width: 3, height: 2 }`.
- Prior round 1 `Fixed` items (`S2-1`, `S2-2`) remain unchanged. All 4 security findings are `Fixed`.

CLEAN
