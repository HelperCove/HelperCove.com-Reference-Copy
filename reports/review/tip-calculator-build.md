# Tip Calculator build (Step 1)
- Raw: 25,617 bytes; gzip: 8,655 bytes; source lines: 353.
- Zones: 1 receipt, 2 CSS/markup, 3 pure logic, 4 controller present; functions: 12; SEC anchors: 14.
- Kept: bill, tax exclusion, tip %, 10/15/18/20 presets, 1–100 people, live results, both rounding modes, overage, reset, copy summary.
- Added: number controls, finite checks, bounded money, Intl USD display, visible manual-copy fallback, Escape reset, v2 theme/shell.
- Dropped: comma-formatted text inputs, ads, tracking, service worker, shared header, legacy SEO/related links.
- [DECISION] Required Signs shell retained: money yellow #ffc21a, white/black surfaces, system type, left alignment, bounded workspace.
- [IMPROVE] Real browser QA still needed; no browser or network claims inferred from static checks.
- Self-check PASS: Node syntax and mocked DOM initialization/render/reset; unique IDs; CSP exact apart from line endings; forbidden API scan.
- Self-check PASS: normal bill, tax, both round modes, cent rounding; empty, negative, huge, malicious and nonfinite bill values; party bounds; zero and max money; stale-output clearing.
- UNVERIFIED: browser clipboard, focus, file:// operation, 320/768/1280 layout, contrast/theme rendering, actual network recording. Chromium launch failed with spawn EPERM.
- Anti-slop verdict: UNVERIFIED. Offline detector unavailable (ENOTCACHED); no network fetch attempted.
- Manual design judgment: template palette/structure retained; no gradients, shadows, fake graphics or decorative badges.
- No storage/network APIs or external resource loads in generated source; links are user-activated navigation.
- [TODO-REVIEW] Step 2 security and subsequent browser QA remain independent review work.

| Tag | Source line | Note |
| --- | ---: | --- |
| [LIMIT] | 184 | Money cap 1e9 USD, percentage 0–100, party 1–100; bounded arithmetic preserves cent precision. |
| [SECURITY] | 201 | Number conversion rejects blank required values and non-finite inputs before computation. |
| [ASSUME] | 223 | USD display with two decimals; no exchange rates or jurisdiction-specific tipping guidance. |
| [SECURITY] | 257 | All generated output uses textContent or a textarea value; input never becomes markup. |
| [DECISION] | 295 | Visible summary is the manual clipboard fallback, including file:// permission failures. |
| [DECISION] | 336 | Fixed same-file download name; no generated code, Blob, storage, or background requests. |
