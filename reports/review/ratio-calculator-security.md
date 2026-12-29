# Ratio Calculator — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-27 · Model: Codex · Fixes: none
Static review only; no runtime, network requests, or source edits.
Coverage: 27 anchors scanned; build report hotspot references followed into dependent logic/controller blocks. Complete anchor-range table absent from build report.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Low | [SEC:parse-decimal]+425-435; [SEC:events-form]+1196 | No raw text size cap or input maxlength: normalization, regex and splitting scan arbitrary pasted text on every input event; leading zeros/separators evade significant-digit limits. Local availability risk; BigInt operands remain bounded. | Add a named raw-length limit and MSG error before trim/replace/regex; set matching maxlength on all numeric text fields. | Open |
Reviewed: exact P0 CSP; no network/storage/dynamic code/HTML sinks; textContent rendering; fixed keys prevent user-driven prototype writes; Number()/finite checks before BigInt; exact scales and half-up rounding; fixed download name; plain-text clipboard; labels and tab/Enter/Escape wiring.
Intl.NumberFormat intentionally absent; exact plain decimal strings preserve precision. Keyboard/theme behavior not exercised at runtime.
Verdict: FAIL 1
