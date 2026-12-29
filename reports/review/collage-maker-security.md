# Collage Maker — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26 · Model: Codex · Scope: static security review; no runtime/network tests.
CSP at src/collage-maker.html:25 matches the supplied P0 profile; no network/storage or prohibited executable/HTML sinks found.
Gap uses Number(), finite checking, clamping and rounding; layout formulas preserve aspect ratios and guard output canvas size. Byte formatting uses 1024 factors; Intl.NumberFormat is not used.
Names/messages use textContent; blob URLs are local and revoked; native controls have labels and keyboard event wiring. No prototype writes or problematic nested regex quantifiers found.
Build-report scope caveat: its tag table omits all 28 [SEC:] anchors; inspected the named zone ranges using source anchor locations. Step 3 should correct the scope documentation through its permitted reporting workflow.

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-decode]+946; [SEC:file-load]+1004–1038 | The 50 MB encoded-byte cap is described as bounding decode memory, but full-resolution decoding and retention occur before any source-pixel or aggregate decoded-memory limit; small compressed large-dimension images can exhaust memory before the output guard. | Add named source-pixel and aggregate decoded-memory budgets, preflight dimensions or use bounded decoding, release rejected sources, and provide a MSG limit message; correct the memory claim. | Open |
| S2-2 | Low | [SEC:name]+553–554; [SEC:export]+1151–1152 | PNG filename derives from the first user filename instead of the step's required fixed download name; sanitization prevents HTML injection but does not satisfy that rule. | Use a named fixed PNG filename constant and align the explanatory text. | Open |

Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scoped static review: Step 3 diff, round 1 fixes, changed constants/messages, file-load checks, layout-key guard and name comment; no runtime tests.
| ID | Severity | Where | Recheck result | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1015,1036-1044; [SEC:constants]+277-278 | Partial mitigation: 100 MP/source and 400 MP retained-pixel limits reject and release sources only after full decoding; initial allocation remains unbounded by these checks. Line 965 still overstates the memory guarantee. | Preflight dimensions or bound decoding before full allocation; budget in-flight plus retained memory and correct the claim. | Open |
| S2-2 | Low | [SEC:name] outputName (unchanged) | Prior acceptance retained for documented sanitized live filename behavior; supplied diff does not change this path. | None; accepted deviation remains documented. | Accepted |
| L3-1 | Low | [SEC:layout]+383 | Own-property check confirmed in source; inherited keys are excluded. | None. | Fixed |
| L3-2 | Low | [SEC:name]+532 | Revised comment matches the sanitizer behavior shown by the diff and prior review. | None. | Fixed |
CLEAN is blocked by S2-1; retained-memory rejection does not verify protection against decode-time exhaustion. Receipt-only validation does not apply.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
Scope: S2-1 only; latest fix note, new peekPixels helper and pre-decode integration. Requested diff remains Step 3-only and does not include this latest helper.
| ID | Severity | Where | Recheck result | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+973-1005,1053-1065 | Header preflight improves coverage but returns zero on unsupported/unparsed headers or read errors; zero is allowed through to full decode. BMP and JPEG dimensions beyond the 256 KiB scan retain the original decode-time allocation risk. Line 965 now acknowledges that limitation. | Reject unknown/unverifiable dimensions before decoding with a named message, or provide bounded decoding; enforce retained plus in-flight memory budgets. | Open |
Verification: executed the actual helper in Node with synthetic headers: PNG 10001x10001 => 100020001 pixels; BMP 20000x20000 => 0; JPEG SOF beyond 256 KiB => 0. Header/helper tests only; no browser decode, network, full gate or receipt validation run.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-26
Scope: S2-1 changed admission gate, corrected note and named-message wiring. Requested Step 3 diff remains stale for these later changes; inspected the named source blocks.
| ID | Severity | Where | Recheck result | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1055-1071; [SEC:messages]+303,1135-1138 | Unknown/unreadable header dimensions and read failures now skip before blob creation/decode. Known dimensions must satisfy source and retained-plus-incoming pixel limits. MSG.sizeUnknown reports rejected files. | Fixed |
Verification: 5/5 focused Node checks executing the actual gate passed: zero dimensions, header-read exception, source overflow, aggregate overflow and allowed source boundary. Header reader/blob creation were stubbed; no browser decoding or full gate run.
Limit: this closes the reported unknown-header bypass; it does not establish a universal memory guarantee for dishonest/malformed headers or browser decoder internals. Unsupported/unverifiable formats are rejected. Other findings were not re-audited; receipt-only validation does not apply.
CLEAN
