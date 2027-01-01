# svg-converter — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Read: spec, build report tag table, Zone 3 (3030-3816) and Zone 4 (3819-4530), head/markup grep. 33 `[SEC:]` anchors found; the tag table lists all 33. Not run: browser checks (Design B at 320/768/1280, contrast, file://), which stay UNVERIFIED for Step 5.

Spec match (read against code): defaults, units at 96 dpi, viewBox / 300x150 fallback, round() per mode, 1-8,000 px and 1-4x limits, message texts, output names (-400w / -300h / -1x), ZIP name, sanitize and external-ref lists, JPG always white, MIME check, SEO title and description, 3 FAQs all match. No innerHTML / eval / storage / network found.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:convert] 4287-4316 | The per-file chain has no rejection guard. If one file throws (canvas or Blob error), the chain rejects, `STATE.converting` stays true, Convert and ZIP stay disabled, progress stalls. Spec says failed files do not stop the batch. | Add a `.catch` on each file step that records a RENDER_FAILED error row and continues. | Open |
| L3-2 | Low | [SEC:paste-handler] 4108-4118 | Bad paste shows "Pasted SVG: pasted.svg: no <svg> root element found." (name twice, and the status line says "pasted.svg:"). | Cosmetic; leave. | Open |
| L3-3 | Low | [SEC:events-reset] 4400 | Reset during a running conversion: the running chain later re-adds results and re-enables buttons. | Rare; leave. | Open |
