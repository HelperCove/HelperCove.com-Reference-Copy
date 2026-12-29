# Lead review: image-to-text-no-ai (Step 3, REVIEWER / BLIND_AUDIT) - Claude Sonnet, 2026-12-25
Static read of src/image-to-text-no-ai.html (all zones). Security report not opened before this file was written. No runtime, build or network run.

Rubric 1-7 (static):
- CSP: meta equals P0 exactly; no fetch/XHR/storage/CDN; `connect-src 'none'`. Runtime zero-net UNVERIFIED (not run).
- Zones: 4 present; one MSG object; named constants; JSDoc on every function (handler comments present). `[SEC:]` anchors by Grep: clamp, zoom-label, word-count, download-name, view-transform, pixel-filters, crop-rect, status-message, controller, theme, web-only (11). Build tag lines 358/486/611/765 hold [SECURITY] text but only 358 carries an anchor; the others sit in JSDoc of setStatus, loadImageFile, copyText.
- Output: textContent only; no innerHTML/outerHTML/document.write/eval/new Function. File name and messages shown via textContent.
- Limits: 50 MB / 64 MP passed to HCImg.load; stale loads dropped by `loadSeq` (handle closed). Helper behavior UNVERIFIED (outside read scope).
- Design B (static): shell order skip, head, band, workspace, .keep, prose, footer with ledger link + 2 closed details. Hue class on body, tokens only in CSS; no gradients, shadows, web fonts. Light/dark tokens present. 320/768/1280 no-scroll, contrast numbers and file:// saved copy UNVERIFIED (not run); `[SEC:web-only]` logic reads right.

Findings (ID | sev | anchor+line | problem | fix | status)
- L3-1 | Low | [SEC:controller] L799, L810, L835 | Handler notes untrue: chooseBtn note says it shows MSG.NO_FILE if the picker is blocked (no such code); dropzone note says "keydown and click" (only keydown exists); paste note says non-image paste shows MSG.NOT_IMAGE (non-image paste is ignored). | Correct the three comments; no behavior change. | Open
- L3-2 | Low | [SEC:controller] L577-582 | Crop overlay colors are fixed literals on the canvas (rgba(8,15,30,.55) and #38bdf8), not theme tokens. | Accept: canvas drawing, not CSS; cyan outline on dim overlay stays visible in both themes. | Open
- L3-3 | Low | page header L16-20 | Zone 1 receipt Lead/Security/QA rows still placeholders. | Accept: stamped by later steps and the build script, not edited here. | Open

No High or Medium findings. Hue (body `hue-pdf`, band link "PDF and documents") is consistent with itself; category choice not checked against the manifest (other files not in scope).
