# qr-code-generator — Step 3 lead review (BLIND_AUDIT, Claude Sonnet, low)

Read: build report, all 38 `[SEC:]` anchors (Grep matches the tag table list), L2556-3263 (logic + controller). Vendored encoder L258-2553 not read (verbatim, builder note). Markup/CSS not opened; Design B visuals not re-run (no browser in this step).

Checks: no innerHTML/eval/network/storage in the read blocks; textContent only; limits and MSG in one place; payload, byte count, ECC fallback, preset fallback, SVG clamp, cell size all guard NaN via `Number(x) ||`. JSDoc present on every function read; anchors match the code; tag table lines match.

| ID | Sev | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L3-1 | Low | [SEC:constants] L2573 | `MAX_TEXT_CHARS` is defined but never used; textarea has literal `maxlength="8000"` in markup | none; constant documents the markup value | Accepted |
| L3-2 | Low | [SEC:events-wire] L3196 | Escape anywhere (not in a select) clears the active form with no undo; stored data none, but a stray Escape in the textarea loses typed text | none; matches the template Escape reset and brief says keep shortcuts | Accepted |

No High or Medium findings. Not verified here: contrast, 320/768/1280 layout, file:// run (builder reports PASS on file:// and 320 px).
