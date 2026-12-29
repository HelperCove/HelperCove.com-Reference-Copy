# compress-image build report — Wave 2 rebuild (2026-12-29, Freebuff)

- File: `src/compress-image.html` 136,087 B raw / 35,274 B gzip (excl. inlined `_shared/zip.js` + `_shared/image-io.js`).
- Zones: 4 present, exact markers. Functions: 64 declared in the page script, every function has a JSDoc header. `[SEC:]` anchors: 47 unique. One `MSG` object.
- CSP profile: **P2** now (meta updated to the exact P2 literal: adds `'wasm-unsafe-eval'`, `worker-src blob:`, `media-src blob:`; `connect-src` stays `'none'`). Reason: the encode pool uses blob Web Workers. No model meta.
- Zone 1 header: CSP line and Formula/Source updated to match (worker pool, no AVIF WASM codec).

## What changed
1. **Worker pool (new):** up to 4 blob Web Workers (`POOL_MAX_WORKERS = 4`) encode images in parallel; pool size = `min(4, CPU count, image count)` (`poolSize`). Each lane owns one worker; the worker source (`WORKER_SRC`) only does `OffscreenCanvas` + `putImageData` + `convertToBlob` on pixels already resized in the page, so messages need no id. Cancel, Clear all, a new run and invalid settings call `terminatePool()`, which terminates every worker at once and rejects pending jobs with code `canceled`. Workers are terminated after every run.
2. **Memory safety:** decoding, preview and pixel resize stay in the page, serialized by `prepareExclusive` (one decoded image / canvas at a time, so the shared HCImg 256 MB ledger stays exact). Encoded pixels in flight are capped by `POOL_MAX_PIXELS = 16.7 MP` (67 MB); large outputs wait for a free budget and run alone. Finished outputs keep the existing 256 MB cap.
3. **Fallbacks:** if `Worker` or blob URLs are unavailable the old sequential `HCImg.runQueue` path runs. If a worker is missing or fails (`no-offscreen`, `encode`, `worker`), that row re-runs on the page encoder (`convertRow`). A wrong output MIME from the worker is never accepted.
4. **Limits on the page:** new visible `#limitsNote` under the controls and updated guide/FAQ/JSON-LD: 50 MB and 64 MP per image, 300 images / 256 MB per batch, output 12,000 px per side and 16.7 MP, 256 MB retained outputs, up to 4 workers, large outputs one at a time, AVIF depends on the browser encoder.
5. **AVIF:** browser encoder only. When the browser has no AVIF encoder, rows show the clear message and no file is produced (never another format under `.avif`). The `MSG.avifHint` and page text say this.
6. **Trust copy from the last commit kept intact** (band trust line, save-row, drop-trust, boundary note, fun-fact, support-note, signoff, `►` summaries, shared CSS).

## Tags (line numbers)
- `[SECURITY]`: 628 (file type gate), 1035 (textContent only), 1824 (add files gate).
- `[LIMIT]`: 499, 500, 503 POOL_MAX_WORKERS=4, 504 POOL_MAX_PIXELS=16.7 MP, 509, 510, 511, 1824, 1882.
- `[DECISION]`: 505 (AVIF browser encoder only), 506 (worker pool; decode/prepare serialized), 507 (batch caps).
- `[ASSUME]`: 508. `[TODO-REVIEW]`: none.
- New anchors: `[SEC:worker-src]` 800, `[SEC:pool-limits]` 832, `[SEC:pool-worker]` 1327, `[SEC:pool-prepare]` 1427, `[SEC:pool-run]` 1479.

## Self-check (inlined temp copy outside the repo, Chromium headless)
- `node --check` on the inlined script: OK. Static scan: no innerHTML/eval/Function/document.write/storage/fetch/XHR/WebSocket, 0 requests outside the test site.
- Playwright 34/34: 4 images (PNG/JPG/WebP) -> WebP done; 4 workers created, max 4 active, all stopped after the run; row download `.webp`; ZIP `optimized-images.zip` 42 KB valid PK; JPEG run `.jpg`; PNG run `.png`; compare dialog opens/closes; AVIF run -> clear unsupported message on all 4 rows, no file saved; Cancel during 4 big 3200x2400 images -> "Canceled. 1 of 4 converted, 3 skipped", workers terminated, 0 active; unsupported `.txt` and corrupt `.png` give readable messages; transparent PNG -> JPEG ok; light/dark toggle; no overflow at 320/768/1280 px; no console/page errors; `file://` offline copy converts 2 images with workers and 0 errors.
- Worker-disabled fallback (`window.Worker = undefined`): 2 images converted, 0 errors.
- Not run: Firefox/Safari, 300-image stress batch, real 50 MB / 64 MP file, AVIF-success path (no AVIF encoder in this Chromium).

## Residual / owner decision
- **AVIF WASM encoder not added:** no vetted AVIF codec binary exists in the repo (only unrelated Whisper ONNX `.wasm` files exist). Implemented instead: worker pool + browser encoder + explicit limits + clear AVIF fallback message. AVIF output still depends on the browser encoder (as before). If the owner wants AVIF everywhere, a vetted encoder + licence must be approved and added first.
