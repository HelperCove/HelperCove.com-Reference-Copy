# Wave rebuild — independent security review (Step 2)

Date: 2026-12-29. Reviewer: independent subagent (Freebuff), read-only.
Scope: 11 rebuilt pages from Wave 1 and Wave 2. Sources read: `src/<slug>.html`, `src/_shared/{image-io,pdf-core,pdf-render,pdf-make,zip}.js`, `scripts/build_and_stamp.py` (exact P0/P1/P2 strings), `manifests/models.json`, `manifests/tools.json`, `reports/<slug>.json`, `docs/01-CODING-ANNOTATION-RULES.md`, `docs/04-CODE-REVIEW-PROCESS.md`, `docs/SECURITY_AND_CSP.md`. The built dist file was hashed for each page and matched to the manifest (`dist_stamp=OK`, `man=OK` for all 11).
Note: `movie-maker.html` and `split-pdf.html` hold inlined vendor bundles (Mediabunny 1.66.8; pdf-lib + fflate 0.8.2). I scanned the bundle lines for network, storage, eval, `Function(`, HTML sinks and dynamic script creation: 0 hits (only licence URLs inside error strings).

## Per-page result

| Page | Profile | CSP exact | Sinks (innerHTML/eval/storage) | Network | Verdict |
|---|---|---|---|---|---|
| audio-to-text | P1 | yes | none; textContent only | fetch of the 12 whisper files only; size + SHA-256 checked before use | CLEAN |
| audio-to-text-no-ai | P0 | yes | none | no fetch, no Worker | CLEAN |
| image-to-text | P1 | yes | none; textContent only | fetch of the 10 tesseract files only; size + SHA-256 checked; language bytes passed in memory, `cacheMethod:"none"` | CLEAN |
| image-to-text-no-ai | P0 | yes | none | no fetch, no Worker | CLEAN |
| movie-maker | P2 | yes | none; textContent only | none | CLEAN |
| compress-pdf | P0 | yes | none | none | CLEAN |
| pdf-to-word | P0 | yes | none | none | CLEAN |
| pdf-editor | P0 | yes | none | none | CLEAN |
| merge-pdf | P0 | yes | none | none | CLEAN |
| split-pdf | P2 | yes | none (pdf-lib/fflate bundles clean) | none | CLEAN |
| compress-image | P2 | yes | none; blob worker only | none | CLEAN |

## Positive checks
- One CSP meta per page, in `<head>`, equal to P0/P1/P2 after trailing `;` strip. P1 pages carry `hc-models` + `hc-fallback` + the `/*@models-json*/{}` marker; P0/P2 pages carry no `hc-models`.
- No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`, `document.cookie`, `localStorage`, `sessionStorage`, `indexedDB`, `WebSocket`, `sendBeacon`, `window.open`, `<base>`, refresh meta or `javascript:` in any of the 11 pages or the 5 shared files.
- All `setAttribute` calls are fixed attributes (`aria-*`, `role`, `data-*`, `href` for the twin link rewrite to a fixed hosted URL).
- External `<a target="_blank">` links are static documentation links with `rel="noopener noreferrer"`.
- Model bases come from the build-injected registry table (`whisper` on `pub-5d3d…`, `tesseract` on `pub-8d74…`), pinned to the two allowed hosts; CSP `connect-src` limits requests to those hosts.
- Download names: fixed names (pdf-to-word, movie-maker) or the original base name cleaned of path marks, control chars and length-capped; pdf-editor reduces the base to ASCII letters/digits; image-to-text, image-to-text-no-ai and audio-to-text-no-ai use the ASCII base name. No user name reaches DOM HTML.
- Shared `_shared/*.js`: no sinks; `saveBlob` sets `rel="noopener"`, a cleaned `download` name, removes the link and revokes the URL.
- 4 zones and `[SEC:]` anchors present in all 11 pages; one `MSG` object in each (`pdf-to-word` uses `Object.freeze`, line 809).

## Findings (High/Med: none)

- **W-S1 — Low — `src/_shared/image-io.js:254`, `src/audio-to-text.html:943`, `src/merge-pdf.html:491`, `src/split-pdf.html:392`** — Download names built from a user file name keep Unicode bidi control characters (U+202A–U+202E, U+2066–U+2069); `compress-pdf` strips them, these four do not. A hostile name can show a false extension in the saved file. Fix: add the same bidi/zero-width strip regex used by `compress-pdf.html` `sanitizeBaseName`.
- **W-S2 — Low — `src/movie-maker.html:29`** — The CSS part of Zone 2 has a START marker but no END marker (2 START, 1 END). Pre-existing from batch-11; the other pages wrap CSS in a START/END pair. Fix: add the missing END comment after the CSS block.
- **W-S3 — Low (informational) — `src/audio-to-text.html:388`, `src/image-to-text.html:486`** — The fetch URL is `m.base + f.path` without a runtime host check. Safe today because `m.base` is build-injected and `connect-src` pins the two hosts. No change needed; keep the base out of any user-controlled path in later edits.

Accepted limits not re-reported: HCRender preview approximation, pdf-editor whiteout overlay, no WASM AVIF encoder, WebKit lacks WebCodecs, page caps (20 / 60 / 200), compress-image limits.

Verdict: CLEAN (0 High, 0 Med, 3 Low).
