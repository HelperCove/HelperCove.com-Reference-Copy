# Build report — contact (batch-22, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE)
Date: 2026-12-27
Page: `src/contact.html` (site page, P0, design B "Signs", `body class="site hue-text"`)
Size: 10,836 B raw / 4,121 B gzip, 155 lines

## Shell and zones
- Zone 1: metadata + audit receipt header, `License: GNU AGPL-3.0`, `SHA-256 (dist): PENDING_STAMP`.
- Zone 2: CSS tokens copied from `src/template-site.html` + one `.mail` rule; markup (skip link, header, band with the one H1, content, footer with site-links list + 2 closed `<details>`).
- Zone 3: empty marker block (static page; no tool logic).
- Zone 4: theme button only (memory only, no storage).
- 1 H1, 2 `<details>` (both closed), 3 `[SEC:]` anchors, 2 named functions in 1 theme IIFE.

## Tag table
| Tag / block | Line(s) |
|---|---|
| Zone 1 header | 1-20 |
| Zone 2 CSS start / end | 28 / 72 |
| Zone 2 markup start | 76 |
| Header brand + `#themeBtn` | 79-80 |
| Band: H1 `Contact` + intro | 82-85 |
| `[SEC:email-link]` | 88 |
| Email paragraph (`mailto:hello@helpercove.com`, `rel="noopener noreferrer"`) | 90 |
| Reply wording (approved, verbatim) | 91 |
| What to send (h2 + 4-item list) | 93-99 |
| Please do not send (h2 + paragraph) | 101-102 |
| About / Privacy links + Last updated | 104-105 |
| `[SEC:footer-links]` | 108 |
| Site-links list (About, Privacy, Contact current, Terms, Status) | 110-116 |
| Footer note + Verify privacy + Support HelperCove details | 117-119 |
| Zone 2 markup end | 121 |
| Zone 3 marker (none) | 124-125 |
| `[SEC:theme]` + theme IIFE | 128-151 |

## Content checklist (build prompt)
- Email hello@helpercove.com; run by David Roberts: DONE (L90).
- Approved reply wording, word for word: DONE (L91, exact match checked).
- What to send (wrong result, bug/layout, tool idea, privacy/legal): DONE (L94-97).
- Do not send passwords/payment details/sensitive data; screenshot optional: DONE (L102).
- Last updated 2026-12-27: DONE (L105, L117).
- Footer site-links list + 2 closed `<details>`: DONE (L110-119).
- Contact hello@helpercove.com only, no Gmail address: DONE (only email in file is hello@helpercove.com).
- No rival names or prices; no "0 requests" claim about AI model loads: DONE.
- Links: index.html, about.html, privacy.html, contact.html, terms.html, status.html (all internal per plan; about/privacy/terms/status are built by sibling batch-22 subagents), email `mailto:` with `rel="noopener noreferrer"`, external Ko-fi/GitHub Sponsors/Open Collective links https + `rel="noopener noreferrer"`.

## Self-check (temp checks only; no build script run)
- Static check (Python): CSP meta equals `src/template-site.html`; 1 H1; 2 details closed; zones 1-4 present; no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/`localStorage`/`sessionStorage`/`fetch`/`XMLHttpRequest`/`WebSocket`/external `<script src>`/`<link>`/`<img>`/`@import`/`url()`; no `http://`; all external and mailto links have `rel="noopener noreferrer"`; no rival names.
- Playwright Chromium on `file://.../src/contact.html`: 1 H1, 0 console/page errors, 0 non-file requests, theme button toggles to `dark` and label changes to `Light`, no sideways scroll at 1280 px and 320 px.

## Notes for reviewer
- [DECISION] Band H1 is `Contact`; the intro line is the plan sentence "How to reach HelperCove with a wrong result, a bug, a tool idea or a privacy question."
- [DECISION] Two content links point to `about.html` and `privacy.html` as the plan requires; those files are built in parallel in batch-22.
- [IMPROVE] Could add a short "Response times" anchor later; not needed now.
