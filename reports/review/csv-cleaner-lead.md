# csv-cleaner — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Scope read: brief, build report, spec, Zone 3 (323-705), Zone 4 state/file-load/compute-ui/queue/export/events (708-884, 993-1062, 1140-1221). Not read: CSS, markup, render-*, theme blocks (no Design B or browser check done this step).
Tag table: every `[SEC:]` anchor in the page (25 unique, plus the comment at 709) is listed and the line numbers match the page. JSDoc present on every function read.

## Findings
| ID | Sev | [SEC:] + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:file-load] 791 | `addFiles` bumps `state.loadToken` on every call. A second drop or pick while the first read is pending makes the first batch's `token !== state.loadToken` test true, so those files are silently never added and no status is shown. The token is meant to change only on Clear and Sample. | Capture `const token = state.loadToken;` (no increment) in `addFiles`. | Fixed |
| L3-2 | Low | spec case 2 vs build `[ASSUME]` | Spec case 2 says rows before 3 / after 2 for `a,b\n\nc,d\n`; cases 4, 8, 10 count data rows only. Page gives 2 / 1. Spec is internally inconsistent; the page follows the majority rule. | none (wording in spec) | Accepted |

## Spec check (read-only)
- Constants, MSG texts, parse rules, header naming, union, trim/blank/dedupe order, key fallback, export BOM + CRLF + quoting, filename, disabled download: match the spec.
- Zone 3 results for spec cases 1, 3-11 checked by reading; the builder's 45/45 Node run is not re-run here.
- No innerHTML, eval or storage seen in the blocks read.
