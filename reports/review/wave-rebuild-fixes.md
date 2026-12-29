# Wave rebuild — fixes report (Step 6, FIXER) — 2026-12-29

Owner: main agent (Freebuff Desktop). Scope: the 11 rebuilt pages. Sources of findings:
`reports/review/wave-rebuild-security.md` (W-S*), `reports/review/wave-rebuild-lead.md` (W-L*),
`reports/review/wave-rebuild-qa.md` (W-Q*). One fix round. Built with
`scripts/build_and_stamp.py`, then `--verify` exit 0. Re-test: full 304-test gate and a fresh
independent sign-off (see ledger entries and `reports/<slug>.json`).

## Fixed

| Finding | Severity | Page(s) | Change |
|---|---|---|---|
| W-L1 | Med | audio-to-text, image-to-text | Fun fact now says "Once the model is loaded in this tab, you can turn off your Wi-Fi—the tool keeps working right on your device." It matches the page text (model held in the tab only). |
| W-S1 | Low | audio-to-text, merge-pdf, split-pdf | Download-name builders (`transcriptFileName`, `pdfBaseName`) now strip bidi controls, zero-width marks, U+061C and BOM, like `compress-pdf` does. |
| W-S2 / W-L2 | Low | movie-maker | Added `/* ===== ZONE 2 END ===== */` after the CSS block in `<style>`. |
| W-L3 | Low | audio-to-text, audio-to-text-no-ai | The second `[SEC:theme]` anchor (init block) is renamed `[SEC:theme-init]`; anchors are unique again. |
| W-L5 | Low | compress-image | Added the boundary tip line used by the other rebuilt pages: "Tip: For very large files, a desktop browser with more memory handles them best." |
| W-L6 | Low | movie-maker, audio-to-text, audio-to-text-no-ai, image-to-text, image-to-text-no-ai | Added an "Updated figures" line to each build report. |
| W-L7 | Low | audio-to-text | Speed sentence no longer fixes a 0.4x ratio: "faster than real time for clear speech (for example, about 3 to 4 seconds for 5 seconds of speech). Exact speed depends on your device." |
| W-L8 | Low | movie-maker, pdf-editor | Added plain-word glosses for WebCodecs, demuxing/muxing (now unpacking/packing), pdf.js and WASM in visible copy. |
| W-Q1 | Low | audio-to-text-no-ai, image-to-text-no-ai | The file input value is cleared after a pick, so picking the same rejected file again shows the message again. |

## Accepted (with reason)

| Finding | Severity | Page(s) | Reason |
|---|---|---|---|
| W-S1 (part) | Low | image-to-text, image-to-text-no-ai | The finding also names the shared helper `src/_shared/image-io.js` `sanitizePart`. That file is used by 7 pages, 4 of them outside this wave. Editing it would change their built files without a review, so it is left for a follow-up change. The final saved name still strips path marks and control characters, and the browser does not run anything from the name. |
| W-S3 | Low | audio-to-text, image-to-text | The model fetch uses the build-injected registry base only. The CSP `connect-src` pins the two allowed hosts, and no user data enters the URL. No change needed. |
| W-L4 | Low | audio-to-text, audio-to-text-no-ai, image-to-text, image-to-text-no-ai, movie-maker, split-pdf | These pages use the `template-master.html` Zone 1 header convention (banner + `ZONE 1:` line, no START/END wrapper comments). All 4 zones and all `[SEC:]` anchors are present, and the build verify passes. Adding wrapper comments is cosmetic and shifts every line number for no gain. |
| W-L7 (registry note) | Low | audio-to-text | The `speed_note` in `manifests/models.json` is registry metadata, not page copy. Changing it would change the build input of both P1 pages. The measured figure is on record in the build report. |

## Not changed

Build report line numbers for tag tables refer to the build time; later edits shift lines. The
"Updated figures" lines record the final sizes. All other trust copy from the prior commit is kept.
