# html-to-pdf-converter — Step 5 QA (RE_VERIFY, Antigravity (Gemini), 2026-12-30)

- Target: `src/html-to-pdf-converter.html` on `file://` (Playwright Chromium + Node VM); gate log `reports/review/batch-30-gate.txt` (336/336 passed); `scripts/build_and_stamp.py --verify` OK.
- Fixes verified:
  - L3-1 (Fixed): `İ<script>alert(1)</script><p>ok</p>` drops script and keeps `İ` and `ok` without index shift.
  - L3-2 (Accepted): agreed — only reachable past 200 nesting levels and text is kept either way.
  - S2-1 (Fixed): `<script>hidden</scriptx>LEAK</script>` and `<template><div title="</template>">LEAK</div></template><p>ok</p>` do not leak `LEAK`.
  - S2-2 (Fixed): `<constructor>keep</constructor><p>safe</p>` retains both `keep` and `safe`.
  - S2-3 (Fixed): `<svg/><p>safe</p>` retains `safe`.
  - S2-4 (Fixed): `x` + 100,000 CRLF pairs (200,001 code points) rejected before CRLF normalization.
- Spec & Big 5: all 10 spec test cases pass (H1 `/F2`, `<br>`, script/style drop + warnings, bold+italic runs, `<ul>`/`<ol>` bullets/numbers, entities `& < © \251`, `<pre>` `/F3` indentation, image skip, empty -> "Nothing to convert", unclosed `<p>`), A4 MediaBox `595.28 841.89`, default `page.pdf` (`%PDF-1.4`..`%%EOF`), >200 nesting keeps text, 0 network requests, 0 storage, 0 console/page errors.
- Design B & A11y: `tool hue-text`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, skip link, light/dark toggle works, no sideways scroll at 320/768/1280 px, SEO title/description and 3 FAQs match spec.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (47,058 B / 15,304 B gz) · Sync PASS · Redesign PASS.
- Findings: none.
Verdict: CLEAN
