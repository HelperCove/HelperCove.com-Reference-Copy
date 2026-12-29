# zip-unzip — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-27 · Model: Codex · Static audit; focused Node reproduction.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | High | [SEC:events-unzip]+3658 | file.arrayBuffer() reads any-size .zip before checking limits; a large stored archive or padded ZIP can exhaust memory before rejection. | Add a named compressed-input byte cap and MSG error; reject file.size before arrayBuffer(). | Open |
| S2-2 | Med | [SEC:create-zip]+3415,3428 | A file named __proto__ invokes the ordinary object's prototype setter; the filename disappears and fflate's for-in flattening processes inherited array keys instead. Node reproduction: ownKeys=[], prototypeIsArray=true, inheritedKeys=[0,1]. | Build the filename dictionary with Object.create(null); verify __proto__, constructor and toString names round-trip. | Open |
| S2-3 | Med | [SEC:parse-zip-fallback]+3289,3295 | unzipSync with a filter returning false populates no output keys (vendor L3043-3059); Object.keys(raw) is always empty, so ZIP64 opens as zero entries and bypasses metadata count/size/encryption validation. | Collect and validate metadata in the filter with an incremental entry cap, or explicitly reject ZIP64 with a named message. | Open |
Checks: all 41 SEC anchors match map; CSP is default-src none / inline script+style / self,data,blob images / no fonts or connections. No executable HTML sinks, eval/new Function, storage or network calls found; unused worker helper is CSP-blocked.
Checks: DOM file text uses textContent; Blob downloads and image previews; path cleaning, finite size formatting, 1024 factors, rounded percent, level allowlist and keyboard/label wiring inspected. No numeric input or Intl.NumberFormat use. No browser smoke run.
Fixes: none.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
| Finding | Current location | Result | Evidence |
| :--- | :--- | :--- | :--- |
| S2-1 | [SEC:events-unzip]+3666; [SEC:constants]+3068 | Fixed | Node: cap+1 rejected with TOO_LARGE_ARCHIVE and zero reads; exact cap reaches arrayBuffer. |
| S2-2 | [SEC:create-zip]+3424 | Fixed | Node: null prototype; __proto__, constructor, toString own keys and bytes preserved at vendor boundary. |
| S2-3 / L3-1 | [SEC:parse-zip-fallback]+3288 | Fixed | Node: metadata sizes retained, filter always false, 20,001 entries rejected with TOO_MANY_ENTRIES. |
Scope: changed security blocks only; extracted current functions with dependency stubs. No browser, real ZIP64/vendor integration or full-suite rerun. Accepted L3-2/L3-3/L3-4 unchanged. Fixes: none.
CLEAN
