# T41 - Browsers and devices (first pass: tests and report only)

Date: 2026-12-30 (UTC 2026-12-31)
Branch: `fix/T41-browsers-devices`
Target build: `../HelperCove.com-Download-Copy/dist/` (154 HTML pages: 138 tools + 16 site/category pages)
Scope: First pass only — cross-browser Playwright sweep (Chromium, Firefox, WebKit), real-file media and AI-fallback runs, defect log, and real-phone owner checklist. No `src/`, `scripts/`, `manifests/`, `reports/*.json`, or Download Copy files were modified.

## Environment and tool versions

| Component | Version / Path |
|---|---|
| OS | Microsoft Windows 11 Home 10.0.26300 (Build 26300) |
| Node.js | v26.13.1 |
| Playwright (`@playwright/test`) | 1.66.1 |
| Chromium (Playwright) | 161.0.8219.4 (`chromium-1260\chrome-win64\chrome.exe`) |
| Firefox (Playwright) | 162.0.1 (`firefox-1589\firefox\firefox.exe`) |
| WebKit (Playwright) | 27.2 (`webkit-2413\Playwright.exe`, Windows WinCairo build) |
| ffmpeg (fixture generator) | `C:\Users\kinde\scoop\shims\ffmpeg.exe` |

Temporary test scripts and generated media fixtures were placed under `%TEMP%\t41\` (`sweep.cjs`, `real-files.cjs`, `diag-media.cjs`, `verify-details.cjs`, `fixtures/sample.{wav,mp3,mp4,webm,png}`); nothing was added to `scripts/`.

## Results summary

### 1. Full 154-page sweep (`http://127.0.0.1` local server, external requests blocked)

| Engine | Version | Load (no console/page/CSP error) | Layout (320 / 768 / 1440 px, no horizontal scroll) | Keyboard: Tab reaches main controls | Keyboard: Escape keeps focused field value | Real-file runs (8 cases) | Overall status |
|---|---|---|---|---|---|---|---|
| Chromium | 161.0.8219.4 | 154/154* | 154/154 PASS | 153/154 (1 fail: `mind-map-maker`) | 105/109* (3 tool defects + 1 intentional search clear on `index`) | 8/8 PASS | **FAIL** (4 keyboard defects) |
| Firefox | 162.0.1 | 154/154* | 154/154 PASS | 153/154 (1 fail: `mind-map-maker`) | 105/109* (3 tool defects + 1 intentional search clear on `index`) | 6/8 PASS (2 WebP single-file download hangs; JPEG/PNG/ZIP pass) | **FAIL** (4 keyboard defects + Firefox WebP download issue) |
| WebKit (WinCairo) | 27.2 | 154/154* | 154/154 PASS | 139/154 (1 real trap: `mind-map-maker`; 14 link-only site/hub pages skipped by default WebKit Tab) | 105/109* (3 tool defects + 1 intentional search clear on `index`) | 4/8 PASS (image + AI fallback pass; audio/video fail due to missing `AudioContext`/WebCodecs/codecs in Windows WebKit) | **FAIL** (4 keyboard defects + Windows WebKit media limits) |

\*Notes on counts:
- **Load**: Raw sweep reported `153/154` only because the harness attempted to click `#cycle` inside a collapsed `<details class="adv">` on `sleep-calculator`. Direct re-verification (`verify-details.cjs`) confirmed `sleep-calculator` loads with 0 console errors, 0 page errors, 0 layout overflow, Tab PASS, and Escape keeps `#cycle=75` across all three engines. True load pass rate is **154/154** on every engine, with **0 CSP violations**.
- **Escape**: 108 pages had a visible editable text/number/search/textarea field on load, plus `sleep-calculator` after expanding `<details class="adv">` (109 tested; 45 pages have no editable text input on load). `index.html` (`#q`, `type="search"`) clears on Escape by design ("press Escape to show everything"), leaving **3 real tool form-wipe defects** (`graphing-calculator`, `qr-code-generator`, `wallpaper-calculator`).

### 2. Real-file runs (audio, video, image, AI fallback)

Generated fixtures (`%TEMP%\t41\fixtures\`):
- Audio: `sample.wav` (176,478 B, 2 s 440 Hz sine, 44.1 kHz mono), `sample.mp3` (33,061 B)
- Video: `sample.webm` (26,804 B, 2 s 320x240 VP8+Vorbis), `sample.mp4` (30,367 B, 2 s 320x240 H.264+AAC)
- Image: `sample.png` (39,358 B, 640x480 testsrc2)

| Case | Tool & flow | Chromium 161 | Firefox 162 | WebKit 27.2 (Windows) |
|---|---|---|---|---|
| Audio | `audio-converter`: `sample.wav` -> Convert -> Download MP3 | **PASS** (48,901 B, valid MP3, 0 errors) | **PASS** (48,901 B, valid MP3, 0 errors) | **FAIL** (WinCairo lacks `AudioContext`; graceful message shown; minor `#run-btn` UX quirk) |
| Video (WebM -> GIF) | `video-to-gif`: `sample.webm` -> Create GIF -> Download GIF | **PASS** (210,698 B, `GIF89a`, 24 frames, 0 errors) | **PASS** (210,698 B, `GIF89a`, 24 frames, 0 errors) | **FAIL** (WinCairo cannot decode codec; graceful message shown) |
| Video (MP4 -> GIF) | `video-to-gif`: `sample.mp4` -> Create GIF -> Download GIF | **PASS** (212,547 B, `GIF89a`, 24 frames, 0 errors) | **PASS** (224,383 B, `GIF89a`, 24 frames, 0 errors) | **FAIL** (WinCairo cannot decode codec; graceful message shown) |
| Video (Trim/Export) | `trim-video`: `sample.webm` -> Export video -> Download MP4 | **PASS** (76,934 B, `MP4/ISOBMFF`, 0 errors) | **PASS** (27,549 B, `MP4/ISOBMFF`, silent export notice, 0 errors) | **FAIL** (WinCairo lacks WebCodecs; graceful message shown) |
| Image (Convert) | `image-format-converter`: `sample.png` -> Convert -> Download | **PASS** (default WebP: 11,870 B, `RIFF....WEBP`, 0 errors) | **FAIL** on default WebP item Download (hangs/no download event); **PASS** on JPG (24,216 B), PNG (42,065 B), and `#zipBtn` WebP ZIP (11,524 B) | **PASS** (default WebP: 11,870 B, `RIFF....WEBP`, 0 errors) |
| Image (Compress) | `compress-image`: `sample.png` -> auto-compress -> Download | **PASS** (default WebP: 11,870 B, `RIFF....WEBP`, 0 errors) | **FAIL** on default WebP row Download (hangs/no download event); **PASS** on JPEG row (24,216 B) and `#downloadZipBtn` WebP ZIP (11,504 B) | **PASS** (default WebP: 11,870 B, `RIFF....WEBP`, 0 errors) |
| AI fallback (Audio) | `audio-to-text` with model fetches aborted -> click `#model-load-btn` -> follow `#fallback-link` to `audio-to-text-no-ai` + load `sample.wav` | **PASS** (clear fallback msg + `audio-to-text-no-ai` loads `sample.wav`) | **PASS** (clear fallback msg + `audio-to-text-no-ai` loads `sample.wav`) | **PASS** on fallback message & link (no-AI twin cannot play `sample.wav` in WinCairo) |
| AI fallback (Image) | `image-to-text` with model fetches aborted -> click `#model-load-btn` -> follow `#fallback-link` to `image-to-text-no-ai` + load `sample.png` | **PASS** (clear fallback msg + `image-to-text-no-ai` loads `sample.png`) | **PASS** (clear fallback msg + `image-to-text-no-ai` loads `sample.png`) | **PASS** (clear fallback msg + `image-to-text-no-ai` loads `sample.png`) |

Note on AI-fallback console messages: when network fetches were intentionally aborted (`internetdisconnected`), Chromium logged `Failed to load resource: net::ERR_INTERNET_DISCONNECTED` and Firefox logged `Cross-Origin Request Blocked ... (Reason: CORS request did not succeed)` as expected browser network errors; **0 unhandled `pageerror` exceptions** occurred on any engine.

## Defects found

### Defect 1 — Keyboard Tab trap on `#viewport` (WCAG 2.1.2)
- **Page slug**: `mind-map-maker`
- **Browsers**: Chromium 161, Firefox 162, WebKit 27.2 (all 3 engines)
- **Steps**:
  1. Open `dist/mind-map-maker.html`.
  2. Press `Tab` repeatedly from the top of the page.
  3. Focus lands on `<div id="viewport" class="viewport" tabindex="0">` on the 4th Tab press.
  4. Press `Tab` again repeatedly.
- **Expected**: Keyboard focus moves past `#viewport` (or provides a documented escape key / non-Tab shortcut) so keyboard users can reach the 31 visible form controls inside `<main>`.
- **Actual**: Forward `Tab` calls `e.preventDefault(); doAddChild();` whenever `#viewport` is focused, trapping focus on `DIV#viewport` indefinitely so keyboard users cannot Tab forward to the remaining controls.
- **Evidence**:
  - Sweep output (Chromium/Firefox/WebKit): `trapElement: 'DIV#viewport[]@0', mainFormControls: 31, reachedMainForm: false, tabsUsed: 4`.
  - Source: `src/mind-map-maker.html` lines 2445–2450: `const mapFocused = active === $("viewport") || ...; if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); doAddChild(); }`.

### Defect 2 — Escape clears focused input field (`graphing-calculator`)
- **Page slug**: `graphing-calculator`
- **Browsers**: Chromium 161, Firefox 162, WebKit 27.2 (all 3 engines)
- **Steps**:
  1. Open `dist/graphing-calculator.html`.
  2. Click `#calcInput` (`<input type="text" id="calcInput">`) and type `12345`.
  3. Press `Escape`.
- **Expected**: Escape does not wipe a focused form field (T53 L1 rule).
- **Actual**: `#calcInput` value is cleared from `12345` to `""`.
- **Evidence**:
  - Sweep output (all 3 engines): `escapeDetail: { tag: 'input', id: 'calcInput', type: 'text', beforeVal: '12345', afterVal: '', cleared: true }`.
  - Source: `src/graphing-calculator.html` lines 1798–1805 (`calcInput.addEventListener("keydown", ... else if (e.key === "Escape") { calcInput.value = ""; updatePreview(); })`).

### Defect 3 — Escape clears focused textarea (`qr-code-generator`)
- **Page slug**: `qr-code-generator`
- **Browsers**: Chromium 161, Firefox 162, WebKit 27.2 (all 3 engines)
- **Steps**:
  1. Open `dist/qr-code-generator.html`.
  2. Click `#textInput` (`<textarea id="textInput">`) and type `12345`.
  3. Press `Escape`.
- **Expected**: Escape does not wipe a focused textarea or text input (T53 L1 rule).
- **Actual**: `#textInput` value is cleared from `12345` to `""`. (Missed in T53-L1 because `onEscapeKey` had a `tag === "SELECT"` check, which fooled the static scan into thinking it was guarded for all form fields.)
- **Evidence**:
  - Sweep output (all 3 engines): `escapeDetail: { tag: 'textarea', id: 'textInput', type: 'textarea', beforeVal: '12345', afterVal: '', cleared: true }`.
  - Source: `src/qr-code-generator.html` lines 3192–3197 (`if (tag === "SELECT") return; clearCurrent();` — does not guard `INPUT` or `TEXTAREA`).

### Defect 4 — Escape resets focused input field (`wallpaper-calculator`)
- **Page slug**: `wallpaper-calculator`
- **Browsers**: Chromium 161, Firefox 162, WebKit 27.2 (all 3 engines)
- **Steps**:
  1. Open `dist/wallpaper-calculator.html`.
  2. Click `#width` (`<input id="width" type="text">`) and type `12345`.
  3. Press `Escape`.
- **Expected**: Escape does not reset or overwrite a focused input field (T53 L1 rule).
- **Actual**: `#width` value is overwritten from `12345` back to the default `40`. (Missed in T53-L1 because `onKeydown` had a `tagName === "INPUT"` check on the `Enter` branch on the line below, which fooled the static scan.)
- **Evidence**:
  - Sweep output (all 3 engines): `escapeDetail: { tag: 'input', id: 'width', type: 'text', beforeVal: '12345', afterVal: '40', cleared: true }`.
  - Source: `src/wallpaper-calculator.html` lines 797–800 (`if (e.key === "Escape") { resetAll(); return; }`).

### Defect 5 — Firefox single-file WebP blob download fails / hangs (`image-format-converter`, `compress-image`)
- **Page slugs**: `image-format-converter`, `compress-image` (both default output format to `webp`)
- **Browser**: Firefox 162.0.1 (Playwright on Windows); Chromium and WebKit pass.
- **Steps**:
  1. Open `dist/image-format-converter.html` (or `dist/compress-image.html`) in Firefox 162.
  2. Upload `sample.png` via `#fileInput` with the default output format (`WebP`).
  3. Convert (automatic on `compress-image`; click `#convertBtn` on `image-format-converter`).
  4. Click the single-file `Download` link (`<a download="sample-converted.webp" href="blob:...">`) or row `Download` button (`HCImg.saveBlob(blob, name)` where `blob.type === "image/webp"`).
- **Expected**: Browser downloads the `.webp` file immediately, matching JPEG, PNG, and ZIP downloads.
- **Actual**: No `download` event fires in Playwright Firefox (`dls = []`), and clicking the trigger hangs on `waiting for scheduled navigations to finish` (30 s timeout). Switching the format to `jpg`/`jpeg` or `png` downloads immediately, and clicking `Download all as ZIP` (`application/zip`) on the exact same WebP output downloads immediately.
- **Evidence**:
  - `verify-details.cjs`:
    - `image-format-converter fmt=jpg item Download: [{"name":"sample-converted.jpg","bytes":24216,...}]`
    - `image-format-converter fmt=png item Download: [{"name":"sample-converted.png","bytes":42065,...}]`
    - `image-format-converter fmt=webp item Download: []`
    - `image-format-converter #zipBtn (fresh page): [{"name":"helpercove-images-webp-20261230-1838.zip","bytes":11524,"magic":"PK\u0003\u0004"}]`
    - `compress-image fmt=jpeg item Download: [{"name":"sample.jpg","bytes":24216,...}]`
    - `compress-image fmt=webp item Download: []`
    - `compress-image #downloadZipBtn (fresh page): [{"name":"optimized-images.zip","bytes":11504,"magic":"PK\u0003\u0004"}]`
  - Likely cause: Firefox/Windows MIME handling of `blob:` URLs typed `image/webp` vs `application/octet-stream`/`image/jpeg`/`image/png`. Worth verifying in stock desktop Firefox and, if reproduced, considering `application/octet-stream` for forced-download blobs in `HCImg.saveBlob` / item links.

### Minor observations / environment-specific notes (non-blocking)
1. **`audio-converter` minor UX polish when `AudioContext` is absent (WebKit WinCairo)**: When `sample.wav` fails decoding with `"Audio decoding is not supported in this browser. Try a current browser."`, `#run-btn` remains enabled; clicking it replaces that specific browser-support error with `"Choose an audio file to convert."`.
2. **`index` search box Escape**: Pressing `Escape` in `#q` (`<input type="search">`) clears the search query on all 3 engines; this is intentional search-box behavior (`src/index.html` line 165: `"press Escape to show everything"`), not a form-wipe defect.
3. **WebKit default Tab on 14 link-only site/category pages**: On `about`, `contact`, `privacy`, `sponsors`, `terms`, and the 9 `*-tools` category hubs (`mainFormControls: 0`), WebKit's default Tab cycle skips `<a>` links unless Option+Tab / Full Keyboard Access is enabled (standard Safari/WebKit platform behavior). All 139 pages with `<main>` form controls (except `mind-map-maker`) passed WebKit Tab.
4. **Playwright Windows WebKit (WinCairo) media stack**: Playwright's Windows WebKit binary lacks `AudioContext`, WebCodecs, and H.264/VP8/WAV decoders, causing `audio-converter`, `video-to-gif`, `trim-video`, and `audio-to-text-no-ai` playback to fail in this desktop harness (all failed cleanly with plain-language error messages and 0 `pageerror`s). Real iOS/macOS Safari must be verified by hand below.
5. **Firefox `trim-video` silent export**: Firefox 162 exported `sample.webm` -> MP4 cleanly (27.5 KB) and honestly informed the user: `"Audio encoding is not available in this browser, so the export will be silent."`

## Owner real-phone checklist (manual checks)

Automated Playwright engines cannot test real mobile Safari (iOS) or real Chrome/Firefox on Android touchscreens, OS file pickers, hardware decoders, orientation changes, or save-to-Files/Photos dialogs. Please run these checks on **at least one iPhone (Safari)** and **one Android phone (Chrome, plus Firefox if available)**:

### Setup
- Open the live site or a local LAN copy of `dist/` on the phone.
- Keep DevTools/remote inspect handy if possible, or watch for broken layouts, frozen screens, or missing downloads.

### Checklist
- [ ] **Home & narrow-width layout (portrait ~360–390 px & 320 px zoom)**:
  - Open `index.html`, `mortgage-calculator.html`, `pdf-to-word.html`, `budget-planner.html`, `status.html`.
  - Confirm no unwanted horizontal page scrolling (`swipe left/right` does not shift the whole page) and buttons/inputs are easy to tap without zooming.
- [ ] **Rotate (portrait <-> landscape)**:
  - Rotate the phone while on `mortgage-calculator.html`, `compress-image.html`, `audio-cutter.html`, and `trim-video.html`.
  - Confirm layout reflows cleanly, modals/previews stay inside the screen, and entered data / loaded files are not lost on rotation.
- [ ] **Image flow + file picker + download (`compress-image.html`, `image-format-converter.html`)**:
  - Tap **Choose files**, pick a real camera photo (JPEG/HEIC/PNG) from Photos/Gallery.
  - Convert/compress to **WebP** and **JPEG**; tap single-file **Download** and **Download All (.ZIP)** (pay special attention to WebP single-file download on mobile Firefox and iOS Safari).
  - Verify the saved image opens in Photos/Files and is not blank or 0 bytes.
- [ ] **Audio flow (`audio-converter.html`, `audio-cutter.html`)**:
  - Pick a real voice memo / WAV / MP3 / M4A file from Files.
  - Confirm `AudioContext` decodes it on iOS Safari and Android Chrome (unlike Windows WinCairo WebKit), play preview works, convert/trim finishes, and downloaded MP3/WAV plays back cleanly.
- [ ] **Video flow (`video-to-gif.html`, `trim-video.html`, `video-compressor.html`)**:
  - Pick a short 2–5 second phone camera video (`.mp4` / `.mov`).
  - On `video-to-gif.html`: generate a GIF, confirm preview animates, download `.gif`.
  - On `trim-video.html`: confirm WebCodecs works on iOS Safari 16.4+ and Android Chrome (or shows a clear fallback error if unsupported), export a trimmed clip, and verify playback + audio track.
- [ ] **AI tools + offline / airplane-mode fallback (`audio-to-text.html`, `image-to-text.html`)**:
  - First turn on **Airplane Mode** (or block Wi-Fi/cellular) after opening `audio-to-text.html` and `image-to-text.html`.
  - Tap **Download model and enable AI** -> confirm no crash, clear offline/fallback message appears, and the link to the **no-AI version** (`audio-to-text-no-ai.html`, `image-to-text-no-ai.html`) opens and accepts a real audio/image file.
  - Optional online check on Wi-Fi: load `image-to-text.html` model on phone and OCR a photo of printed text to verify mobile RAM/speed stays reasonable.
- [ ] **Saved offline copy (`Download this tool` button)**:
  - Tap **Download this tool** on one P0 tool (e.g., `tip-calculator.html`) and verify the single `.html` file saves cleanly.

## Commands run and output tails

### 1. Environment & browser engine installation / versions
```powershell
node -v; npx playwright --version; Get-Command ffmpeg -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source; (Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, BuildNumber | Format-List | Out-String).Trim(); (Get-ChildItem ../HelperCove.com-Download-Copy/dist/*.html).Count
```
Output:
```text
v26.13.1
Version 1.66.1
C:\Users\kinde\scoop\shims\ffmpeg.exe
Caption     : Microsoft Windows 11 Home
Version     : 10.0.26300
BuildNumber : 26300
154
```

```powershell
npx playwright install chromium firefox webkit
```
Output: exited with code 0 (all 3 engines already present).

```powershell
node -e "const pw = require('@playwright/test'); (async () => { for (const name of ['chromium', 'firefox', 'webkit']) { const b = await pw[name].launch(); console.log(name, b.version(), pw[name].executablePath()); await b.close(); } })().catch(e => { console.error(e); process.exit(1); });"
```
Output:
```text
chromium 161.0.8219.4 C:\Users\kinde\AppData\Local\ms-playwright\chromium-1260\chrome-win64\chrome.exe
firefox 162.0.1 C:\Users\kinde\AppData\Local\ms-playwright\firefox-1589\firefox\firefox.exe
webkit 27.2 C:\Users\kinde\AppData\Local\ms-playwright\webkit-2413\Playwright.exe
```

### 2. Full 154-page sweep across Chromium, Firefox, WebKit
```powershell
node "$env:TEMP\t41\sweep.cjs"
```
Output tail:
```text
Found 154 HTML pages in C:\HelperCoveV2\HelperCove.com-Download-Copy\dist

=== chromium (161.0.8219.4) ===
  [chromium] 154/154 done (30s)
Summary [chromium]: {"version":"161.0.8219.4","elapsedSec":55.9,"totalPages":154,"allPassed":148,"loadPassed":153,"loadFailed":1,"layoutPassed":154,"layoutFailed":0,"tabPassed":153,"tabFailed":1,"escapeTested":108,"escapePassed":104,"escapeFailed":4}

=== firefox (162.0.1) ===
  [firefox] 154/154 done (141s)
Summary [firefox]: {"version":"162.0.1","elapsedSec":142.8,"totalPages":154,"allPassed":148,"loadPassed":153,"loadFailed":1,"layoutPassed":154,"layoutFailed":0,"tabPassed":153,"tabFailed":1,"escapeTested":108,"escapePassed":104,"escapeFailed":4}

=== webkit (27.2) ===
  [webkit] 154/154 done (47s)
Summary [webkit]: {"version":"27.2","elapsedSec":67.3,"totalPages":154,"allPassed":134,"loadPassed":153,"loadFailed":1,"layoutPassed":154,"layoutFailed":0,"tabPassed":139,"tabFailed":15,"escapeTested":108,"escapePassed":104,"escapeFailed":4}

Saved full results to C:\Users\kinde\AppData\Local\Temp\t41\sweep-results.json
```

### 3. Media fixture generation
```powershell
$fdir = Join-Path $env:TEMP 't41\fixtures'
New-Item -ItemType Directory -Force -Path $fdir | Out-Null
ffmpeg -y -f lavfi -i "sine=frequency=440:duration=2" -ar 44100 -ac 1 "$fdir\sample.wav" 2>$null
ffmpeg -y -f lavfi -i "sine=frequency=440:duration=2" -ar 44100 -ac 1 -b:a 128k "$fdir\sample.mp3" 2>$null
ffmpeg -y -f lavfi -i "testsrc=duration=2:size=320x240:rate=15" -f lavfi -i "sine=frequency=440:duration=2" -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest "$fdir\sample.mp4" 2>$null
ffmpeg -y -f lavfi -i "testsrc=duration=2:size=320x240:rate=15" -f lavfi -i "sine=frequency=440:duration=2" -c:v libvpx -c:a libvorbis -shortest "$fdir\sample.webm" 2>$null
ffmpeg -y -f lavfi -i "testsrc2=size=640x480:duration=1" -frames:v 1 "$fdir\sample.png" 2>$null
Get-ChildItem $fdir | Select-Object Name, Length | Format-Table -AutoSize
```
Output:
```text
Name        Length
----        ------
sample.mp3   33061
sample.mp4   30367
sample.png   39358
sample.wav  176478
sample.webm  26804
```

### 4. Real-file media and AI-fallback runs
```powershell
node "$env:TEMP\t41\real-files.cjs"
```
Output tail:
```text
=== Real-file runs: chromium (161.0.8219.4) ===
  [PASS] audio: audio-converter (sample.wav -> default output) (3074ms) ... bytes: 48901, magic: MP3
  [PASS] video: video-to-gif (sample.webm -> GIF) (1096ms) ... bytes: 210698, magic: GIF89a
  [PASS] video: video-to-gif (sample.mp4 -> GIF) (1035ms) ... bytes: 212547, magic: GIF89a
  [PASS] video: trim-video (sample.webm -> export) (918ms) ... bytes: 76934, magic: MP4/ISOBMFF
  [PASS] image: image-format-converter (sample.png -> default WebP) (813ms) ... bytes: 11870 (RIFF....WEBP verified)
  [PASS] image: compress-image (sample.png) (853ms) ... bytes: 11870 (RIFF....WEBP verified)
  [PASS] ai-fallback: audio-to-text (model blocked -> no-AI fallback) (1146ms)
  [PASS] ai-fallback: image-to-text (model blocked -> no-AI fallback) (1072ms)

=== Real-file runs: firefox (162.0.1) ===
  [PASS] audio: audio-converter (sample.wav -> default output) (1883ms) ... bytes: 48901, magic: MP3
  [PASS] video: video-to-gif (sample.webm -> GIF) (2328ms) ... bytes: 210698, magic: GIF89a
  [PASS] video: video-to-gif (sample.mp4 -> GIF) (1540ms) ... bytes: 224383, magic: GIF89a
  [PASS] video: trim-video (sample.webm -> export) (1260ms) ... bytes: 27549, magic: MP4/ISOBMFF (silent audio notice)
  [FAIL] image: image-format-converter (sample.png) (15731ms) TimeoutError waiting for event "download" (WebP)
  [FAIL] image: compress-image (sample.png) (15659ms) TimeoutError waiting for event "download" (WebP)
  [PASS] ai-fallback: audio-to-text (model blocked -> no-AI fallback) (1237ms)
  [PASS] ai-fallback: image-to-text (model blocked -> no-AI fallback) (1191ms)

=== Real-file runs: webkit (27.2) ===
  [FAIL] audio: audio-converter (sample.wav) (816ms) AudioContext unavailable in Windows WebKit
  [FAIL] video: video-to-gif (sample.webm) (30354ms) codec decode unsupported in Windows WebKit
  [FAIL] video: video-to-gif (sample.mp4) (30388ms) codec decode unsupported in Windows WebKit
  [FAIL] video: trim-video (sample.webm) (508ms) WebCodecs unavailable in Windows WebKit
  [PASS] image: image-format-converter (sample.png) (835ms) ... bytes: 11870 (RIFF....WEBP verified)
  [PASS] image: compress-image (sample.png) (919ms) ... bytes: 11870 (RIFF....WEBP verified)
  [PASS] ai-fallback: audio-to-text (model blocked -> no-AI fallback) (1270ms)
  [PASS] ai-fallback: image-to-text (model blocked -> no-AI fallback) (1274ms)
```

### 5. Targeted follow-up verification (Firefox MIME isolation & `sleep-calculator`)
```powershell
node "$env:TEMP\t41\verify-details.cjs"
```
Output:
```text
=== 1. Firefox download MIME isolation ===
  #outFormat options: [ 'png', 'jpg', 'webp', 'bmp', 'ico', 'gif' ] | #formatSelect options: [ 'webp', 'avif', 'jpeg', 'png' ]
  image-format-converter fmt=jpg item Download: [{"name":"sample-converted.jpg","bytes":24216,"head":"ffd8ffe000104a4649460001"}]
  image-format-converter fmt=png item Download: [{"name":"sample-converted.png","bytes":42065,"head":"89504e470d0a1a0a0000000d"}]
  image-format-converter fmt=webp item Download: []
  image-format-converter #zipBtn (fresh page): [{"name":"helpercove-images-webp-20261230-1838.zip","bytes":11524,"magic":"PK\u0003\u0004"}]
  compress-image fmt=jpeg item Download: [{"name":"sample.jpg","bytes":24216,"head":"ffd8ffe000104a4649460001"}]
  compress-image fmt=webp item Download: []
  compress-image #downloadZipBtn (fresh page): [{"name":"optimized-images.zip","bytes":11504,"magic":"PK\u0003\u0004"}]

=== 2. sleep-calculator clean check across all 3 engines ===
  [chromium] sleep-calculator: errs=0, #cycle after Escape=75 (expected 75)
  [firefox] sleep-calculator: errs=0, #cycle after Escape=75 (expected 75)
  [webkit] sleep-calculator: errs=0, #cycle after Escape=75 (expected 75)
```
