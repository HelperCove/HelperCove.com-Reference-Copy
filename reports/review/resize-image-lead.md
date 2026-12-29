# resize-image - Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-25
Scope: src/resize-image.html (refreshed lines). Static read; no build, no runtime run. Written before the security report was opened.

Checked OK: P0 CSP line exact (L32), no innerHTML/eval/document.write/network/storage; 4 zone markers present; all 27 [SEC:] anchors in the page match the refreshed tag lines (740, 867, 942, 999, 1176, 1244, 1484, 1532); validateFile runs before HCImg.load; crop and export guarded (fitsCanvas, exportSeq token); download name built by downloadName; theme toggle in memory only; web-only hides on file:// and strips hrefs; shell order (skip, header, band, workspace, .keep, prose, footer with ledger link + 2 closed details) correct; tokens only, no gradients in CSS/shadows/web fonts; ids and hooks intact.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | Zone 2 Markup L171 `<body>` | Body has no hue class (`hue-img`). `--hue` / `--on-hue` are never defined, so the category band has no colour, and `.actions .btn-main` (Download) loses its fill. Design B rule: hue class on body. | `<body class="hue-img">` | Open |
| L3-2 | Low | [SEC:sample-image] L999-1064 | Repeated "Try sample image" clicks start overlapping 1600x1000 canvas encodes (6.4 MB each, outside the HCImg ledger). Stale loads are discarded by loadSeq, so there is no wrong output, only wasted memory. | Add a busy latch cleared on every completion path | Open |
| L3-3 | Low | CSS L152 `.field.is-disabled{opacity:.55}` | Dimmed label text may fall under 4.5:1. Applies only to disabled fields (exempt from WCAG contrast). | none | Open (accept) |

Notes true: JSDoc present on the functions read; anchors match code; MSG used for tool text.
Not verified (not run): contrast numbers, 320/768/1280 px overflow, saved-copy behaviour. These stay UNVERIFIED for Step 5 QA.
