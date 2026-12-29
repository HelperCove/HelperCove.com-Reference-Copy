# Build report — about (batch-22, site page)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE)  2026-12-27
Page: `src/about.html` (site page, P0 CSP, design B "Signs"; shell from `src/template-site.html`)

## Size and shape
- Source size: 12,634 B raw / 4,738 B gzip (dist size and SHA-256 are set by the router gate).
- Lines: 183. Zones: Zone 1 header (L1-19), Zone 2 CSS (L28-71) + markup (L75-134), Zone 4 theme button (L137-162); no Zone 3 (no tool logic).
- Functions: 2 named helpers in the one theme IIFE (`isDark`, `paint`) + 1 listener; 1 `[SEC:]` anchor (`[SEC:theme]` L138).
- CSS: template-site tokens only; no purple, gradients, shadows, tints or web fonts.

## Tag table
| Line(s) | Tag | Why |
|---|---|---|
| L7 | [DECISION] | Header licence line = GNU AGPL-3.0 (owner pick). |
| L82 | [SEC:heading] | One H1 in the band; h2 sections below. |
| L112-113 | [SEC:funding-links] | Three funding links, https + rel="noopener noreferrer", plain anchors only. |
| L115 | [SEC:licence] | Licence line from the owner pick. |
| L118 | [SEC:contact] | mailto hello@helpercove.com with rel="noopener noreferrer"; no Gmail address. |
| L122-133 | [SEC:footer] | Site-links list + two closed `<details>`; footer is outside `<main>`. |
| L138-161 | [SEC:theme] | Theme button only; memory only, no storage; textContent only. |

## Content checklist (must-say lines) — all present
- Who runs it: David Roberts, Washington state, sole proprietor; customer service background, not licensed in finance, tax, insurance, engineering or law; practical helpers / educational estimates, not professional advice; no licensed professional has reviewed them.
- Mission: local, private, free; no ads, no accounts, no trackers; no uploads (files and inputs stay on the device).
- How tools are checked: built by the maintainer, reviewed by other models for security, content and accessibility; audit ledger and SHA-256 stamp per tool. `/verify/` is NOT linked (page does not exist yet).
- AI honesty: local models only; every AI tool has a no-AI twin; each AI page shows model name, size and licence.
- Funding: Ko-fi, GitHub Sponsors (org link), Open Collective; donations only; no paid sponsors or affiliate links.
- Contact: hello@helpercove.com only.
- Licence line: "GNU AGPL-3.0 for the site code; MIT for the Open Trust Kit. The HelperCove name and logo are not part of the licence."
- "Last updated: 2026-12-27" (prose note + footer note).
- Footer: About (aria-current), Privacy, Contact, Terms, Status + Verify privacy and Support HelperCove closed details.

## Links checked
- `index.html` exists. `about.html` exists. `privacy.html`, `contact.html`, `terms.html`, `status.html` are batch-22 siblings and exist before the router gate (checked names only; created by parallel builders).
- External: `https://ko-fi.com/helpercove`, `https://github.com/sponsors/HelperCove`, `https://github.com/HelperCove`, `https://opencollective.com/helpercove` — all https with `rel="noopener noreferrer"`. `mailto:hello@helpercove.com` has `rel="noopener noreferrer"`.

## Self-check done
- Static: CSP meta string equals `src/template-site.html` (P0 exact, `connect-src 'none'`); 0 bad tokens (`innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `fetch(`, `XMLHttpRequest`, `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`, `<script src`, `http://`); 1 H1; 5 zone markers present; 2 closed `<details>`; no `gmail`; no `/verify/` link.
- Playwright (Chromium, temp copy outside the repo, `file://`): 0 page/console errors, 0 non-file requests, theme button toggles (auto -> dark -> label "Light"), 1 H1; no sideways scroll at 320 / 768 / 1280 px.
- Not run: `scripts/build_and_stamp.py` (router runs the gate).

## [DECISION] / [IMPROVE] notes
- [DECISION] Theme IIFE and footer are copied verbatim from `src/template-site.html` so hosted/deploy transforms (light default, brand icon) match all other pages.
- [IMPROVE] None open. No unapproved facts, rival names, prices or dates added.
