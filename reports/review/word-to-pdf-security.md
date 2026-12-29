# Security Audit (Step 2 BLIND_AUDIT) — word-to-pdf

Auditor: Antigravity (Gemini) · Date: 2026-12-26 · Scope: `src/word-to-pdf.html` (+ `@include` `_shared/zip.js`, `_shared/pdf-make.js`)
Checks: CSP exact P0 (L37); 0 network/storage/innerHTML/eval/document.write sinks; `textContent`-only DOM writes; filename/size/magic checks before unzip (L576, L2545); `HCZip` caps & `normalizeZipPath` (L505); `sniffImage` magic+bounds before decode (L2025); embedded Noto TTFs static & bounds-checked; no `basedOn` chain in current source (no cycle).

| ID | Severity | Location | Problem | Fix | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| S2-1 | High | `[SEC:list-marker]` L717-733, `[SEC:parse-docx-files-gen]` L643-695 | Plain `{}` maps (`counters`, `numbering`, `abstracts`, `levels`, `rels`, `styles`) keyed by untrusted XML attrs allow prototype pollution: `w:numId="__proto__"` makes `counters["__proto__"]` return `Object.prototype` and writes `Object.prototype[0..8]` (and `constructor` mutates `Object[0..8]`). | Use `Object.create(null)` (or `Map`) for `rels`, `numbering`, `abstracts`, `levels`, `styles`, `counters`, `simplified`; ignore empty/null keys. | Open |
| S2-2 | High | `[SEC:parse-table]` L977-1023, `[SEC:layout-table]` L1448-1522 | Empty table rows/cells never count toward `MAX_DOCX_BLOCKS` and `cols` is uncapped: a <400 KB XML with 1 wide row (50k `<w:tc/>`) and 1k rows passes all caps (`blockCount=1`) and emits `rows*cols` (50M) `rect` ops synchronously per row (tab freeze/OOM); `cols > ~47` also makes `colW - pad*2 <= 0` (negative `availW` and image scale in `wrapRuns`). | Count every table row against `MAX_DOCX_BLOCKS`, cap max columns per table (e.g. `MAX_TABLE_COLS = 64`), and clamp `availW = Math.max(1, ...)` in `layoutTable`/`wrapRuns`. | Open |
| S2-3 | Med | `[SEC:walk]` L1042-1045 | `<w:sdt>` recursion calls `yield* walk(sc, blocks, depth)` without incrementing `depth`, bypassing `if (depth > 8) return;` so small nested `<w:sdt><w:sdtContent>` XML exhausts the call stack (`RangeError`). | Pass `depth + 1` in `yield* walk(sc, blocks, depth + 1)` and align the JSDoc depth cap note. | Open |
| S2-4 | Low | `[SEC:wrap-runs]` L1364-1375 | Single huge paragraph (up to 16 MB XML, `blockCount=1`) splits and wraps unbounded tokens/lines synchronously before `drawLines` checks `MAX_PAGES`, stalling the tab. | Enforce a per-document line/op cap inside `wrapRuns` (aligned with `MAX_PAGES`) so oversized single paragraphs fail fast with `toomanypages`/`toobig`. | Open |

Verdict: FAIL 4

## Recheck — Step 7 SECURITY / RE_VERIFY (Round 1, 2026-12-26)

Auditor: Antigravity (Gemini) · Basis: `reports/review/word-to-pdf-fixes.md` + re-read of fixed blocks in `src/word-to-pdf.html` (static; no build/tests run).

| ID | Severity | Location | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| S2-1 | High | `[SEC:parse-docx-files-gen]` L632-737 | `simplified`, `rels`, `numbering`, `abstracts`, `levels`, `styles`, `counters` all use `Object.create(null)`; `__proto__`/`constructor` cannot pollute `Object.prototype` or `Object`. | Fixed |
| S2-2 | High | `[SEC:constants]` L387, `[SEC:count-unit]` L853, `[SEC:parse-table]` L1013-1016, `[SEC:layout-table]` L1492, L1515 | `MAX_TABLE_COLS = 64` enforced; every table row and cell calls `countUnit()` against `MAX_DOCX_BLOCKS`; `layoutTable` clamps text width and image scale to `>= 1` pt. | Fixed |
| S2-3 | Med | `[SEC:walk]` L1039-1064 | Separate `sdtLevel < 8` guard with `try/finally` decrement bounds `<w:sdt>` nesting without disturbing table `depth`; JSDoc updated. | Fixed |
| S2-4 | Med | `[SEC:wrap-runs]` L1283-1395 | Unchanged from Step 2 (accepted in Step 3 without code edit; reopened as `Q5-1` Med in Step 5 `F14` after 2 MB paragraph exceeded 1000 ms before first yield). Still requires a synchronous line/work bound in `wrapRuns`. | Reopened |

FAIL 1

## Recheck — Step 7 SECURITY / RE_VERIFY (Round 2, 2026-12-26)

Auditor: Antigravity (Gemini) · Basis: `reports/review/word-to-pdf-fixes.md`, `src/word-to-pdf.html` diff, and local Node probes of `[SEC:wrap-runs]` (no edits to `src/`).

| ID | Severity | Location | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| S2-4 / Q5-1 | Med | `[SEC:constants]` L389, `[SEC:wrap-runs]` L1295, L1337, L1350 | `MAX_WRAP_WORK = 150000` caps words and per-character splits in `addWord`, throwing `toobig` via the existing error path. Node V8 probes confirm 400k-word (2 MB) throws `toobig` in ~617 ms, 2M unbroken chars in ~452 ms, 15 MB `"a "` in ~2.9 s, and normal 5k-word paragraphs pass (~57 ms). `S2-1`–`S2-3` fixes remain intact; Step 6 footer ledger link (`Q5-2`, L359) uses `data-web-only` and `rel="noopener noreferrer"` (no CSP/network impact). Note: `cleanTextFor`/`split` still run before `work` hits 150k (non-blocking). | Fixed |

CLEAN
