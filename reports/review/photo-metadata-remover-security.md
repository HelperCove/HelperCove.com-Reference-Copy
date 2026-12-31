# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-31

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:jpeg-parse]+918; [SEC:jpeg-strip]+1023 | After first SOS, marker scan skips APPn/COM and stripper copies them unchanged through EOI; verification ignores surviving metadata. Synthetic COM probe returns ok:true, hasMetadata:false with secret retained. | Inspect all inter-scan markers; remove metadata or fail closed on post-SOS metadata before claiming a clean copy; reconcile SOS-byte preservation rule. | Open |
| S2-2 | High | [SEC:webp]+1190-1205,1290 | Chunk-cap exhaustion returns ok:true for a partial walk; no-metadata path copies the entire input. Probe with 4096 JUNK chunks then EXIF returns a verified clean copy containing EXIF. RIFF length is also clamped and chunk bounds use file length rather than RIFF end. | Reject incomplete/capped walks and inconsistent RIFF boundaries; verify every returned byte before copying unchanged. | Open |
| S2-3 | Med | [SEC:png]+1131,1142; [SEC:bytes]+466 | PNG text is fully decoded before capText truncates it; a large tEXt chunk creates an unbounded character-by-character string on the UI thread despite the 200-character display cap. | Bound text decoding before allocation using the named display limit; apply bounded UTF-8 decoding too. | Open |
| S2-4 | Med | [SEC:tiff]+695-707,747; [SEC:gps]+617 | TIFF BYTE values have raw:null, so valid GPSAltitudeRef BYTE 1 becomes 0 and below-sea-level altitude displays positive. Targeted TIFF probe expected 1, got 0. | Preserve numeric raw BYTE values and test altitude refs 0 and 1. | Open |
| S2-5 | Med | [SEC:export-resave]+1813-1817 | A square JPEG with Orientation 5-8 has identical raw and already-oriented decoded dimensions, so the size heuristic applies orientation twice and changes its appearance. | Use a reliable decoder-orientation strategy rather than dimension equality; verify asymmetric content in square orientation fixtures. | Open |

Checks: all 31 anchors match build report; exact stated P0 CSP; no active network/storage APIs or HTML/eval sinks found; dynamic metadata uses textContent; map URL uses parsed numbers and noopener noreferrer; native input labels and event wiring inspected.
Validation: local Node pure-engine probes reproduced S2-1, S2-2 and S2-4; S2-3/S2-5 by code inspection. No browser, full gate, or visual checks run. Source unchanged; temporary test scripts deleted.
Verdict: FAIL 5

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31
- S2-1 Fixed: inter-scan COM/APP removed; malformed scan rejected; ordinary scan bytes preserved (also L3-2 Fixed).
- S2-2 Fixed: capped/truncated RIFF rejected; unexamined trailing bytes discarded; normal strip size and flags correct.
- S2-3 Fixed: instrumented 200 KB tEXt/iTXt probes confirm decoder inputs bounded before allocation and display capped.
- S2-4 Fixed: proper GPS IFD fixtures confirm BYTE refs 0/1 and positive/negative altitude.
- S2-5 / L3-1 Fixed: square orientations 5-8 skip extra transforms under mocked browser-oriented decode; no browser pixel test.
- Validation: 27 targeted checks passed across the completed probes. Initial altitude harness fixture lacked GPS IFD pointer; corrected fixture passed. Temporary scripts deleted. No source edits or full gate/browser rerun.
CLEAN
