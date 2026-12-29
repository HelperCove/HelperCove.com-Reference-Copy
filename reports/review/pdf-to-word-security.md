# pdf-to-word Security Audit — Step 2 (`SECURITY` / `BLIND_AUDIT`, Antigravity (Gemini), 2026-12-26)
Scope: `src/pdf-to-word.html` (3,776 lines, 58 `[SEC:]` anchors), `todo/batch-02/pdf-to-word.brief.md`, `reports/review/pdf-to-word-build.md`.
Clean: exact P0 CSP (L30); 0 network/storage/eval/HTML sinks; `textContent` + plain-text paste/drop guards; timestamp-only download names; pre-read file type/empty/100 MB checks; `Object.create(null)` dicts; `DecompressionStream` 64 MB/256 MB caps. Pre-ledger R2 (form values warned, not read) stays for Step 5.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:pdf-lexer] L1339, [SEC:content-ops] L2407 | Quadratic ReDoS in `/^[+-]?(\d+\.?\d*\|\.\d+)$/` (60 KB digit-run+char = 6.2 s; 8 MB `MAX_TOKEN_CHARS` hangs tab for hours, bypassing `MAX_OPS`/Cancel) | Use `/^[+-]?(?:\d+(?:\.\d*)?\|\.\d+)$/` at L1339 & L2407 and skip regex when `tok.length > 128` | Open |
| S2-2 | High | [SEC:parse-cmap] L1450-1531, [SEC:show-text] L2375-2388 | Uncapped CMap destination length (`hexToUtf16`, `bfchar`/`bfrange`) + uncapped `text += ch` let a <10 KB PDF expand to >1 GB strings in <100 ticks (OOM) | Cap CMap dest to <=32 UTF-16 units & total CMap chars; charge output chars and cap extracted text in `showText` | Open |
| S2-3 | High | [SEC:tables] L2722-2790 | Unbounded columns in `tryTableAt` re-run `placeInColumns` on all prior rows (`O(R^3)` CPU, `O(R^2)` cells; 600 rows = 1.4 s / 360k cells; 2k rows OOM DOM/DOCX) | Cap columns (e.g. `MAX_TABLE_COLS = 64`) and total cells per table; abort table match past cap | Open |
| S2-4 | Med | [SEC:content-ops] L2464, [SEC:pdf-lexer] L1166-1168 | Repeated Form XObject `Do` allocates `bytesToLatin1` without `reserveDecoded`/`MAX_PAGE_CONTENT`, and `skipWS` `%` comment loop charges 0 ticks (GBs scanned in <3% `MAX_OPS`) | Charge `reserveDecoded` / `MAX_PAGE_CONTENT` per `Do` invocation and tick `budget` per 4 KB inside `skipWS` comment loop | Open |
| S2-5 | Med | [SEC:xref] L1772-1773 | `parseObjectAt` runs `indexOf("endstream", p)` across up to 100 MB per object without charging `budget`; in `scanFallbackTrailer` (L1832) causes `O(N*size)` CPU DoS | Charge `budget.tick(Math.ceil(scanned / 4096))` on `endstream` scan and record when none remains after `p` | Open |
| S2-6 | Low | [SEC:lines] L2595-2599, [SEC:content-ops] L2411, L2414 | `Math.min/max.apply` overflows stack on lines with >100k items; `ops.length > 4096` trim runs only on operators; `gstack` (`q`) uncapped | Replace `.apply` with loop; trim `ops` on push; cap `gstack.length` (e.g. 256) | Open |

Verdict: FAIL 6

## Step 7 Recheck — Round 1 (`SECURITY` / `RE_VERIFY`, Antigravity (Gemini), 2026-12-26)
Rechecked the six Step 3 security fixes from `reports/review/pdf-to-word-fixes.md` in `src/pdf-to-word.html` via code read and read-only Node PoCs:

| ID | Sev | Where | Recheck result | Status |
|---|---|---|---|---|
| S2-1 | High | [SEC:pdf-lexer] L1346, [SEC:content-ops] L2418 | Unambiguous number regex + 128-char guard; 1 MB digit-run+char completes in 6.0 ms | Fixed |
| S2-2 | High | [SEC:cmap] L1456-1461, [SEC:show-text] L2366-2392 | `hexToUtf16` caps dest at 32 units, but `showText` lacks shared page/doc output budget and silently cuts at 1,048,576 chars (`partial=false`); 164 KB PDF yields 5,242,880 chars / 10,529 ticks (matches Q5-1) | Reopened |
| S2-3 | High | [SEC:tables] L2732-2760 | `MAX_TABLE_COLS=64` and `MAX_TABLE_ROWS=500` caps hold; 600 shifting-x rows finish in 20.3 ms (64 cols, 63 rows) | Fixed |
| S2-4 | Med | [SEC:content-ops] L2474-2477, [SEC:pdf-lexer] L1171-1174 | Comment loop ticks per 4 KB and `Do` ticks `ceil(len/256)`, but repeated cached Form `Do` still bypasses `MAX_PAGE_CONTENT` and `reserveDecoded` (70x 1 MiB copies 70 MiB on 1 page; `decodedTotal=1,049,558 B`, 305,465 ticks; matches Q5-2) | Reopened |
| S2-5 | Med | [SEC:xref] L1778-1782 | `parseObjectAt` charges `ceil(scanned/4096)` ticks for `endstream` scan (1 MiB = 262 ticks) | Fixed |
| S2-6 | Low | [SEC:lines] L2608-2618, [SEC:content-ops] L2407, L2424 | Min/max loops handle 150k items on 1 line; `ops` trimmed each turn; `gstack` capped at 256 | Fixed |

FAIL 2

## Step 7 Recheck — Round 2 (`SECURITY` / `RE_VERIFY`, Antigravity (Gemini), 2026-12-26)
Rechecked the two Step 6 security fixes (`Q5-1`/`S2-2` and `Q5-2`/`S2-4`) from `reports/review/pdf-to-word-fixes.md` in `src/pdf-to-word.html` via code read, script syntax check (`vm.Script` PASS), and read-only Node PoCs (`S2-1`, `S2-3`, `S2-5`, `S2-6` already confirmed Fixed in round 1):

| ID | Sev | Where | Recheck result | Status |
|---|---|---|---|---|
| S2-2 / Q5-1 | High | [SEC:limits] L784-786, [SEC:extract-page] L2307-2319, [SEC:show-text] L2366-2407 | Shared per-page (2 M) and per-doc (32 M) char counters charged before `text += ch`; limit sets `textCapped` and `partial=true`. PoCs: 5x32 KB Tj & 100x1 KB Tj cap at 2,097,152 chars (`partial=true`); 18-page x 2 M doc caps at 33,554,432 chars (`partial=true` from p.17) | Fixed |
| S2-4 / Q5-2 | Med | [SEC:extract-page] L2306, [SEC:content-ops] L2484-2492 | Form `Do` adds `formBytes.length` to `pageCopyBytes` (>64 MB throws `MSG.PAGE_BUDGET`) and calls `reserveDecoded` (>256 MB throws `MSG.DOC_BUDGET`) before `bytesToLatin1`. PoCs: 70x1 MiB 1-page & nested Form `Do` throw `PAGE_BUDGET`; 5p x 60x1 MiB throws `DOC_BUDGET` | Fixed |

CLEAN
