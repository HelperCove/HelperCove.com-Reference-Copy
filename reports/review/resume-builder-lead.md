# resume-builder — Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-27
Read: head/CSS L1-175, markup L176-349, validate/clean L425-628, import/download/export L1736-1860, boot/theme/web-only L1884-1967. Anchor grep: 37 `[SEC:]` anchors, all in the build report table (line numbers match). Tag table lines L426, L530, L1737, L1765, L1794 verified against the code.

## Checks
- CSP is P0 (`connect-src 'none'`, no wasm-unsafe-eval). No innerHTML/outerHTML/document.write/eval/new Function/storage/fetch outside the inlined libs (hits in libs are inside comments/lib code, not page code).
- Design B shell order present: skip link, head, band with hue-text, workspace, .keep (Download + Inspect Annotated Source, both `data-web-only`), prose, footer with ledger link and 2 closed `<details>`. One `<h1>`.
- Tokens only; no gradients, shadows, web fonts. Light and dark token sets both defined; theme button flips and follows system until toggled; file: hides `[data-web-only]` and strips brand/category hrefs.
- Import: 2 MB cap before read, try/catch parse, known keys copied, arrays rejected, caps on styles. Download: Blob URL revoked. Export: single-flight with `finally`.
- Not run: browser, contrast measurement, screenshots (static read only).

## Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:preview-render] L141-158 | `.rb-sheet` uses fixed paper hex colours, not tokens. | None; it is a paper simulation and DECISION L1526 says so. | Accepted |
| L3-2 | Low | [SEC:preview-render] L145,L147 | User accent colour is used for title/rule on the white sheet; a pale accent can be low contrast in the preview and PDF. | None; the choice is the user's and the style is theirs to set. | Accepted |
| L3-3 | Low | Zone 1 L12-17 | Audit receipt still has placeholders (`<model>`, `<date>`). | None now; later steps fill the receipt and the stamp. | Accepted |

No High or Medium findings. No code edit needed.
