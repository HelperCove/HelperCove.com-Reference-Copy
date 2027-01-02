# SQL Formatter — Step 5 QA (TESTER / RE_VERIFY, 2027-01-02)
Model: Antigravity (Gemini) | Batch: batch-42 | Page: `src/sql-formatter.html`

## Checks Run (39/39 PASS)
- **Spec Test Cases 1–12 (Node):** All 12 pass exactly (formatting cases 1–6, unterminated string at 1:8 with `1 error · 0 warnings · 0 info`, `2 unclosed parentheses.`, DELETE without WHERE + `SELECT *`, PG/T-SQL LIMIT & MySQL ILIKE, typo warnings, LCS diff `a/b/c` vs `a/x/c`).
- **Step 3 Fixes Verified:** L3-1 (`OVER (PARTITION BY ... ORDER BY ...)` and `EXTRACT(year FROM d)` stay inline), S2-1 (60 nested subqueries rejected at >50 limit; 49 formats), S2-2 (`FOR UPDATE` upper/lower), S2-3 (missing-WHERE stops at next top-level verb; `ON DELETE CASCADE` ignored), S2-4 (3000×3000 diff sets `approximate: true`; small diff `false`). L3-2 Accepted reason agreed (operator runs per spec).
- **Big 5 Inputs:** Empty/comment-only → empty output, 0 issues; >200,000 chars → exact spec error; Unicode/emoji/RTL/CJK preserved; `<script>` rendered as text; Clear/Load sample/Reset work.
- **Browser (`file://`, Playwright):** Exact P0 CSP, 0 external requests, 0 console/page errors; SEO title, description, 3 FAQs match spec; Design B shell (hue class, `.keep`, ledger link, 2 closed footer `<details>`, `[data-web-only]` hidden); theme toggle & Tab focus work; 0 sideways scroll at 320/768/1280 px.
- **Size & Sync:** 49,768 B raw / 15,288 B gzip (under budget); `build_and_stamp.py --verify` OK; canonical `sha256_dist` `83df01f4a7d34e8d9f1a355cac3c8af07c11803dedc285d7e3190d2f17989f7b`.

## Rubric (Rows 1–7)
CSP/0-Net: PASS | Security: PASS | Big 5: PASS | A11y/Theme: PASS | Size: PASS | Sync: PASS | Redesign: PASS

## Findings
None (0 open).

Verdict: CLEAN
