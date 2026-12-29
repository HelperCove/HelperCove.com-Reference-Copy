# resize-image - fixes (Step 3 FIXER, Claude Sonnet, 2026-12-25)
- L3-1 (Med): `<body>` is now `<body class="hue-img">`. Checked by reading the CSS (.hue-img defines --hue/--on-hue). Not run in a browser. Fixed.
- L3-2 / S2-1 (Low): added a `sampleBusy` latch in [SEC:sample-image]. It is set after the 2D context is obtained and cleared on both the success and error paths. The error path now also frees the canvas. Checked by reading all paths. Not run. Fixed. The part of S2-1 about reserving the canvas through HCImg.makeCanvas is Accepted: one 6.4 MB canvas at a time is well under the 256 MB budget, and changing HCImg is outside this step.
- L3-3 (Low): Accepted. The opacity applies only to disabled fields, which WCAG exempts from contrast; QA will check the numbers.
