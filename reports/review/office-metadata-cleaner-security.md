# Step 2 SECURITY / BLIND_AUDIT — Office Metadata Cleaner
Model: Codex | Date: 2027-01-01 | Fixes: none

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:zip-entries]+3294-3300; [SEC:validate]+3352-3356 | Only compressed input is capped; every entry is synchronously inflated without aggregate expanded-byte or entry-count bounds. A 53,478-byte ZIP expanding to 54,525,952 bytes was accepted; larger expansions can exhaust memory or freeze the tab. | Enforce named per-entry, aggregate expansion and entry-count budgets before allocation in the unzip filter; reject safely with a named message. Keep the spec's 50 MB input limit. | Open |
| S2-2 | Med | [SEC:zip-entries]+3290-3302; [SEC:fflate-vendor]+2957-2974 | ZIP encryption flags are not checked. A fixture with bit 0 set in both local and central headers returned ok:true and a cleaned download instead of READ_ERR; the spec explicitly rejects encrypted ZIPs. | Validate local and central ZIP encryption flags before unpacking and reject marked entries with MSG.READ_ERR; do not implement decryption. | Open |
| S2-3 | Med | [SEC:pack-custom]+3212-3216,3232-3236 | Raw attribute regexes miss valid XML entity references and quoted greater-than characters. Type="http://example/custom&#45;properties" and Target="a>b" before a matching Type both leave the relationship unchanged; custom.xml is still deleted, leaving a dangling relationship. Override matching has the same raw-attribute limitations. | Use XML-aware, quote-aware tag/attribute handling with decoded attribute values; remove exactly the required relationships and Override while preserving unrelated XML. | Open |
| S2-4 | Med | [SEC:xml-text]+3102-3106,3124 | Tags are stripped before CDATA is unwrapped. A creator containing <![CDATA[Jane &amp; Doe]]> yields no Author entry, though its value is removed; entity replacement would also alter literal CDATA text. | Parse XML text/CDATA in order, preserve literal CDATA content, and decode entities only in ordinary character data; verify the removed list shows the original value. | Open |

Validation: Node pure-engine self-test 10/10; targeted in-memory fixtures reproduced all four findings. No test files, network requests or source edits.
Scope: all 27 SEC anchors enumerated; tag table omits individual rows for state, dom-helpers, status, busy-ui, events-reset, events-drop, theme and web-only (covered through its Zone 4 range). Static CSP matches the declared P0 policy; textContent rendering, numeric byte checks, extension/package checks, Blob revocation and keyboard wiring inspected. No authored network/storage or executable HTML sinks found. Duplicate names use a null-prototype seen map; no global prototype mutation found. Browser checks not run.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
Scope: Step 3 diff and fixed security blocks only; no source edits. Node fixtures ran from stdin; no test files or network. Built-in self-test: 10/10.

| ID | Severity | Where (current source) | Recheck result and required fix | Status |
| --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:zip-entries]+3374-3382 | Declared over-200-MiB and 5,001-entry fixtures reject with MSG.TOO_EXPANDED, but the budget trusts originalSize for stored entries. A 1,059,256-byte malformed ZIP with 202 distinct central entries sharing one stored payload, each declaring originalSize=0, was accepted by zipEntries and allocated 211,812,352 bytes against the 209,715,200-byte budget. Validate stored compressed/uncompressed size consistency and directory/local-header consistency; account for actual allocation size before copying/inflating. | Open |
| S2-2 | Med | [SEC:zip-entries]+3349-3358,3373 | Normal local-only/central-only flags 1 and 64 reject with MSG.READ_ERR. With flag 1 set in both headers and EOCD total-entry count at offset +10 changed to 0 while the count at +8 remains 3, cleanPackage returns ok:true, changed:true. The preflight and inflater traverse different counts; malformed input fails open. Validate matching directory counts/structure and ensure every entry consumed by the inflater is covered by encryption checks; reject inconsistencies with MSG.READ_ERR. | Open |
| S2-3 | Med | [SEC:pack-custom]+3245-3251,3264-3267,3283-3286 | Fixed examples independently pass: entity-encoded Type with quoted greater-than Target removes only the custom relationship; entity-encoded PartName with quoted greater-than ContentType removes only the custom Override. Unrelated entries preserved. | Fixed |
| S2-4 | Med | [SEC:xml-text]+3116-3120,3131-3142,3153-3159 | Original CDATA and ordinary-entity examples pass. Valid creator <![CDATA[Jane </dc:creator> Doe]]> is truncated to "<![CDATA[Jane" because the outer element regex ends inside CDATA. Ordinary text &#38;lt; returns "<" instead of literal "&lt;" because replacements decode twice. Tokenize element content with CDATA awareness and decode each ordinary entity exactly once. | Open |

Fixes: none. Current statuses: S2-1 Open; S2-2 Open; S2-3 Fixed; S2-4 Open. Receipt-only shortcut does not apply. Next blocker: focused fixes for the three reopened findings, then security re-verification.
FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-01
Scope: diff-r1 and fixed S2-1, S2-2, S2-4 blocks only. Fix notes call the Step 6 section round 1; its ledger Entry #7 identifies the same edits as round 2. No source edits. Tests ran in Node from stdin without files or network; built-in self-test 10/10.

| ID | Severity | Where (current source) | Recheck result and required fix | Status |
| --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:zip-entries]+3350-3386,3401-3406 | The prior 1,059,256-byte ZIP with 202 entries sharing a stored payload now returns MSG.READ_ERR with originalSize=0 and with honest sizes (overlap). A real 210 MiB deflate payload and a 5,001-entry ZIP return MSG.TOO_EXPANDED. Intact ordinary package accepted. Stored size checks, overlap checks and max(size, originalSize) budgeting verified. | Fixed |
| S2-2 | Med | [SEC:zip-entries]+3359-3386,3401; [SEC:fflate-vendor]+2945-2950 | Ordinary local-only and central-only encryption flags 1/64 reject; the prior unequal EOCD-count case rejects. However, the preflight still reads only the ordinary EOCD, while fflate honors a ZIP64 locator/end record. A 458-byte fixture with both ordinary counts, directory size and offset set to zero, plus a ZIP64 directory describing the three actual entries (one flagged encrypted in local and central headers), gives zipIsUnsafe:false and cleanPackage ok:true, changed:true. Ensure preflight and inflater use the same effective directory/counts, including ZIP64; reject inconsistent or unsupported alternate directory records with MSG.READ_ERR before unpacking. | Open |
| S2-4 | Med | [SEC:xml-text]+3116-3120,3153-3166 | Six cases pass both direct extraction and end-to-end removed Author listing: CDATA containing Jane </dc:creator> Doe; a &#38;lt; b; literal CDATA Jane &amp; Doe; ordinary R&amp;D &lt;x&gt;; &amp;amp;; and &#x26;lt;. Self-closing creator returns empty; a quoted greater-than attribute preserves Bob. CDATA-aware closing-tag scan and single-pass entity decoding verified. | Fixed |

Fixes: none. S2-3 remains Fixed from round 1 and was not reread/rechecked. Receipt-only shortcut does not apply. Next blocker: S2-2 alternate ZIP64 directory validation, then security re-verification.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2027-01-01
Scope: S2-2 only, diff-r2 and changed zipIsUnsafe block. No source edits. Node tests ran from stdin without files or network.

| ID | Severity | Where (current source) | Recheck result | Status |
| --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:zip-entries]+3351-3362 | New locator check at line 3360 rejects the exact 458-byte alternate ZIP64 directory fixture with flags 0, 1 and 64: zipIsUnsafe:true, MSG.READ_ERR, no output. Raw fflate reads 3 entries from each fixture, confirming they exercise the alternate-directory path. Ordinary local-only/central-only flags 1/64 and the prior unequal-count case reject; intact ordinary 382-byte package returns ok:true, changed:true. | Fixed |

Built-in self-test: 10/10. S2-1, S2-3 and S2-4 retain previously verified Fixed status and were not rechecked. Fixes: none. No open security findings remain. Receipt-only shortcut does not apply; no receipt/build/browser checks run. The implementation rejects all ZIP64-locator packages; no claim is made that all sub-50-MB Office packages avoid ZIP64. Next: Step 8 PR and Step 9 final sign-off.
CLEAN
