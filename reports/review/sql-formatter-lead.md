# sql-formatter — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Written before opening the security report. Scope: spec, build report, Zone 3 (tokenizer, formatter, linter, diff) read in part, Node run of spec cases 1-12 on the extracted logic.

- Spec cases 1-12 run in Node on the page code: all match exactly (formatting 1-6, 7 error at 1:8, 8 `2 unclosed parentheses.`, 9, 10, 11, 12 diff).
- `[SEC:]` anchors: 46 in the page, 46 in the build report index. Tag table matches. Build report CSP line ref (L32) is stale by the security report note; not a source defect.
- Static scan: no innerHTML/outerHTML/document.write/eval/new Function/storage/fetch. Only two https links (GitHub source and ledger).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:format-clauses] L796 | Clause words inside expression parentheses are treated as clause heads: `select max(a) over (partition by b order by c) m, x from t` breaks the line at ORDER BY, moves `c)` onto a new content line and then treats `x` as an ORDER BY item (same for `extract(year from d)`). | Clause heads only apply at `inlineDepth === 0`; inside parens the words stay inline. | Open |
| L3-2 | Low | [SEC:token-symbols] L592 | Operator runs are one token (spec), so `y>=+3` prints `y >=+ 3`. Spec-conforming; no change. | Accept | Open |

Not reviewed in depth (budget): Zone 4 controller, Design B CSS/markup at 320/768/1280 px, theme and file:// behaviour. The build report claims a headless Chrome pass; Step 4 gate and Step 5 QA own the runtime check.
