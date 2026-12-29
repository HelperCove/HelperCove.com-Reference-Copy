# zip-unzip — Step 1 build report (batch-16, Freebuff builder)

- **File:** `src/zip-unzip.html` — 4,200 lines, **171,189 B raw / 44,576 B gzip** (budget <= 10 MB / <= 3 MB).
- **Zones:** Zone 1 receipt Y · Zone 2 CSS + markup Y · Zone 3 pure logic Y · Zone 4 DOM controller Y (4 zone markers).
- **Functions:** 106 (13 engine helpers + 93 controller/theme helpers, incl. fflate's internal functions).
- **Anchors:** 41 unique `[SEC:]` anchors (list below).
- **CSP:** P0 exact meta line from `src/template-master.html` (`connect-src 'none'`). No external resources, no storage, no worker/wasm, no `eval`/`new Function`, no `innerHTML`/`outerHTML`/`document.write`.
- **Design B "Signs":** body `tool hue-text`; category band, workspace `.controls`, `.keep` (Download + Inspect Annotated Source, `data-web-only`), prose, footer with ledger link + 2 closed `<details>`; light/dark themes; 320/768/1280 px; contrast 4.5:1 tokens only.
- **Vendored library:** fflate 0.8.4 (MIT), inlined unmodified except the ESM `export` lines (`[SEC:fflate-vendor]` L305). Only `zipSync` and `unzipSync` are exposed. The string `new Worker` appears inside fflate's unused async helpers; the synchronous API never calls them and P0 CSP blocks workers anyway.

## Tag table (line numbers in `src/zip-unzip.html`)

| Line | Tag | Text |
| :-: | :--- | :--- |
| 306 | DECISION | fflate inlined unmodified except ESM export lines |
| 3064 | LIMIT | Hard safety caps for every archive read or write |
| 3226 | SECURITY | parses untrusted ZIP bytes; never decompresses; names cleaned |
| 3310 | LIMIT | entry count 20,000; single 500 MB; total 2 GB; ratios 200 / 100 |
| 3352 | SECURITY | decompresses only after caps pass and re-checks output sizes |
| 3399 | SECURITY | builds a ZIP with cleaned unique paths and the same caps |
| 3599 | SECURITY | Blob URL download, revoked later; no network |
| 3642 | SECURITY | reads .zip with file.arrayBuffer() and the guarded engine |
| 3767 | SECURITY | preview text with textContent; image Blob URL of known type |
| 3802 | SECURITY | extract output paths cleaned/unique; downloads are Blob URLs |
| 3835 | SECURITY | repacks selected entries through createZip; fixed UTC name |
| 3886 | SECURITY | total/single size caps checked before any file is read |
| 3963 | SECURITY | reads chosen files with arrayBuffer; createZip caps |
| 4094 | DECISION | Escape blurs the field only; never clears files |

No `[TODO-REVIEW]` or `[ASSUME]` tags.

## Anchor map (`[SEC:name]` at line)

fflate-vendor 305 · constants 3063 · messages 3080 · zip-error 3115 · helpers 3131 · sanitize-path 3141 · unique-path 3175 · zip-read-u16 3203 · zip-read-u32 3214 · parse-zip-list 3225 · parse-zip-fallback 3278 · validate-archive 3309 · extract-entries 3351 · create-zip 3398 · format-bytes 3439 · zip-filename 3457 · is-zip-name 3472 · preview-rules 3484 · image-mime 3502 · state 3517 · dom-helpers 3532 · messages-ui 3565 · download 3598 · events-tabs 3621 · events-unzip 3641 · render-zip 3687 · selection 3751 · preview 3766 · export-extract 3801 · export-rezip 3834 · reset-unzip 3865 · events-create 3885 · render-create 3923 · archive-name 3948 · create-archive 3962 · reset-create 4011 · drop-zone 4027 · init 4055 · test-hook 4106 · theme 4137 · web-only 4185

## Live parity — kept / added / dropped

- **Kept:** Unzip tab (open `.zip` by drop/click, entry list with sizes, path-cleaned badges, select all/none, text ≤ 100 KB and image ≤ 2 MB preview, extract selected = one download per file, download selected as new ZIP, Clear); Create ZIP tab (add files, add folder with `webkitRelativePath`, remove items, archive name, compression levels Store/Fast/Normal/Maximum, create + download, before → after size and % smaller); all engine limits and messages; path sanitizing, unique paths, zip-bomb ratio caps, encrypted/corrupt/not-ZIP errors; ids kept (`zipInput`, `zipDrop`, `zipLoaded`, `zipMeta`, `selectAll`, `selectionInfo`, `entryList`, `extractBtn`, `extractZipBtn`, `clearZipBtn`, `previewBox`, `extractResult`, `extractText`, `extractList`, `zipStatus`, `panelUnzip`, `panelCreate`, `tabUnzip`, `tabCreate`, `createDrop`, `createInput`, `addFolderBtn`, `folderInput`, `clearCreateBtn`, `createList`, `archiveName`, `levelSelect`, `createBtn`, `createResult`, `createText`, `createDownload`, `createStatus`, `errorBox`); `window.__ZU__` test hook.
- **Added:** v2 shell (theme toggle, skip link, Design B layout, prose/limits/glossary tables, tab arrow keys, Escape blurs only, `state.creating` disables Create while working).
- **Dropped:** ad slots and AdSense script, shared site header/settings panel, service worker, JSON-LD and FAQ accordion markup (FAQ text kept in the prose table), old `styles.css`/`zip.css` (replaced by Design B tokens).
- **Changed:** ESM imports/exports replaced by one classic inline script; `innerHTML = ""` replaced by `replaceChildren()`; `ZipError` is a prototype-based error in the pure engine.

## Self-check

- CSP meta exact P0; static scan: no fetch/XHR/storage/worker call/WebAssembly/eval/innerHTML (only the unused fflate async helper string `new Worker`). `node --check` on the extracted script: PASS.
- Headless Playwright smoke on a temp copy from `file://` (viewport 1280 and 320/768/1280): **38/38 PASS** — opened a fixture ZIP (nested text, binary 0–255, empty file, unicode name, `../evil.txt`, `/abs.txt`) with 6 files listed and 2 "path cleaned" badges; text preview and no-preview message; extracted 1 selected file (bytes match, name `readme.txt`); Download selected as ZIP gave `helpercove-files-<YYYYMMDD>-<HHMM>.zip` with the right entry; RAR and corrupt ZIP rejected and the old archive kept; Clear works; Create ZIP with 2 files at Maximum made a valid archive whose bytes round-trip (600 B text + 256 B binary); archive name `my:bad/name` → `my-bad-name.zip`; empty name → fixed UTC name; 0 external requests, 0 console errors, no sideways scroll at 320/768/1280 px. `[TODO-REVIEW]`: none.
