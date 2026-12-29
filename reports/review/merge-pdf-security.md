# merge-pdf Security Review (Step 2 — BLIND_AUDIT)

- Scope: `src/merge-pdf.html`, `src/_shared/pdf-core.js` (inlined at L454), `reports/review/merge-pdf-build.md`.
- Pass checks: CSP exact P0 (L32); 0 network/storage/eval/innerHTML/document.write sinks; DOM writes use `textContent`; file name/type/size checked pre-read (L997-1002); limits (L848-858) & ZIP/output caps enforced pre-alloc; stamp WinAnsi + `serialiseString` (L657-711, L1679) blocks operator injection; range text parsed not evaluated (L1371); null-proto dicts prevent prototype pollution; `/Outlines` & `/AcroForm` absent in source (safe; contradicts ledger F1—Step 3 Lead to verify).

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | High | `[SEC:core-cmap]` `pdf-core.js` L756,760-764,770,774-778 | `/beginbfchar([\s\S]*?)endbfchar/g` & `bfrange` regexes suffer O(N^2) ReDoS when closing tag is absent (1.37s/240KB), bypassing `MAX_OPS`/Cancel; invalid entries `continue` before `charge()`. | Replace block regexes with linear `indexOf` (break if end tag missing) and call `await charge()` before `continue`. | Open |
| S2-2 | High | `[SEC:copy-clone-value]` `pdf-core.js` L2542-2567, `[SEC:copy-phase2]` L2708-2714 | `copyPages()` does not block `/Type /Filespec`, `/Type /EmbeddedFile`, `/AF` (PDF 2.0/A-3 Associated Files), `/EF`, or stream external-file keys `/F`, `/FFilter`, `/FDecodeParms`, letting embedded payloads & external URL/UNC refs survive into output. | Drop `Filespec`/`EmbeddedFile` in `cloneValue()`, strip `AF`/`EF` across `cloneValue()`/`cloneAnnotation()`/Phase 2, and strip `F`/`FFilter`/`FDecodeParms` on `PdfStream.dict`. | Open |
| S2-3 | Med | `[SEC:copy-annotation]` `pdf-core.js` L2667-2680 | `cloneAnnotation()` uses a 6-subtype/11-key denylist instead of an allowlist (unknown subtypes & keys like `AF`/`EF`/`JavaScript`/`RichMediaContent`/`3DD`/`Sound`/`Movie`/`Rendition` pass) and uses 1-hop `getObj()` without rejecting `PdfRef`/`PdfName`. | Resolve via `resolveField()`, reject `PdfRef`/`PdfName`, allowlist safe visual subtypes, and allowlist/strip active/media/file keys. | Open |
| S2-4 | Med | `[SEC:page-ranges]` `merge-pdf.html` L525-541 | `source.replace(/\s*-\s*/g, "-")` has O(N^2) ReDoS on spaces (3.36s/50k spaces); uncapped range length/token count allows `tokens * pageCount` UI freezes on `#rangeInput`/`#stampRange`. | Cap range input length (e.g. 2000 chars) & token count, and normalize spaces/dashes in linear time (`replace(/\s+/g, " ").replace(/ ?- ?/g, "-")`). | Open |

Verdict: FAIL 4

## Step 7 Recheck (Round 1 — RE_VERIFY, Antigravity (Gemini), 2026-12-26)

- Rechecked only the fixed security blocks named in `reports/review/merge-pdf-fixes.md` (`src/_shared/pdf-core.js` `[SEC:core-cmap]`, `[SEC:copy-clone-value]`, `[SEC:copy-annotation]`, `[SEC:copy-phase2]`; `src/merge-pdf.html` `[SEC:page-ranges]`).
- `S2-1` (`[SEC:core-cmap]` L741-817): **Fixed** — linear `indexOf` block scan, bounded hex/array regexes, and `await charge()` before `continue` (Node check: 20k missing-end tags 2 ms; 4 invalid entries charged 4 ticks).
- `S2-2` (`[SEC:copy-clone-value]` L2542-2590, `[SEC:copy-phase2]` L2715-2745): **Fixed** — `/Type /Filespec` and `/EmbeddedFile` dicts/streams dropped, `AF`/`EF`/`EmbeddedFiles` skipped, stream `F`/`FFilter`/`FDecodeParms` deleted (Node `copyPages`/`writePdf` check: 0 leaked markers).
- `S2-3` (`[SEC:copy-annotation]` L2678-2725): **Fixed** — `PdfRef`/`PdfName` dropped and `AF`/`EF`/`JavaScript`/`RichMediaContent`/`3DD`/`Rendition`/`Sound`/`Movie` stripped; residual denylist accepted with generic `cloneValue` + `sanitiseAction` guards (Node check: `PdfName`/`PdfRef` dropped, active/media keys absent, safe `Text` kept).
- `S2-4` (`[SEC:page-ranges]` L517-552): **Fixed** — 2,000-char / 500-token caps and linear whitespace/dash folding (Node check: 50k spaces 0 ms refused, 501 tokens refused, valid Unicode dash parsed).

CLEAN
