# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:tokenizer]+314–338,370–374 | Dropped content leaks into PDF: `<script>hidden</scriptx>LEAK</script>` prints LEAK; `<template><div title="</template>">LEAK</div></template>` prints the attribute tail and LEAK. Closing-prefix searches lack tag boundaries; tree skipping parses quoted attribute text as tags. | Match complete closing tag names and scan skipped-tree tags with quote-aware boundaries. | Open |
| S2-2 | Med | [SEC:tokenizer]+302–304,377–378 | Plain-object tag lookups accept inherited properties: `<constructor>keep</constructor><p>safe</p>` drops keep, violating unknown-tag text retention. No prototype mutation observed. | Use own-property checks or null-prototype maps for tag membership, including BLOCK_BREAK_TAGS. | Open |
| S2-3 | Med | [SEC:tokenizer]+329–338,377–378 | `<svg/><p>safe</p>` produces zero blocks: skipped-tree handling runs before self-closing detection and consumes the remaining document. | Recognize self-closing skipped elements before searching for their closing tags; keep following text. | Open |
| S2-4 | Med | [SEC:convert]+1126–1127 | Pasted `x` plus 100,000 CRLF pairs (200,001 code points) converts after normalization shrinks it; file loading rejects that same raw length. | Enforce MAX_HTML_CHARS on raw input before CRLF normalization, consistently with file loading. | Open |
Static checks: P0 CSP present; all 19 SEC anchors match the build table; text-only preview, PDF literal escaping, fixed page.pdf, local Blob/File/clipboard APIs; no executable HTML, dynamic evaluation, network or storage sink found.
Validation: local Node VM exercised the four findings, two S2-1 cases, and an H1 baseline; no browser/network test run. No numeric form inputs; numeric entities have finite/range checks. Source unchanged; Fixes: none.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30
- S2-1: Open, Med, [SEC:tokenizer]+314–347. Original prefix/quoted-attribute and comment cases pass; `</script_>` still terminates raw skipping, and a script string containing `</template>` ends tree skipping early. Both reproduce dropped-content leakage. Require an HTML end-tag delimiter and respect raw-text contents while scanning dropped trees.
- S2-2: Fixed, [SEC:tokenizer]+357–358,397–398; [SEC:block-builder]+723. Own-property and constructor-text/non-void assertions pass; changed block membership uses hasOwnTag.
- S2-3: Fixed, [SEC:tokenizer]+397–398. `<svg/><p>safe</p>` preserves safe.
- S2-4: Fixed, [SEC:convert]+1144–1148. Raw 200001 code points rejected; 200000 accepted before CRLF normalization.
- Validation: Node VM executed actual fixed tokenizer and convert functions; entity/Unicode and downstream conversion dependencies stubbed. ASCII-index adjacent check passes. Source unchanged; no browser, full PDF or network recheck. Fixes: none.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-30
- S2-1: Open, Med, [SEC:tokenizer]+316,341. Both round 1 reproductions now pass, along with original prefix/quoted-attribute, style/title raw text, comment and nested-template cases (8 OK).
- Remaining case 1: `<script>hidden</script >LEAK</script><p>safe</p>` returns `LEAK</script><p>safe</p>`; here ` ` denotes an actual U+00A0. JavaScript whitespace is broader than HTML closing-tag whitespace.
- Remaining case 2: `<template><script/>"</template>"</script>LEAK</template><p>safe</p>` returns the suffix after the script string's apparent template close, exposing LEAK; script is not an HTML void element despite the slash.
- Fix: use HTML ASCII whitespace for the raw closing-name delimiter; apply raw-text skipping to script/style/title inside dropped trees even with a trailing opening-tag slash.
- Validation: actual changed skip functions executed in Node VM; 10 direct skip-offset/suffix checks, 8 OK and 2 FAIL. No full conversion, PDF, DOM/browser or runtime network recheck. Other security findings unchanged and not reread. Fixes: none; source unchanged.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-30
- S2-1: Fixed, [SEC:tokenizer]+316,341. Real U+00A0 no longer closes script early; slash-marked script/style/title inside dropped trees now have their raw content skipped.
- Validation: actual changed skip functions executed in Node VM; all 27 direct skip-offset/suffix assertions OK. Includes all 10 prior cases, 7 permitted HTML delimiter cases, 8 invalid delimiter cases and slash-marked style/title regressions.
- Scope: S2-1 only; unchanged S2-2 through S2-4 retain prior Fixed status. No full conversion, PDF, DOM/browser, runtime network or gate rerun. Fixes: none; source and receipt unchanged.
CLEAN
