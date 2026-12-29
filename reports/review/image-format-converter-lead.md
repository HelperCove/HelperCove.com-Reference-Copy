# image-format-converter - Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-26
Read: build report, page (all zones), shared image-io.js load/runQueue. Security report not opened before this was written. Note: ledger Entry #2 (one-line summary of S2 findings) sits in the ledger the brief tells me to edit, so I saw its headline before auditing; findings below are from my own reading of the code.
Rubric: CSP/0-Net PASS (P0 line exact, 0 network/storage/innerHTML/eval). 52 [SEC:] anchors match build tag table. JSDoc present on functions.

ID | Sev | [SEC:name]+line | problem | fix | Status
L3-1 | High | [SEC:item-row] 1293, [SEC:add-files] 1237 | Every added file gets a blob URL and the row `<img>` loads it raw, including rows that already failed type checks and files that were never sniffed. The browser decodes arbitrary bytes (any size, any pixel count) for the thumbnail before the HCImg signature/header/memory-pool checks run. | No URL for rows that fail pre-checks; thumbnail only after a bounded header read (sniff + probeDimensions, 16.7 MP cap) sets `thumbOk`. | Open
L3-2 | Med | [SEC:parse-number] 518 | `^[+-]?(\d+\.?\d*|\.\d+)$` backtracks quadratically on a long digit string ending in junk; Max width/height boxes have no maxlength. | Reject text over 32 chars before the regex. | Open
L3-3 | Med | [SEC:convert-all] 1586 | `HCImg.runQueue` is called without `isCancelled`, so Cancel only stops GIF encoding; every remaining file is still decoded and converted, then marked canceled. | Pass `isCancelled` (state.cancelled or stale token). | Open
L3-4 | Low | [SEC:normalize-format] 611, [SEC:mime-for-format] 548 | `FORMATS["constructor"]` is truthy, so odd keys pass as formats. | hasOwnProperty check. | Open
L3-5 | Low | [SEC:encode-gif] 940, 980 | LZW bytes and output use boxed JS arrays; heap is several times the `estimateScratchBytes` figure at the 16.7 MP cap. | Not trivial (encoder rewrite); accept, follow up. | Open
L3-6 | Med | footer 363-372 | Design B footer has 2 closed panels but no ledger link. | Add ledger link in footer (data-web-only, hidden in saved copy). | Open
L3-7 | Low | guide prose 323 | Says JPG and BMP flatten transparency; GIF is flattened too. | Add GIF to the sentence. | Open
L3-8 | Low | Zone 1 receipt 20-23 | `<model>` placeholders in the receipt. | Stamped at Step 9; accept. | Open
L3-9 | Low | #template 281 | No maxlength; length bounded later by sanitizeFileName (140). | Accept. | Open
Design B: shell order, hue-img on body, tokens only, no gradients/shadows/web fonts; contrast looks fine both themes by token values (not measured); 320 px rules present; saved-copy hides [data-web-only]. Not run in a browser here (UNVERIFIED).
