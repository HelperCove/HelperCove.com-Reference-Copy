# bingo-card-maker — security audit (batch-40, Step 2 SECURITY / BLIND_AUDIT, Antigravity (Gemini) fallback)

- **Page:** `src/bingo-card-maker.html` (P0 CSP exact at L27, `connect-src 'none'`, 0 network/storage/HTML/eval sinks in own code; `pdf-lib` 1.17.1 inlined at L1101).
- **Checked:** CSP P0, network/storage/DOM sinks (`textContent`/DOM nodes only), prototype pollution (`Object.create(null)` maps), regex safety, numeric validation (`Number()`/`Number.isInteger()`/`Number.isFinite()`), `crypto.getRandomValues` rejection sampling, PDF `winAnsiSafe` filtering, JSON import caps (`MAX_JSON_BYTES = 2 MB`), labels/aria, and spec adherence.

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | `[SEC:serialize]` L823-836 | `validCardShape` accepts arbitrary-length strings and non-entry values in imported JSON `cards` (bypassing `LIMITS.ENTRY_LEN` 60 and stalling `fitCellText`/`wrapToWidth` on huge cell strings), and allows `FREE` in non-center cells when `freeCenter` is true. | Pass `v.entries` to `validCardShape` and require each non-center cell to be `<= LIMITS.ENTRY_LEN`, present in `v.entries`, not `FREE_TOKEN`, and unique within the card; otherwise let `importJson` rebuild cards from validated settings. | Open |

Verdict: FAIL 1

## Step 7 Recheck (round 1 — `SECURITY` / `RE_VERIFY`, Antigravity (Gemini) fallback, 2027-01-01)

- **Checked:** `reports/review/bingo-card-maker-diff-step3.md` and `reports/review/bingo-card-maker-fixes.md` for `S2-1` (`[SEC:serialize]`).
- **`S2-1` (Fixed):** `validCardShape(cards, settings, entries)` uses `Object.create(null)` maps (`allowed`, `used`), enforces `typeof cell === "string"`, `cell.length <= LIMITS.ENTRY_LEN` (60), membership in `v.entries`, per-card uniqueness, and `FREE_TOKEN` only at `mid` when `freeCenter` is true; `importJson` passes `v.entries` and rebuilds cards on failure. No new security issues introduced.

CLEAN
