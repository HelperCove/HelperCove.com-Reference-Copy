# Security & Zero-Network Proof Guide

## Hard Content Security Policy (CSP)
Every HelperCove v2 single-file HTML tool contains this `<meta>` tag in `<head>`:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';">
```

- `default-src 'none'`: Blocks all external origins by default.
- `connect-src 'none'`: Physically prevents `fetch()`, `XMLHttpRequest`, `WebSocket`, and `sendBeacon` from phoning home.
- `font-src 'none'`: Guarantees zero external font tracking (uses OS system fonts).
- `img-src 'self' data: blob:`: Allows local previews/canvas exports without external image loads.

## 5-Second User Verification
1. Open any HelperCove tool (live or downloaded `.html` file).
2. Press **F12** (or right-click → Inspect) and switch to the **Network** tab.
3. Use the tool completely.
4. Confirm **0 requests** are sent. Alternatively, turn off Wi-Fi / unplug Ethernet and confirm it works identically.
