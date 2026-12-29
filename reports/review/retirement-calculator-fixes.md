# Fixes — retirement-calculator — Step 3 (Claude Sonnet, 2026-12-26)
No edits to `src/retirement-calculator.html`.
- L3-1 Low: build report tag table has stale line numbers after line 440; builder file not editable. Accepted (use Grep `[SEC:`).
- L3-2 Low: inline error strings in parseMoney/parseRate. Accepted: wording equals the live tool, builder parity run covered it.
- L3-3 Low: blank optional field counts as 0. Accepted: intended live parity.
- S2-1 Low: no raw input length cap. Accepted: inputs are type=number, regexes are linear.
- S2-2 Low: inline tolerance (1e-6), timers, message fragments. Accepted: parity with live tool; no behaviour risk. Shared change: none needed.
