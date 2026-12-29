# video-to-gif — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-28 | Method: static source review; no browser run or network requests.
37 mapped anchors match source. P2 CSP exact at line 27; no forbidden HTML/eval, network or storage sinks found. Filename/error text uses textContent; previews/downloads use local blob URLs. FPS/width allowlists, 0.1–30 s / 360-frame / 150 MP export checks are present; regex is bounded/simple and dynamic cache keys are numeric (no prototype-pollution path found).
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:file-load]+1346, 1361-1365, 1384-1389 | No file.size cap before assigning the video blob; metadata only rejects zero dimensions. Export scaling does not limit source decoder resources, so oversized local videos can exhaust resources before export limits apply. | Reject files above a named byte cap before createObjectURL; validate finite positive source dimensions and a named source-pixel cap at metadata, clear rejected media, and document the limits. | Open |
| S2-2 | Med | [SEC:gif-write]+1142-1173; [SEC:engine-encode]+1853-1856, 1866-1872 | All indexed frames are retained, then final encoding synchronously accumulates the whole GIF in a JS number array before copying to Uint8Array. The allowed 150 MP job can consume far more memory than indexed pixels; there is no output-byte cap or yield/cancel check during final assembly. | Assemble bounded typed-array chunks with a named output-byte limit and yield/cancel checks between encoded frames; release consumed frame buffers and clean up on limit/cancel. | Open |
Browser decode, preview and download behavior remain unverified for QA.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-28
Targeted static recheck of Step 3 changed security blocks; no source edits, runtime tests or browser run.
| ID | Where | Recheck result | Status |
|---|---|---|---|
| S2-1 | [SEC:file-load]+1383-1395, 1418-1426; [SEC:constants]+310-311 | 2 GB file cap precedes object URL creation; metadata above 33,177,600 source pixels invokes failLoad. Native File size/video dimensions supply numeric inputs. | Fixed |
| S2-2 | [SEC:gif-write]+1149-1203; [SEC:constants]+312 | Header, each frame and trailer are flushed to typed chunks with cumulative 256 MB enforcement before final typed allocation/copy; whole-file number array removed. Synchronous non-cancellable final assembly remains explicitly Accepted under existing frame/pixel/output caps. Maximum-resource performance unmeasured. | Fixed (memory/size); Accepted (yield/cancel limitation) |
No new security finding in the changed blocks. Q5-1 layout remains outside this recheck; no receipt-only fix was present.
CLEAN
