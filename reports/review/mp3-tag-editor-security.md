# MP3 Tag Editor — Step 2 SECURITY / BLIND_AUDIT

Static audit against the build spec; no browser or runtime tests run. Source unchanged.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-id3v2]+639,658-661; [SEC:build-tag]+797 | Unmanaged payloads are de-unsynchronised and their data-length indicators removed, then saved with original flags. A v2.4 PRIV payload with flag 0x01 loses its first four bytes while retaining the indicator flag; APIC with flag 0x02 loses padding while retaining that flag. This breaks the required unchanged payload/flags and can corrupt metadata. | Retain original unmanaged payload bytes separately from decoded views; ensure unsynchronisation handling cannot transform them twice. | Open |
| S2-2 | Med | [SEC:parse-id3v2]+647,683; [SEC:save-build]+831 | Tags exceeding MAX_FRAMES stop at 4096 but return ok; save discards the entire old tag, silently losing all remaining frames. The spec promises preservation of every unmanaged frame. | Detect the cap with remaining frames and reject saving with a named error, or preserve every remaining frame safely. | Open |
| S2-3 | Low | [SEC:controller]+910; build report tag table | Literal anchor scan finds 37 anchors, but the table lists risk notes rather than all anchors/ranges, omitting DOM rendering, events, theme and other blocks. Required scope cannot support a complete sink/keyboard audit. | Supply a complete anchor/range table for the next review; inspect omitted blocks under corrected scope. | Open |

Observed CSP has connect-src 'none'; searched forbidden DOM/code/network/storage sink spellings were absent. Exact profile comparison and unlisted blocks remain UNVERIFIED under the prescribed read scope. Year uses Number() after a four-digit regex, which bounds it to finite values; Track/Disc regexes are bounded. No numeric conversion defect found in reviewed blocks.
Fixes: none.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 (2027-01-01)
- Scope: Step 3 changed parser/build blocks; no source edits. Node stdin harness executed actual parser/build functions with isolated helper stubs; no files created.
- L3-1/S2-1 (Med, Open): per-frame unsync/DLI fixtures preserve payload/flags, but [SEC:parse-id3v2]+639 de-unsynchronises the tag before raw capture at 656; [SEC:build-tag]+799 therefore cannot preserve the original unmanaged wire payload. Valid v2.3 PRIV decoded size 2, wire FF00E1 -> parsed ok, one frame -> saved FFE1, flags [0,0]. Resolve the literal byte-preservation requirement together with unsync-off output, then retest.
- S2-2 (Fixed): [SEC:parse-id3v2]+665; Node: 100 -> ok 100; 4096 -> ok 4096; 4096 + 20 padding bytes -> ok 4096; 4097 -> damaged.
- S2-1 passing subcases: PRIV flag 0x02 / FF000102 and flag 0x01 / 000000090707 round-trip byte-identically with original flags. Exploratory truncated fixture excluded from conclusions.
- S2-3 remains Accepted from Step 3; no changed security block to recheck. No browser or broad suite rerun.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 (2027-01-01)
- Scope: L3-1/S2-1 residual; latest fixes tail contains only Step 6 round 1, no round 2 fix or source change. No unchanged source reread, runtime tests or receipt validation performed.
- L3-1/S2-1 (Med, Open), [SEC:parse-id3v2]+639 / [SEC:build-tag]+799: fixer confirms logical payload preservation after tag-level de-unsync, but original wire bytes change. No owner acceptance or authorized resolution of the literal byte-preservation requirement is recorded. This remains a spec disposition issue; no new logical corruption is asserted.
- S2-2 retains prior Fixed status; no new change to recheck. Fixes: none.
- Next blocker: recorded decision or authorized fix for S2-1, followed by targeted recheck.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 (2027-01-01)
- Scope: L3-1/S2-1 only. Latest fixer notes are round 2: source unchanged, no new tests, spec disposition pending. No round 3 fix or recorded resolution supplied.
- L3-1/S2-1 (Med, Open), [SEC:parse-id3v2]+639 / [SEC:build-tag]+799: logical payload preservation is confirmed by prior evidence; original wire bytes differ after tag-level de-unsync. The literal preservation requirement remains unresolved. No new corruption is asserted.
- No source reread, runtime tests or receipt validation performed; no new fixed security block exists to recheck. S2-2 retains prior Fixed status. Fixes: none.
- Next blocker: resolve S2-1 disposition or supply an authorized fix; another unchanged recheck adds no evidence.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 4 (2027-01-01)
- Scope: residual L3-1/S2-1 disposition only. Verified the new fixes-tail owner decision (2027-01-01, delegated to Buffy) against referenced ledger Fix #13.
- L3-1/S2-1 (Med, Accepted): owner accepts tag-level unsync decoding with unsync-off output. Prior evidence preserves logical payload FF E1; padded wire FF 00 E1 cannot be copied into that output unchanged without altering logical payload. Original per-frame raw-body/flags fixes and frame-cap checks retain their prior verification.
- No source change, unchanged-source reread or runtime tests. No RECEIPT-n-only fix exists, so receipt validation is not applicable. Fixes: none. S2-2 remains Fixed; S2-3 remains Accepted.
- No open findings in this targeted recheck; proceed to Step 8 PR review. This supersedes the earlier unresolved S2-1 disposition without rewriting historical entries.
CLEAN
