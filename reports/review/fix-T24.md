# fix-T24 - Safe page injection

**Problem.** `build_deploy.py` used `html.rfind("</head>")` / `rfind("</body>")` and a regex `PIN_RE` over the whole page, and rewrote links without saying so (H3, M5).
Reproduced on real pages with the old `hosted_page`: `excel-to-pdf`, `pdf-to-excel` and `favicon-generator` each contain the text `</head>` inside a script string. `rfind` picked that one, so the PWA head markup (icons, manifest link, theme colour) was injected inside JS text, not into `<head>`:
`...<title>SheetJS Table Export</title>[PWA_HEAD here]</head><body>...` / `...'</head>\n<' ` (favicon-generator).

**Cause.** Plain text search, no notion of script/comment/style text. `PIN_RE.sub` ran on the whole file, also inside scripts, and printed nothing.

**Change** (`scripts/build_deploy.py`). `scan_tags()` is a checked tokenizer: real tags only, skipping comments, doctype, and the text of script/style/textarea/title; quoted attribute values may hold `>`. `hosted_page()` finds exactly one `<head>`, `</head>`, `</body>` and CSP meta (else `[FAIL] <slug>: expected exactly 1 real </head> end tag ... found N`), collects edits by position and applies them last-to-first. Download-link rewrite runs only inside real `<a>` start tags and is logged: one `[LINK] slug: rewrote N download link(s), e.g. a.html -> /dist/a.html` per page plus a total line. Unused `HEAD_RE` removed.

**Before/after.** `hosted_page` old vs new on all 154 dist pages: 151 byte-identical; 3 differ (the three above) because the old output was wrong and the new one injects at the real `</head>`. 273 link rewrites, same count as before.

**Tests.** `scripts/test_page_injection.py` (9 cases): correct placement, `</head>`/`</body>`/fake link inside script untouched, tags inside comment ignored, links rewritten + logged, index untouched, missing `</head>`/`</body>` fail with a clear message, only-script `</body>` fails, two `</body>` fail, commented-out CSP meta fails. All pass.

**Gate.** All steps exit 0.

**Files.** scripts/build_deploy.py, scripts/test_page_injection.py (new).
