# pdf-editor — Step 2 SECURITY (BLIND_AUDIT)
Model: Antigravity (Gemini) | Date: 2026-12-26 | Scope: src/pdf-editor.html, src/_shared/pdf-core.js, src/_shared/pdf-render.js
Clean checks: CSP exact P0; 0 network/storage/API sinks; 0 innerHTML/eval/document.write; createElement/textContent page list (L1743) & fixed colour swatches (L2135); overlay (4096px/16MP, L1926) & preview caps (L2033); image limits (25MB/100MP/16384px, L2405; embed 4096px/8MP, L2514); safe download names (L662); copyPages Filespec/EmbeddedFile/AF/EF/action allowlist.

| ID | Severity | Where ([SEC:name] + line) | Problem | Fix | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| S2-1 | High | `[SEC:core-lexer-value]` `src/_shared/pdf-core.js:616`, `[SEC:core-doc-op-loop]` `:1699`, `[SEC:render-reader-value]` `src/_shared/pdf-render.js:335` | Quadratic ReDoS in `/^[+-]?(\d+\.?\d*|\.\d+)$/` (adjacent `\d+\d*` without `.`); a crafted ~1-10 KB Flate PDF token of digits ending in a letter hangs the tab synchronously (1.67s at 40 KB, hours at 8 MB) with no yield/Cancel. | Replace all three regexes with linear `/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/` (shared file: log for shared approval if read-only in Step 3). | Open |
| S2-2 | High | `[SEC:export]` `src/pdf-editor.html:2630,2790,2847` | `buildOutputBytes` omits `maxBytes` on `HCPdf.writePdf` (L2847) and `importCopiedPage` calls `copyPages(srcDoc,[srcIndex])` per page (L2630), duplicating shared streams up to 200x and bypassing `SESSION_BUDGET` (1 GB) into multi-GB tab OOM on export (also drops cross-page internal links). | Pass a bounded `maxBytes` (e.g. remaining session budget) to `HCPdf.writePdf`, and copy pages per source in one `copyPages(srcDoc,indices,{budget})` batch (or shared object map) so shared streams deduplicate and kept-page links remap. | Open |
| S2-3 | Med | `[SEC:render-reader-value]` `src/_shared/pdf-render.js:194-339` | `ContentReader` stores `this.budget` (L194) but never ticks it, enforces no `MAX_TOKEN_CHARS` cap in `readWord`/`readName`/`readLiteral`/`readHex`, and has no nesting depth limit in `readValue()`; crafted 64 MB content streams with huge arrays/strings freeze the tab uncharged and deep `[[[` overflows the stack. | Charge `this.budget.tick()` inside `ContentReader` loops, enforce `HCPdf.MAX_TOKEN_CHARS` (8 MB) on tokens/strings, and guard `readValue(depth)` at `HCPdf.MAX_PDF_DEPTH` (64). | Open |
| S2-4 | Med | `[SEC:source-load]` `src/pdf-editor.html:1596-1645,1656-1695` | `openFile` and `appendPdfFile` omit an `editSession` guard on `releaseMem(srcReserve)` and state cleanup (unlike `onImagePicked` L2412); dropping a second PDF onto `#dropZone` during `openFile` or clearing+reopening during `appendPdfFile` lets the cancelled load subtract its old reserve from the new session's `state.memUsed` (bypassing 1 GB cap) and wipe `state.model`/workspace. | Capture `const session = state.editSession;` before `reserveMem` in `openFile` and `appendPdfFile`, and guard `releaseMem`, status updates, and workspace teardown with `if (session === state.editSession)`. | Open |
| S2-5 | Low | `[SEC:overlay-stream]` `src/pdf-editor.html:486-492,1036,1038,1941,3013` | `FONT_RES` and `FONTS` inherit `Object.prototype`, so `FONT_RES[op.font]` (L1036) and `FONTS[val]` (L1941, L3013) resolve `"toString"`/`"constructor"` to truthy functions injected into `/Tf` syntax; `buildOverlayStream` also omits `clampText(op.text)` at L1038. | Build `FONT_RES`/`FONTS` with `Object.create(null)` (or `Object.hasOwn`) and clamp `op.text` via `clampText(op.text)` in `buildOverlayStream`. | Open |

Verdict: FAIL 5

## Step 7 SECURITY / RE_VERIFY (round 1) — 2026-12-26
Model: Antigravity (Gemini) | Scope: fixed security blocks named in `reports/review/pdf-editor-fixes.md` (code read only; no source edits)

| ID | Severity | Where ([SEC:name] + line) | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| S2-1 | High | `[SEC:core-lexer-value]` `src/_shared/pdf-core.js:616,1699`; `[SEC:render-reader-value]` `src/_shared/pdf-render.js:335` | Unchanged: `/^[+-]?(\d+\.?\d*|\.\d+)$/` remains quadratic ReDoS in all three locations; awaits router-approved shared fix. | Reopened |
| S2-2 | High | `[SEC:export]` `src/pdf-editor.html:489,2641-2648,2865` | Incomplete: `OUTPUT_MAX_BYTES` (1 GB) + `copyTally` stop unbounded multi-GB growth, but 1 GB output + 256 MB writer scratch are outside `sessionRemaining()`/`SESSION_BUDGET` (>2.25 GB combined), and per-page `copyPages(srcDoc,[srcIndex])` at L2641 still duplicates shared streams up to 200x and drops kept-page internal links. | Reopened |
| S2-3 | Med | `[SEC:render-reader-value]` `src/_shared/pdf-render.js:194-339` | Unchanged: `ContentReader` still has zero `budget.tick()` calls, no `MAX_TOKEN_CHARS` cap in token/string readers, and no `readValue()` recursion depth guard; awaits router-approved shared fix. | Reopened |
| S2-4 | Med | `[SEC:source-load]` `src/pdf-editor.html:1611-1641,1675-1701` | Verified fixed: `openFile` and `appendPdfFile` capture `state.editSession`, recheck after each `await`, and return in `catch` before `releaseMem` or workspace teardown when stale; `endJob` ignores stale tokens. | Fixed |
| S2-5 | Low | `[SEC:overlay-stream]` `src/pdf-editor.html:491-497,1041-1043` | Verified fixed: `FONT_RES`, `FONT_PDF`, and `FONTS` are null-prototype maps (`Object.create(null)`), and `buildOverlayStream` clamps text via `clampText(op.text)` at L1043. | Fixed |

FAIL 3

## Step 7 SECURITY / RE_VERIFY (round 2) — 2026-12-26
Model: Antigravity (Gemini) | Scope: Step 6 fixed security blocks in `reports/review/pdf-editor-fixes.md` and remaining shared security blocks (code read only; no source edits)

| ID | Severity | Where ([SEC:name] + line) | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| S2-2 / Q5-3 | High | `[SEC:export]` `src/pdf-editor.html:2794-2796,2873` | Verified fixed: `outLimit = Math.min(OUTPUT_MAX_BYTES, Math.floor((sessionRemaining() - 65536) / 2))`, refuses `< 1 MB` up front, and passes `outLimit` as both `maxBytes` and `maxScratchBytes` to `HCPdf.writePdf` so output + scratch fit inside `SESSION_BUDGET`. | Fixed |
| S2-2 dedupe / Q5-5 | Low | `[SEC:export]` `src/pdf-editor.html:2641-2671,2798-2810` | Verified fixed: `importCopiedPages` batches one `HCPdf.copyPages` call per source, deduplicating shared streams (checked by `copyTally.bytes <= outLimit`), keeping per-page distinct dicts for duplicates, and remapping kept-page internal links. | Fixed |
| L3-4 / Q5-6 | Low | `[SEC:limits]` L490; `[SEC:overlay-stream]` L1034; `[SEC:pointer]` L2354 | Verified fixed: `MAX_DRAW_POINTS = 20000` stops UI point appends at L2354 and bounds `buildOverlayStream` draw loop at L1034. | Fixed |
| S2-1 / Q5-1 | High | `[SEC:core-lexer-value]` `src/_shared/pdf-core.js:616,1699`; `[SEC:render-reader-value]` `src/_shared/pdf-render.js:335` | Still unchanged: `/^[+-]?(\d+\.?\d*|\.\d+)$/` quadratic ReDoS remains open; awaits router-approved shared fix. | Reopened |
| S2-3 / Q5-2 | Med | `[SEC:render-reader-value]` `src/_shared/pdf-render.js:194-339` | Still unchanged: `ContentReader` still omits `budget.tick()`, `MAX_TOKEN_CHARS`, and `readValue()` depth limit; awaits router-approved shared fix. | Reopened |

FAIL 2

## Step 7 SECURITY / RE_VERIFY (round 3) — 2026-12-26
Model: Antigravity (Gemini) | Scope: remaining open security blocks per Step 6 round 2 in `reports/review/pdf-editor-fixes.md` (no source edits occurred; page-local security findings already verified Fixed in R1-R2)

| ID | Severity | Where ([SEC:name] + line) | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| S2-1 / Q5-1 | High | `[SEC:core-lexer-value]` `src/_shared/pdf-core.js:616,1699`; `[SEC:render-reader-value]` `src/_shared/pdf-render.js:335` | Still unchanged: `/^[+-]?(\d+\.?\d*|\.\d+)$/` quadratic ReDoS remains in all three locations; requires router-approved shared fix. | Reopened |
| S2-3 / Q5-2 | Med | `[SEC:render-reader-value]` `src/_shared/pdf-render.js:194-339` | Still unchanged: `ContentReader` still omits `budget.tick()`, `MAX_TOKEN_CHARS` cap, and `readValue()` recursion depth limit; requires router-approved shared fix. | Reopened |

FAIL 2

## Step 7 SECURITY / RE_VERIFY (round 4) — 2026-12-26
Model: Antigravity (Gemini) | Scope: router-approved shared security fixes in `src/_shared/pdf-core.js`, `src/_shared/pdf-render.js`, and new `/Outlines`/`/AcroForm` allowlist carry in `src/pdf-editor.html` (no source edits)

| ID | Severity | Where ([SEC:name] + line) | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| S2-1 / Q5-1 | High | `[SEC:core-lexer-value]` `src/_shared/pdf-core.js:616`, `[SEC:core-doc-op-loop]` `:1699`, `[SEC:render-reader-value]` `src/_shared/pdf-render.js:366` | Verified fixed: all three regexes replaced with linear `/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/`; empirical node check: 40k digits = 0 ms, 400k = 3 ms, 2M = 16 ms. | Fixed |
| S2-3 / Q5-2 | Med | `[SEC:render-reader-value]` `src/_shared/pdf-render.js:180-370`, `[SEC:core-limits]` `src/_shared/pdf-core.js:2885` | Verified fixed: `ContentReader._tick()` charges `budget.tick()` in all loops (`skipWS`, `readWord`, `readName`, `readLiteral`, `readHex`, `readValue`, dict/array guards); `HCPdf.MAX_TOKEN_CHARS` (8 MB, exported) caps all tokens/strings; `readValue(depth)` enforces `HCPdf.MAX_PDF_DEPTH` (64). | Fixed |

New code check (`Q5-4`): `[SEC:copy-outlines]` (`pdf-core.js:2758-2846`), `[SEC:copy-acroform]` (`:2847-2860`), and `src/pdf-editor.html:2676-2682,2876-2918` use strict allowlists (plain string `/Title` + kept-page `/Dest` bounded by 5,000 items / depth 64 / `budget.tick(1)`; `/AcroForm` carries only already-sanitised `keptWidgets` with `NeedAppearances: true`, stripping `/XFA`/scripts). All security findings (`S2-1`..`S2-5`, `L3-4`) are now Fixed.

CLEAN

## Step 7 SECURITY / RE_VERIFY (round 5) — 2026-12-26
Model: Antigravity (Gemini) | Scope: round-4 router-applied shared fixes only (`src/_shared/pdf-render.js` `[SEC:render-reader-literal]` L255-289, `src/_shared/pdf-core.js` `[SEC:copy-annotation]` L2704-2756 & `[SEC:copy-outlines]`, `src/pdf-editor.html` `[SEC:export]` L2885-2909; code read only, no source edits)

| ID | Severity | Where ([SEC:name] + line) | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| Q5-2 / S2-3 | Med | `[SEC:render-reader-literal]` `src/_shared/pdf-render.js:255-289` | Clean / Fixed: `readLiteral` now uses a monotonic loop-step counter (`if ((++steps & 4095) === 0) this._tick(1)`) alongside entry `_tick(1)` and `p - start > MAX_TOKEN \|\| out.length > MAX_TOKEN` (8 MB). Two-char escapes, octal escapes, and CRLF continuations cannot skip checkpoints; budget/cancellation errors propagate. | Fixed |
| Q5-4 / R4 (`S7-1`) | Med | `[SEC:copy-annotation]` `src/_shared/pdf-core.js:2704-2756` | Regression found (`S7-1`, Med): `INHERIT_KEYS` allowlist, `plainFieldVal` (primitives/`PdfName`/flat array <= 5000), `Object.create(null)`, `seenParents` cycle guard, `pdepth < 64`, and `budget.tick(1)` are sound, **but** inherited `/T` concatenation (`parentNames.reverse().join(".")`, L2734-2755) has no length cap. A crafted ~5 KB Flate PDF with one 2 MB indirect `/T` string shared across 64 distinct `/Parent` dicts and 16 kept Widgets allocates 2 GB of brand-new retained strings inside `copyPages()` before `copyTally` (streams only) or `writePdf` `maxBytes` run, bypassing `SESSION_BUDGET` (1 GB); 64 x 8 MB exceeds V8 max string length (`RangeError`). Fix: cap cumulative qualified `/T` length (e.g., `<= 4096` chars) while collecting `parentNames` and joining `clonedAnnot.T`. | Reopened |
| Q5-4 (outlines) | — | `[SEC:copy-outlines]` `src/_shared/pdf-core.js:2798-2886`; `[SEC:export]` `src/pdf-editor.html:2885-2909` | Clean: merged source-B outline reparenting loop is bounded (`sibGuard++ < 5000`) over freshly built acyclic outline lists, sets `sib.Parent = rootOutRef`, deletes the orphaned source-B root (`objects.delete`), and keeps the 5,000-item / depth-64 / `GoTo`+`Dest` allowlist intact. | Fixed |

FAIL 1

## Step 7 SECURITY / RE_VERIFY (round 6) — 2026-12-26
Model: Antigravity (Gemini) | Scope: round-5 router-applied `S7-1` fix block only (`src/_shared/pdf-core.js` `[SEC:copy-annotation]` `cloneAnnotation` L2708-2765; code read + local node edge-case check, no source edits)

| ID | Severity | Where ([SEC:name] + line) | Recheck Result | Status |
| :--- | :---: | :--- | :--- | :---: |
| Q5-4 / R4 (`S7-1`) | Med | `[SEC:copy-annotation]` `src/_shared/pdf-core.js:2708-2765` | Verified fixed: `MAX_FIELD_NAME_CHARS = 4096` and `nameRoom` budget slice each parent `/T` to remaining room and charge the join dot (`nameRoom -= part.length + 1`), stopping collection once `nameRoom <= 0`; the final join caps no-local `T` at `prefix.slice(0, 4096)` and local-string `T` at `room > 0 ? prefix.slice(0, room) + "." + local : local` (`<= 4096` chars), leaving non-string local `T` untouched. Node edge-case check passed all 8 cases (64x2 MB shared `/T` -> 4096; 64x8 MB + 8 MB local -> 4096; 64 empty -> 63; local 4094/4095/4096 -> 4096/4095/4096; non-string local preserved; `customer` + `name` + `local` -> `customer.name.local`). No other unbounded join or memory growth in the block; `pdepth < 64`, `seenParents`, `budget.tick(1)`, and `INHERIT_KEYS`/`plainFieldVal` allowlists remain intact. | Fixed |

CLEAN
