# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-27

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Low | [SEC:parse-number]+544–554; [SEC:parse-fields]+620 | Numeric input conversion uses parseInt/parseFloat rather than the required Number(); anchored validation currently prevents partial parses. | Convert validated numeric strings/components with Number() and retain finite/range checks. | Open |
| S2-2 | Low | [SEC:parse-fields]+617,641; [SEC:fields]+1027 | Quantity text limit 20 and waste ceiling 100 are literal limits rather than named constants. | Name these limits in [SEC:constants] and reuse them in parsing and field definitions. | Open |
| S2-3 | Low | [SEC:constants]+323 through [SEC:web-only]+1980; build report Tag table | The build tag table lists no [SEC:] anchors, although the page has 34; it cannot define complete block read scope. | Publish a complete anchor/range map in the next authorized review output; leave the builder report unchanged. | Open |

Static checks: CSP matches P0 template exactly; no active network/storage, HTML injection, eval/new Function, or prototype-pollution path found in scoped reads/searches. DOM text uses textContent/value; clipboard is plain text; download filename is fixed.
Numeric checks: bounded parsing, finite/range checks, inches × inches × feet / 12, waste factor, reference-only measured thickness, and locale display rounding inspected; isolated Node parser/formula assertions passed.
Accessibility: labels/aria targets and native button event wiring inspected statically. Browser keyboard, clipboard, theme and zero-request behavior not run.
Scope limitation: incomplete tag map; read named blocks and targeted anchor/sink searches, not the whole page. No source fixes.
Verdict: FAIL 3
