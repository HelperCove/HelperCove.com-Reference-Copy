# energy-converter — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-27)

- Target: `src/energy-converter.html` (Playwright Chromium `file://`); gate log `reports/review/batch-19-gate.txt` (226/226 passed, GATE EXIT 0; `dist/` 31,348 B raw / 9,932 B gzip, sha256 `0d4d2a6000aaa6a6b85cc4455864af95089a6911931d7d00260894715ff6d955`).
- Verified fixes:
  - `S2-1 / L3-1` (Fixed): `1e-999` J->J rejected (placeholder `—`), literal `0` and `-0` remain `0 J`.
  - `S2-2 / L3-2` (Fixed): `1e-307` eV->mJ returns `1.482196938e-323 mJ` (finite, no false underflow).
- Verified accepted findings:
  - `L3-3` (Accepted): `UNIT_MAP` keys come only from page selects/constants; not reachable. Agree.
  - `L3-4` (Accepted): Escape resets from any focus per page template. Agree.
- Big 5 inputs: empty, invalid (`abc`), hex (`0x10`), non-finite (`1e309`) all show placeholder `—`; 121-char input capped at 120; negative `-5 kWh` -> `-18 MJ`. PASS.
- Worked numbers: default `1 kWh` -> `3.6 MJ`; `1 therm` -> `105505585.3 J`; `1 kcal` -> `4184 J`. PASS.
- Network / CSP: exact P0 CSP; 0 external requests, 0 page errors, 0 console errors on `file://`. PASS.
- A11y / Theme / Keyboard: light & dark toggle (`data-theme`), skip link present, Escape resets to `3.6 MJ`, Enter converts (`Done. Converted on your device.`), 0 horizontal overflow at 320/768/1280 px in both themes. PASS.
- Design B "Signs": `body.hue-home`, `[data-web-only]` hidden (`display: none`) on `file://`, footer has 2 closed `<details>`. PASS.
- Rubric (1-7): CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- New findings: none.
- Draft receipt: `reports/energy-converter.json` (final_signoff `PENDING`).

Verdict: CLEAN
