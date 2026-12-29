# Step 2 SECURITY / BLIND_AUDIT — Codex

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Low | [SEC:constants]+2556; [SEC:svg-build]+2760; markup L146/L150 | SSID/password maxlength 512 and SVG scale cap 32 are literals outside the named limits block; the required centralized limits are incomplete. | Add named Wi-Fi character and SVG scale limits in constants and wire the controls/clamp to them. | Open |

Checked: all 38 SEC anchors match the tag table; exact P0 CSP literal; no active network/storage APIs, dynamic evaluation, unsafe HTML sinks, or user-controlled object writes found.
User data reaches only QR encoding; SVG contains numeric module paths; downloads use fixed names and short-lived blob URLs. Native controls have labels and keyboard listeners.
No numeric form inputs or unit conversions; pixel dimensions use fixed numeric presets and integer module rounding. No reachable non-finite numeric input found.
Local Node checks passed: UTF-8/surrogates, all four ECC capacity boundaries and overflows, SVG text isolation, Wi-Fi escaping, empty input. Regexes have no nested unbounded repetition.
Browser/network observation was not rerun; static inspection and local engine execution only. Fixes: none.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
- Scope: Step 3 diff and S2-1 fixed security blocks only; source unchanged.
- S2-1: Fixed. [SEC:constants]+2574-2575 names Wi-Fi 512-character and SVG scale 32 limits; [SEC:svg-build]+2762 uses MAX_SVG_SCALE; [SEC:events-wire]+3201-3202 applies MAX_WIFI_CHARS to both inputs.
- Source-extracted startup assignments passed Node assertions (8000/512/512); isolated clamp-expression checks passed normal, boundary, over-cap, zero, negative, Infinity and NaN cases. Initial harness failed on an unstubbed moduleTotal dependency; corrected expression check passed.
- No new findings in changed blocks. Browser/network checks not rerun. Fixes: none.
CLEAN
