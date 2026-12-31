# fix-master-2026-12-31: master fix list from three reviews of the live site

Fixes and checks by Claude Opus 5.6, 2026-12-31. **The same model made the fixes and ran the checks. There was no second reviewer.** The earlier independent reviews of each tool (security, lead, QA) cover the build before this one. They do not cover these changes.

## What changed in every tool page (138)

- Audit header: the blank receipt template is replaced with the values from `reports/<slug>.json` (`scripts/fill_receipt_headers.py`).
- Category link goes to the real category page. Footer has Privacy, Contact, Terms, About, Status and Supporters links.
- Header and category links are easier to tap. Decorative arrows removed from summaries. A description was added where one was missing; long titles were shortened.

## Changes to how a tool works

| Tool | Change |
|---|---|
| json-formatter-validator | Output is re-spaced from the original text, so numbers, escapes and repeated keys are kept. Repeated keys are reported |
| csv-to-markdown-table-converter | An unclosed quote gives an error with its line number |
| age, body-fat, compound-interest, investment, ovulation, paint, retirement, square-footage, tip | No error is shown for a field until the visitor uses it |
| paint, square-footage | A field with an error is marked `aria-invalid` |
| 1099-quarterly-tax-calculator | Text only: the worked example now matches the calculator (18.0%, $1,348.87) |
| merge-pdf, pdf-to-excel, pdf-to-word, audio-to-text, solar | Text and links only |

No security policy (CSP) profile and no model changed.

## Checks on this exact build

- Playwright: offline, content, T40 content, T53 Escape and `scripts/verify_fixes.spec.js` (383 tests).
- Script tests: see `fix-master-2026-12-31-gate.txt`.
- `scripts/check_site_quality.py`, `scripts/test_home_search.cjs` (78 phrases).

## Not checked

Firefox, Safari, real phones, screen readers, and Cloudflare's behaviour after publishing.
