# Lead review — url-encoder-decoder (batch-10 Step 3 REVIEWER / BLIND_AUDIT), Claude Sonnet, 2026-12-26

Read: script Zones 3 and 4 (lines 236-788) against the build report tag table. Markup/CSS and contrast were not read or measured here (no browser run).

- Tag table: 21 `[SEC:]` anchors in the page (Grep) match the 21 the report names; tag lines are correct within a line or two. No table error.
- Engine: encodeURIComponent/encodeURI/decodeURI(Component) only; Form mode replaces `+` before decoding; try/catch returns `{ok:false}`; no eval, new Function, innerHTML, storage or network text found in the script. Limits and messages are named constants (`MAX_INPUT_CHARS`, `MAX_DOWNLOAD_CHARS`, `COPY_STATUS_MS`, `DOWNLOAD_FILE_NAME`, `MSG`).
- JSDoc present on every function read; anchors sit above the blocks they name.
- Wiring: all radios, buttons and the input are wired once in `init()`; Copy/Swap/Download disabled on empty or error; Escape skipped during IME composition.

Findings (ID | Sev | anchor+line | problem | fix | status)
- L3-1 | Low | [SEC:download] 613 | `URL.revokeObjectURL(url)` runs synchronously after `link.click()`; some browsers can cancel the save if the URL is revoked before the download starts. | Defer revoke with `setTimeout(..., 0)` or leave as is. | Open
- L3-2 | Low | [SEC:events-keyboard] 675 | Escape clears the input from anywhere on the page, including while the user is in the output or a `<details>` summary; a stray Escape loses typed text. | Documented and kept for live/template parity; no change. | Open
- L3-3 | Low | [SEC:copy] 543 | `fallbackCopy` appends a temporary textarea and focuses it, which moves focus away from the Copy button after the fallback path. | Restore focus to the previously active element. Cosmetic. | Open

No High or Medium findings. Not verified: contrast ratios, 320/768/1280 px scroll, file:// behavior (brief says the builder measured scroll; contrast was not run).
