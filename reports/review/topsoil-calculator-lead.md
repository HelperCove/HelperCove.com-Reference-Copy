# topsoil-calculator — Step 3 lead review (batch-28, BLIND_AUDIT)

Read: spec, build report, page lines 238-535 (prose, MSG, constants, parse, compute, format, summary). Grep of `[SEC:`: 18 anchors, all match the build report count (the tag table lists risk tags only, not anchors; not an error).

Checked against the spec: inputs and defaults, limits (13 named constants), MSG texts, formulas (rect, circle with Math.PI, imperial and metric paths), constants (FT3_PER_M3, M3_PER_FT3, CU_YD_PER_M3), bag ceil with 1e-9 on the unrounded volume, half-up 2 dp (litres 1 dp), FAQs 1-3, prose and 10% settle note. Worked cases 1-10 follow from the code by hand (e.g. case 9: 28.274 m² x 0.1 = 2.827 m³, x 35.3147 = 99.85 ft³, x 1.30795 = 3.70 cu yd). CSP is the P0 line; no innerHTML, eval, new Function, fetch or storage hits.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | head, line 26 | `<title>` is `Topsoil Calculator - HelperCove (Private, Offline)`, not the spec SEO title `Topsoil Calculator — Cubic Yards, Feet & Bags` (same as S2-1; I first rated it Low, the spec is the source of truth). | Set the title to the spec text. | Fixed |
| L3-2 | Low | tag table | Build report table lists no `[SEC:` anchors; the 18 anchors are present and unique in the page. | None. | Accepted |

No High or Medium findings. No page edit needed.
Not verified in this step: Design B contrast at 320/768/1280 px and the saved file:// copy (no browser run; the build report says its Playwright run passed).
