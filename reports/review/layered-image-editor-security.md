# Step 2 SECURITY / BLIND_AUDIT — Codex
Static review and bounded Node probes; no browser playtest or network requests.
CSP has the stated P0 directives, including connect-src 'none'; template equality not independently checked.
Own-code scan found no network/storage or forbidden DOM execution calls. Layer names use textContent.
fflate is inline; no recursive user-object merge found; sampled filename regex has no nested repetition.
Scope caveat: build tag table omits SEC anchors; source review is partial.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:project-files]+3528-3537 | Import reads and synchronously expands every ZIP entry without input, expanded-byte, entry-count or JSON budgets; crafted projects can exhaust memory or freeze the tab. Bounded probe: 1,152 bytes expanded to 1,048,576 bytes. | Bound input and entry counts before allocation; enforce cumulative expanded-byte and JSON budgets during extraction; reject unused entries and cancel stale loads early. | Open |
| S2-2 | Med | [SEC:engine-project]+1456-1461; [SEC:project-files]+3477-3484,3537-3548 | Validation accepts enormous/string dimensions and malformed layers; imported PNGs/masks and layer counts lack pixel/memory limits before concurrent decode/canvas allocation. Probes accepted width 1e100 and string width with a null layer. | Require finite positive integer dimensions within document limits; validate bounded layer/text metadata, ids, opacity and blend values; budget decoded layer/mask pixels before canvas allocation and bound decode concurrency. | Open |
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
Fixed-block inspection and bounded Node probes; no browser recheck. Source unchanged.
| ID | Severity | Where | Recheck result / required fix | Status |
| --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Med | [SEC:project-files]+3546-3551 | File cap exists, but filter trusts forged originalSize: stored ZIP probe charged 1 byte, returned 1,048,576 bytes. Entry-count/dedicated JSON caps absent. Bound actual output, reject inconsistent ZIP sizes and cap entries/JSON before parsing. | Open |
| S2-2 | Med | [SEC:project-files]+3554-3563 | Huge dimensions/101 layers reject; string dimensions accepted. Valid first layer begins decoding before later invalid PNG header rejects. Individual-image cap absent; one image can consume the entire 400 MP budget. Strictly validate metadata and all image headers/per-image/total budgets first, then bound decode concurrency. | Open |
| L3-2 | Low | [SEC:project-files]+3561-3562 | Finite numeric opacity clamped; other types default to 1; unknown blend modes default to normal. Confirmed in fixed block and exercised by normal-load harness. | Fixed |
Harness uses real changed loader with stubbed decode/UI; ZIP probe uses inline vendor in a VM. Normal project opened; huge width/101 layers rejected with zero decode calls; late-invalid project made one decode call before rejection. No large allocations or network requests.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-27
Scope: round 2 project loader fixes only; source and receipt unchanged. Step 3 diff remains historical; current fixed block inspected.
| ID | Severity | Where | Recheck result | Status |
| --- | --- | --- | --- | --- |
| S2-1 / L3-1 | Med | [SEC:project-files]+3546-3562 | Forged stored ZIP now rejected before decode using actual inline fflate. Entry-count, per-entry, total-byte, actual output length and JSON-size guards reject in bounded fixtures. | Fixed |
| S2-2 | Med | [SEC:project-files]+3565-3590 | String dimensions, late-invalid PNG and oversized PNG reject with zero decode calls. All image headers/budgets are checked before decoding; valid layers/mask load sequentially with peak concurrency 1. | Fixed |
Validation: 11/11 extracted-loader Node checks passed, including normal-load and sequential multi-layer/mask controls. Decode/UI stubbed; non-ZIP budget fixtures use fake lengths to avoid large allocations. No browser playtest or network requests.
CLEAN
