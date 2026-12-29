# thumbnail-maker — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26 · Model: Codex · Review: static source audit
Scope: all 40 SEC anchors matched the build table; targeted input, import, rendering, export and keyboard blocks reviewed.
CSP matches the supplied P0 literal; no active network/storage APIs or forbidden HTML/code sinks found by static scan.
Number inputs use Number()/finite guards; labels, live status, keyboard handlers and fixed export/project names checked. Intl.NumberFormat and clipboard are not used.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:image-load]+2284–2291; [SEC:project-validate]+1393–1396 | Imported raster images are decoded and retained without imageLimitWarning; metadata is untrusted and has no upper bound. A compact project can bypass the 12 MP limit and retain oversized decoded images, exhausting tab memory. | Validate actual raster dimensions against MAX_IMAGE_PIXELS on the import path before caching/rendering; preferably inspect dimensions before full decode, and reject with MSG errors. | Open |
| S2-2 | Med | [SEC:project-validate]+1386–1398 | Arbitrary image keys are assigned into {}; a JSON __proto__ key with a valid raster data URL invokes the inherited setter, replacing this map's prototype and silently dropping that image from Object.keys/serialization. This affects the local map, not Object.prototype globally. | Use a null-prototype dictionary or Map and validate imported keys consistently; preserve safe own-key handling through save/history. | Open |
Validation: static inspection only; no browser/runtime checks, network requests, fixes, or source edits performed.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
| ID | Where | Recheck | Status |
|---|---|---|---|
| L3-2 / S2-1 | [SEC:image-load]+2284–2297 | Actual decoded dimensions checked before caching; Node assertions passed for 12 MP boundary, 16 MP rejection, fallback dimensions and decode failure. | Fixed |
| S2-2 | [SEC:project-validate]+1386–1398 | Null-prototype dictionary; Node assertions passed for own __proto__, enumeration and JSON round trip. | Fixed |
Validation: current functions in an in-memory Node harness; decoder, limit helper and unrelated parser dependencies mocked. No browser/real-image decode or full-page re-audit.
Limit: guard runs after decode; transient decode allocation is not prevented. No source edits. All rechecked security findings closed.
CLEAN
