# qr-code-generator — Step 3 fixes (Claude Sonnet)

- L3-1 Low: `MAX_TEXT_CHARS` now sets the textarea `maxLength` at start-up, so the constant is used. Checked by reading the code; not run. Fixed.
- L3-2 Low: Escape reset kept; it is the template shortcut and the page stores nothing. Accepted.
- S2-1 Low: added `MAX_WIFI_CHARS` (512) and `MAX_SVG_SCALE` (32) in `[SEC:constants]`; `svgFor` clamps with the constant and SSID/password `maxLength` is set from the constant. Markup literals are unchanged and equal to the constants. Checked by reading the code; not run. Fixed.

No shared-file change needed. Build report tag table: anchors match; line numbers after L2573 now shift by 2 (by 3 after the controller wiring).
