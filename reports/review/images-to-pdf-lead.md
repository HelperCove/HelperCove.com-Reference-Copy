# images-to-pdf: Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-26
Scope: src/images-to-pdf.html Zones 1-4 read in full except sample-draw body. Static read only; no browser run.
Blind note: I opened audit/images-to-pdf/AUDIT.md (to learn row/entry numbers) AFTER my own code review; its Entry #2 summarises the Step 2 findings. L3-1 below was found in my own read before that. I did not open images-to-pdf-security.md before writing this file.

## Rubric
- CSP/0-Net: PASS. Exact P0 meta line (L41). No fetch/XHR/storage/innerHTML/outerHTML/document.write/eval/new Function (Grep).
- Notes true: 52 [SEC:] anchors present and unique; every function has JSDoc with EDGE/WHY; MSG object L418; constants L399. Tag table lists the SECURITY/LIMIT lines correctly.
- Design B (static): shell order, `body.tool.hue-pdf`, tokens only, no gradients/shadows/web fonts (canvas sample gradient is drawn art, not UI). Contrast from tokens is above 4.5:1 in both themes. Runtime checks (320/768/1280 scroll, theme button, file:// copy) not run: UNVERIFIED.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:strip-jpeg] L839, [SEC:verify-stripped] L760 | JFIF APP0 with thumb 0x0 is kept whole when len > 16, so extra trailing bytes in APP0 survive "remove metadata"; verifier only needs len >= 16 | Rebuild the 18-byte header for any valid JFIF APP0 (len >= 16); verifier requires len === 16 | Open |
| L3-2 | Low | [SEC:read-error-text] L1130, [SEC:add-files] L1569-1598 | Some user-facing strings are inline, not in MSG; workTooBig error maps to "could not be decoded" | none (wording only) | Open |
| L3-3 | Low | [SEC:embed-choice] L2029 | Build re-reads the file but reuses item.width/height from the add-time read and does not re-run preflight; a file changed on disk between add and build can give wrong dims or a bigger decode | none (own file, own device) | Open |
| L3-4 | Low | Zone 2 L176 | `.ip-thumb-wrap` uses literal #ffffff (not a token); thumbs are flattened on white, so intended | none | Open |
| L3-5 | Low | Zone 2 footer L378-387 | Footer has the 2 closed panels but no ledger link; brief's Design B list names one. Target/wording not given in the brief | none; flag for Step 9 | Open |
| L3-6 | Low | [SEC:strip-jpeg] L865 | SOF/DQT/DHT/DRI segments kept verbatim without exact-length checks; stripper guarantees removal of named metadata markers only | none | Open |

No High findings.

## Merge with security report (read after the above)
S2-1 = L3-1 (same bug, found independently). S2-2, S2-3 (Med) and S2-4 (Low) not in my list; I checked the arithmetic and code and agree. All fixed or accepted in images-to-pdf-fixes.md.
