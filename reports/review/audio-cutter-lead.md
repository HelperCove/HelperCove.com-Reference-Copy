# audio-cutter: Step 3 lead review (BLIND_AUDIT)
2026-12-28; Claude Sonnet; read-only static review of src/audio-cutter.html (no browser run in this step).

Read: CSP line 25, file-load 1073-1177, renderOffline 1620-1650, preview/download 1700-1760, theme and web-only 2019-2083.

Checks:
- CSP is P2 exactly (connect-src 'none', worker-src blob:, media-src blob:, wasm-unsafe-eval).
- No innerHTML, outerHTML, document.write, eval, new Function, storage APIs, fetch or XHR (Grep on the page).
- Build report tag table: all 9 tag lines (351, 392, 768, 833, 1073, 1074, 1216, 1628, 1721) match the code. 19 [SEC:] anchors found; the build report tag table lists none of them (scope note for L3-3).
- Download uses a Blob URL with `rel=noopener`, revoked after 1.5 s. Theme is memory only. [data-web-only] is hidden on file://.
- File checks (type, size, clip count, decode, 60 min, 2 h joined) run in order before a clip is made.

Findings:
| ID | Sev | Anchor / line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | [SEC:file-load] 1155-1169 | A valid large file is decoded fully before the 60 min and 2 h checks reject it (same as the build report [IMPROVE]). Bounded by the 100 MB file limit. | None; accept. A pre-decode duration check is not possible without decoding. | Open (to be Accepted) |
| L3-2 | Low | [SEC:file-load] 1149 | The clip-count check runs before the async decode, and the queue is sequential, so the limit cannot be exceeded. | None needed. | Open (to be Accepted) |
| L3-3 | Low | build report tag table | The table lists [TAG] lines only, not the 19 [SEC:] anchors. | Noted in audio-cutter-fixes.md; builder report not edited. | Open (to be Accepted) |

No High or Medium findings of my own (security S2-1 and S2-2 merged below in the fixes report). Not verified in this step: visual Design B (contrast, 320/768/1280 px), saved-copy run. These stay UNVERIFIED here.
