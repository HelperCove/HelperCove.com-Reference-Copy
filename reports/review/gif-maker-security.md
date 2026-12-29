# GIF Maker — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-26 | Static review plus focused Node reproduction.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:image-load]+1358,1421-1435 | Images decode at full source resolution and remain retained without byte or source-pixel limits; the output budget at 1814 runs afterward and cannot bound input memory. Large compressed images or batches can exhaust memory. | Add named per-file and aggregate input budgets with MSG errors; bound decode dimensions where supported, validate retained source pixels, and close rejected sources. | Open |
| S2-2 | Med | [SEC:image-load]+1413-1427 | Frame cap is checked before asynchronous decode, allowing overlapping imports to push past 100 frames. Node reproduction: 99 existing frames plus two concurrent single-file imports retains 101. | Serialize imports or reserve slots; recheck the cap after decode and close rejected sources before pushing. | Open |
Checks: CSP literal at line 25 matches the P0 literal recorded by the builder; no network requests made during review.
Static sink search found no network/storage APIs, HTML injection sinks, eval/new Function, or prototype merge sinks.
Reviewed Number/finite handling for loop and delays, 10 ms GIF rounding, fixed UTC download name, bounded hex regex, labels and keyboard event wiring; no Intl.NumberFormat usage.
Scope note: build tag table omits the actual [SEC:] anchors and uses only general tags; anchor search found 27 occurrences / 26 unique names (messages repeats). Lead should repair read scope.
Not run: browser interaction, decoder stress tests, full engine or repository gate.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:image-load]+1426-1449 | Byte and retained-pixel caps pass, but decodeImage executes before source-pixel checks. A stubbed 100M-pixel source reaches decode and is only then rejected/closed. Full-resolution transient allocation remains uncontrolled by pixel limits. | Enforce a named pre-decode dimension/pixel budget or verified bounded decoding, including fallback; retain MSG errors and cleanup. | Open |
| S2-2 | Med | [SEC:image-load]+1441-1453 | 99 existing frames plus two concurrent imports retains 100 and closes the rejected source. | None. | Fixed |
Validation: five focused Node VM checks passed against actual addFiles; decode stubbed. No browser memory stress or full-page audit. Source unchanged.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:image-load]+1418,1467-1476 | GIF gate checks logical-screen dimensions only. A crafted 1x1 screen with a 10000x10000 frame descriptor passes and invokes decoder stub; individual frame allocation is not bounded before decode. | Inspect frame dimensions through bounded GIF container traversal before decoding, or use a verified bounded decoder; reject unsafe structures. | Open |
Validation: 13 parser/controller cases passed for PNG, GIF, WebP VP8/VP8L/VP8X and JPEG (60 KB APP1), including oversized/unknown rejection. Actual functions tested in Node VM; decode stubbed, real browser memory behavior untested.
Scope: S2-1 only; S2-2 unchanged. Step 3 diff is stale for round 2; Step 6 fix note identified the current blocks. No source edits.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-26
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:image-load]+1418-1445,1495-1504 | Traversal covers GIF screen and individual frame dimensions before decode; oversized early/late frames and tested malformed/truncated structures rejected. Full-file retry covers descriptors beyond 1 MB under existing input byte cap. | None for this finding. | Fixed |
Validation: 16 assertions passed against actual parser/controller in Node VM with decoder stub. Normal two-frame GIF with global/local palettes accepted; oversized descriptor, >1 MB late descriptor, missing trailer, truncated palette/extension/descriptor and unknown block rejected before decode.
Limitations: no browser decoder memory test or full-page audit. S2-2 unchanged, previously Fixed. Step 3 diff remains stale for later fixes; latest fix note identified reviewed code. No source changes.
CLEAN
