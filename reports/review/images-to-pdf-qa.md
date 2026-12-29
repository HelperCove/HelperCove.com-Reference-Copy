# images-to-pdf: Step 5 TESTER / RE_VERIFY, Codex, 2026-12-26
Scope: named reports, source and built page; no source changes or full-suite rerun.
Gate evidence: reports/review/batch-02-gate.txt ends GATE EXIT 0; 49 tests passed (prior run).
Runtime blocker: Playwright Chromium launch returned spawn EPERM; no live request log, keyboard/theme/overflow at 320/768/1280, file:// run, or real 5000x5000 PNG redraw was obtained.
| Rubric row | Result | Evidence |
|---|---|---|
| 1 CSP/0-Net | UNVERIFIED | Exact P0 and no network/storage/string-DOM APIs statically; runtime request log blocked. |
| 2 Security | FAIL | S2-4 remains incomplete (Q5-2); other three fixes pass focused Node VM probes. |
| 3 Big 5 | UNVERIFIED | Browser inputs blocked; helper-only empty/small/oversized/Unicode/hostile probes cannot establish UI results. |
| 4 A11y/Theme | UNVERIFIED | Token contrast checked; keyboard, toggles and viewport behavior could not run. |
| 5 Size | PASS | Built page 121,721 B raw / 33,978 B gzip, below 10 MB / 3 MB. |
| 6 Sync | PASS | Read-only in-memory source/include/minify comparison equals dist; normalized stamp matches manifests/tools.json. |
| 7 Redesign | FAIL | Required footer ledger link absent (Q5-1); remaining runtime Design B checks unverified. |
Reverified: S2-1/L3-1 exact/trailing/thumbnail JFIF cases; S2-2 4,406 canvas-size cases (5000 square -> 4086 square); S2-3 mocked re-reads reject >50 MiB, >100 MP, changed format and invalid header before decode.
Accepted reasons agreed: L3-2 wording-only duplication/friendly error fallback; L3-4 white-backed flattened thumbnails; L3-6 structural segments retained under the explicitly named metadata-marker removal scope, not arbitrary hidden-data erasure.
Input helpers: empty rejected, small synthetic JPEG takes embedding path, oversized rejected, Unicode preserved and hostile names go to textContent by static read; malformed SOF regression fails. These are not browser Big 5 passes.
Design B static: shell order, hue-pdf, Keep/Inspect and two closed footer panels present; checked text-token contrast minima light 6.82:1 / dark 9.18:1; no UI gradients/shadows/web fonts. White thumbnail exception retained.
Anti-slop/Impeccable executables unavailable locally; no detector verdict claimed, installation/network prohibited by task scope.
| ID | Severity | Where | Problem and required correction | Status |
|---|---|---|---|---|
| Q5-1 (= L3-5) | Low | Zone 2 footer L378 | Zero footer links; unspecified wording/target does not waive the explicit ledger-link requirement. Add a link to this page's audit ledger. | Reopened |
| Q5-2 (= S2-4) | Med | [SEC:preflight-image] L588 | FF D8 FF C0 FF FF 08 00 01 00 01 03 returns 1x1 despite declared segment length 65535 exceeding input. Check offset + len <= n before SOF reads/return. Marker-00 and short-SOF portions pass. | Reopened |
| Q5-3 (= L3-3) | Low | [SEC:embed-choice] L2051; [SEC:build-pdf] L2187 | Mocked same-format 1x1 -> 200x100 re-read still embeds 1x1 and plans a 0.75x0.75 pt page; dimensions are not only labels. Reject changed dimensions or refresh dimensions/flags and budgets before use. | Reopened |
Verdict: FAIL 3

## Step 6 TESTER / RE_VERIFY recheck, round 1 (Codex, 2026-12-26)
Scope: only the Step 6 fixed blocks for Q5-1/Q5-2/Q5-3 and the size guard in the same embed block; no source changes, browser run, build/sync check or full-suite rerun. This is QA recheck round 1 of implementation fix round 2.
- Q5-1 / L3-5: Fixed. Local HTML parsing confirms the footer's View Audit Ledger link targets this page's audit ledger, carries noopener/noreferrer, and retains two closed footer panels; no link was fetched.
- Q5-2 / S2-4: Fixed. Six Node VM checks confirm the original 12-byte/65535-length SOF, truncated segment, marker 00 and short SOF reject; a valid 3x2 SOF and a segment ending exactly at the input boundary retain their dimensions.
- S2-3 (same modified embed block): Fixed. A mocked 60 MiB file rejects before arrayBuffer; observed read calls: 0.
- Q5-3 / L3-3: Reopened. Extracted embedForPdf now returns 200x100 from the re-read header, but extracted buildPdf/pagePlan still place that image on a 0.75x0.75 pt Match Image Size page from add-time 1x1 dimensions, instead of 150x75 pt. Probe used a mocked file, UI and PDF writer; no browser decode or real PDF rendering is claimed.
Remaining correction: reject a changed image before consuming old dimensions/flags, or refresh its dimensions/flags and associated layout/reservations consistently before use; changing only the JPEG embed record does not close Q5-3. Source: [SEC:embed-choice] L2053 and [SEC:build-pdf] L2163/L2189.
Historical Big 5, request-log, keyboard/theme/viewport and saved-file checks remain UNVERIFIED; receipt Big 5 and final sign-off remain PENDING. Other rubric rows were not rerun in this narrow recheck.
FAIL 1

## Step 6 TESTER / RE_VERIFY recheck, round 2 (Codex, 2026-12-26)
Scope: only the latest Q5-3 / L3-3 fix in [SEC:embed-choice], its MSG.fileChanged message and the existing layout consumer; QA recheck round 2 against implementation fix round 3. Q5-1/Q5-2 remain closed from round 1 and were not rerun.
- Original 1x1 card -> 200x100 re-read: correctly rejected with MSG.fileChanged before decode/embed; no PDF download.
- Unchanged upright 200x100 control: accepted with 200x100 embedding and 150x75 pt Match Image Size geometry.
- Unchanged EXIF orientation 6 control (header 200x100, card 100x200): actual EXIF parser reports 6 and the guard accepts; mocked redraw yields the expected 100x200 embedding and 75x150 pt geometry. Browser rotation/decoding was not exercised.
- Q5-3 remains Reopened: [SEC:embed-choice] L2046 permits swapped header/card dimensions for every JPEG, including upright EXIF orientation 1. A 200x100 card re-read as upright 100x200 still downloads, embedding 100x200 into the stale 150x75 pt page/placement (refreshed dimensions would require 75x150 pt). Same flags do not close this dimension mismatch.
Required correction: compare card dimensions against the re-read dimensions normalized by the actual EXIF orientation; an upright JPEG must not use the swapped-size exception. Reject any mismatch before embed/decode or consistently refresh dimensions, flags, layout and reservations.
Evidence: four focused Node VM cases using actual extracted embedForPdf/buildPdf/pagePlan and EXIF parser; mocked files/UI/PDF writer/redraw. No source edits, browser run, real PDF rendering, build/sync check or full-suite rerun. Historical runtime checks remain UNVERIFIED; receipt Big 5 and final sign-off remain PENDING.
FAIL 1

## Step 6 TESTER / RE_VERIFY recheck, round 3 (Codex, 2026-12-26)
Scope: only the latest Q5-3 / L3-3 orientation-aware size guard in [SEC:embed-choice] L2045-L2052, its existing error message and the layout consumer needed to verify it; QA recheck round 3 against implementation fix round 4. Q5-1/Q5-2 remain closed from round 1 and were not rerun.
- Q5-3 / L3-3: Fixed. All 19 focused Node VM cases passed using actual extracted embedForPdf/buildPdf/pagePlan and EXIF parser, with mocked files/UI/PDF writer/redraw.
- Eight unchanged-file controls cover EXIF orientations 1-8: header 200x100 keeps a 200x100 card and 150x75 pt page for orientations 1-4; orientations 5-8 match a 100x200 card and 75x150 pt page. The actual EXIF parser returns each fixture's expected orientation; redraw itself is mocked.
- Eight transposed-file regressions cover the same orientations: re-reading header 100x200 against each original card rejects with MSG.fileChanged before decode, embed, page creation or download. This closes the upright transposition bypass from round 2 and checks that turned JPEGs cannot incorrectly use the unturned-size match.
- Three additional regressions reject the original 1x1 -> 200x100 mismatch and two changed upright-flag cases before decode/embed/download.
No source edits, browser run, real image decoding/PDF rendering, build/sync check or full-suite rerun. All QA findings are now closed; this CLEAN verdict applies to the requested fixed-block recheck. Historical browser/runtime checks remain UNVERIFIED, and receipt Big 5 and final sign-off remain PENDING.
CLEAN

## Step 6 TESTER / RE_VERIFY recheck, round 4 (Codex, 2026-12-26)
Scope: QA fixed blocks plus the explicitly supplied router browser supplement. Router evidence is reports/review/batch-02-browser-qa.txt (16 PASS lines for this slug, also present in batch-02-gate.txt), from headless Chromium/Playwright over 127.0.0.1 and a saved file:// copy; it was reviewed here, not generated by a new browser run.
Q5-1/L3-5 remains Fixed: footer ledger href/text/rel and two closed panels verified locally. Q5-2/S2-4 remains Fixed: six JPEG preflight cases pass. Q5-3/L3-3 remains Fixed: nineteen dimension/orientation/flag regressions pass, including rejection of changed dimensions before decode/embed/download. Node probes use actual extracted functions with mocked file/UI/PDF writer/redraw; router output testing is separate evidence.
| Rubric row | Current result | Evidence |
|---|---|---|
| 1 CSP/0-Net | PASS | Exact P0; router outside=0, own-extra=0, localStorage/sessionStorage/cookie writes=0, page/console errors=0 including after run. |
| 2 Security | PASS | Prior Step 7 security round 2 CLEAN retained; Q5 fixed-block regressions reconfirmed; no new finding. |
| 3 Big 5 | PASS | Router: empty.png rejected with named message; wrong.png rejected with actionEnabled=false; valid hostile filename accepted with injectedImg=0/dialogs=0; normal file accepted; build downloads images-to-pdf.pdf, 5147 bytes, 2 pages. |
| 4 A11y/Theme | PASS | Router: first Tab focuses a.skip; light->dark->back; no horizontal overflow at 320/768/1280 in both themes. Prior checked text-token contrast retained. |
| 5 Size | PASS | Current dist 122577 B raw / 34210 B gzip, measured and matching manifest, within budget. |
| 6 Sync | PASS | Read-only in-memory source/include/minify output equals current dist; normalized stamp equals current manifest hash. |
| 7 Redesign | PASS | Prior static shell/hue/token/contrast checks retained, corrected footer reconfirmed; router theme/overflow checks pass and file:// reports pageerrors=0, web-only shown=0/2, HTTP requests=0, light->dark toggle. |
Router evidence closes the previously UNVERIFIED request log, listed Big 5 scenarios, theme/first-Tab/overflow and saved-copy checks. Keyboard evidence is the first-Tab skip-link check; saved-copy evidence covers load, web-only hiding, request count and theme. No additional browser/full-suite or actual EXIF redraw run was performed here.
Current manifests/tools.json sha256_dist for images-to-pdf: 070c7bad156ec1cc83aa669ecdfb0a5268bab8dbcfd60aba4dad7f57cde445f0. Receipt uses this hash, big_5_tests=PASS, fallback_tests=n/a and final_signoff=PENDING (Step 9 owner-run).
CLEAN
