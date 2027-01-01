# chart-maker — Step 2 security audit (Antigravity (Gemini) fallback, 2027-01-01)

Checked: P0 CSP (`connect-src 'none'`), network/storage/API sinks, DOM sinks (`innerHTML`/`eval`/`document.write`), SVG escaping + `DOMParser`/`importNode`, CSV formula guard, `parseNumber` finite checks, ReDoS/caps, local `FileReader`, spec adherence.

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| S2-1 | Low | [SEC:render-svg-insert] L1217 | `insertSvg` only checks `doc.documentElement.nodeName === "parsererror"`; in Chromium, XML parse errors (e.g. control chars in user text) return an `<html>` wrapper containing `<parsererror>`, which would be imported into `#chart-host`. | Check `doc.documentElement.nodeName !== "svg" \|\| doc.querySelector("parsererror")` and strip XML-illegal control chars in `esc()`. | Open |

Verdict: FAIL 1

## Step 7 Recheck (Round 1 — Antigravity (Gemini) fallback, 2027-01-01)
- S2-1 (Low, [SEC:escape] L391, [SEC:render-svg-insert] L1217): Verified in `reports/review/chart-maker-diff-step3.md` — `esc()` strips XML-illegal control chars (`U+0000-0008, 000B, 000C, 000E-001F, FFFE, FFFF`) and `insertSvg` rejects non-`svg` roots or any `parsererror` element. Other diff lines (L896-932) only gate gridlines on `cfg.grid` with no new sinks. Status: Fixed.

CLEAN
