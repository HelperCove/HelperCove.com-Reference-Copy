# text-compare — Step 3 fixes (Claude Sonnet, 2026-12-31)

No source edits: no High or Medium confirmed findings. Edited only the ledger and the lead/fixes reports.

Complete [SEC:] read scope (page `src/text-compare.html`, start lines): engine-shared 286, messages 298, tokenizer 316, compute 574, describe 671, redline-text 696, report-html 750, report-build 768, print-data 825, controller 873, render-redline 953, render-side 989, render-changes 1062, render-result 1110, copy 1182, download 1229, print 1252, events 1369, theme 1407, web-only 1443, boot 1456. Each block runs to the next anchor. The build report tag table (lines 10-16) omits these.

- S2-1 (Med): Fixed as to scope. Anchor ranges listed above (builder report left untouched). Sink grep over the whole page for innerHTML, outerHTML, insertAdjacentHTML, document.write, eval, new Function, localStorage, sessionStorage, fetch, XMLHttpRequest, WebSocket, sendBeacon: 0 matches. Report HTML escapes all draft text (read in report-build). Print, events, render blocks, keyboard and labels were not read at this step: UNVERIFIED, left for Step 5 QA.
- L3-1 (Low): Accepted. Same cause as S2-1; builder report not editable at this step.
- L3-2 (Low): Accepted. Redundant guard at line 637, no behaviour effect.
- L3-3 (Low): Accepted. "Report downloaded." at line 1249 is an inline status string outside MSG; not a spec message, no behaviour effect.

## Round 1 (Step 6 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-31)
Changed source blocks: none. src/text-compare.html was not edited.
- S2-1 (Med): Fixed (evidence only). Blocks checked by grep over the page: controller 873, render-redline 953, render-side 989, render-changes 1062, render-result 1110, copy 1182, download 1229, print 1252, events 1369. Every DOM write there uses textContent (lines 897-1224); 0 hits for innerHTML, outerHTML, insertAdjacentHTML, document.write, eval, new Function, window.open, .href=, .src=, srcdoc, inline on*= handlers, javascript:, fetch, XMLHttpRequest, localStorage. The only setAttribute is readonly on the copy textarea (line 1195). Report HTML escapes draft text via escapeHtml (report-build). Runtime behaviour was not re-run here.
