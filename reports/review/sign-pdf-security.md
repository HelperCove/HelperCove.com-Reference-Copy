# sign-pdf — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-27 · Model: Codex · Static audit only; no browser/runtime or network checks run.
Scope: named engine, input, signature, placement, history, DOM and export blocks in src/sign-pdf.html.
CSP: L25 matches the supplied P2 directive profile, including connect-src 'none', wasm and blob workers/media; canonical template comparison was outside the permitted scope.
Own executable code scan: no HTML/eval, network or persistent-storage sinks; user text uses textContent/value or canvas; profile is memory-only.
Worker uses embedded source via blob (L1025–1038); getDocument receives bytes and isEvalSupported:false (L1661–1665). Vendored APIs include fetch/XHR, constrained by CSP; no dependency provenance/advisory verification performed.
Signature upload checks 8 MB before reading and 24 MP after image load, then scales to 1600 px; image decoding occurs before the pixel check. Draw/type use fixed canvases; export embeds PNG overlays locally.
No user-controlled prototype merge or superlinear regex found in own code; numeric property size is finite/range checked. Existing PDF actions/forms are preserved by export; output is not sanitized.
| ID | Severity | Where ([SEC:name] + line) | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:viewer] src/sign-pdf.html:1839–1850; [SEC:file-load] :1682–1690 | Untrusted PDF dimensions flow into canvas width/height without finite, side or pixel-budget checks; extreme page sizes/aspect ratios can exhaust memory or fail rendering despite the input byte limit. Page count and retained render canvases also lack an aggregate budget. | Validate finite positive page dimensions; cap page count, canvas sides and total pixels; reduce render scale to budget and release offscreen canvases. | Open |
| S2-2 | Med | [SEC:file-load] src/sign-pdf.html:1654–1680; [SEC:export-pdf] :2519–2522 | Concurrent opens have no generation guard: A can set bytes, B replace bytes, then A finish and overwrite pdfDoc/pagesMeta, leaving B bytes with A viewer/placements. Export then applies placements to the wrong document; Remove PDF likewise cannot invalidate pending opens. | Give each open/reset a generation token; keep bytes/doc/metas local and commit them atomically only if current, destroy stale tasks/docs, and export a coherent snapshot. | Open |
Tag-table accuracy: listed anchor offsets are stale (mostly +7); all actual anchor names are represented, but state/sig-pad/place/gestures/item-actions repeat despite the report's uniqueness claim. Used actual source lines above.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
Scope: Step 3 diff, round 1 fixes tail, and fixed constants/file-load/viewer blocks only. No Step 6 repair recorded.
Validation: static review and dimension/budget arithmetic; no browser, network or large memory allocation.
| ID | Severity | Where ([SEC:name] + line) | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:file-load] src/sign-pdf.html:1607–1722 | openGen invalidates resets; stale byte/engine/page completions and errors cannot commit current document state. | None for this overlapping-open finding. | Fixed |
| S2-1 / Q5-1 | Med | [SEC:constants] :570–571; [SEC:file-load] :1695–1702; [SEC:viewer] :1776–1788, :1846–1874 | Dimension and per-canvas pixel guards confirmed, but leaving the viewport does not release canvases; no page-count or aggregate budget. 80 retained 5792-square canvases imply 10,237.8 MiB RGBA (arithmetic only). One issue under two IDs. | Bound total retained backing stores/page resources and canvas sides, or evict offscreen canvases; recheck many-page/extreme-aspect cases. | Reopened |
Receipt-only exception does not apply: the blocker is source resource handling, not RECEIPT-n bookkeeping.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-27
Scope: Q5-1/S2-1 Step 6 repair (fixer labels it round 1); Step 3 diff omits these later changes. Reviewed only affected source blocks.
| ID | Severity | Where ([SEC:name] + line) | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| Q5-1 / S2-1 | Med | [SEC:file-load] src/sign-pdf.html:1696–1697; [SEC:viewer] :1785–1787, :1863–1903 | 1000-page cap and successful offscreen eviction confirmed. near is checked before getPage only: an exit during that await releases the old canvas, then execution allocates anew. A rejected render skips post-await release and catch leaves the offscreen backing store allocated. Both IDs track one issue. | Check near again after getPage and guarantee offscreen release on failure/cancellation as well as success, e.g. finally cleanup. | Reopened |
Validation: isolated Node harness using transcribed queueRender and stubbed APIs; pixel cap and successful offscreen cleanup passed, but rejected offscreen render retained 5792x5792. No browser, actual PDF engine or large allocation used.
Receipt-only validation does not apply. Next: Step 6 cleanup repair, then Step 7 round 3; full browser QA remains pending.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-27
Scope: Q5-1/S2-1 queueRender cleanup repair, labeled round 2 by the fixer; Step 3 diff does not contain the later repair.
| ID | Severity | Where ([SEC:name] + line) | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| Q5-1 / S2-1 | Med | [SEC:viewer] src/sign-pdf.html:1863–1906 | near is rechecked after getPage before allocation; catch releases failed/cancelled render canvases; successful offscreen renders also release. One issue under two IDs, now closed. | None for the rechecked cleanup gap. | Fixed |
Validation: 6/6 isolated Node checks with transcribed inspected logic and stub APIs passed: visible pixel cap, queued-away skip, exit during getPage without allocation, offscreen success/failure/cancellation cleanup. No actual browser/PDF engine or pixel allocation.
S2-2 remains Fixed from prior rechecks; unchanged source was not reread. Full browser QA, gate freshness and receipt synchronization remain outside this scoped result; no receipt-only fix was presented.
CLEAN
