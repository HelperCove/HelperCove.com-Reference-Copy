# 01 - Coding Annotation Rules (first builds, before AI peer review)
Saved 2026-12-24 (updated for local-AI direction, doc 06). Applies to every `/src/<slug>.html`. The build AND the annotation are done by **Freebuff Desktop** from one to-do item (doc 05); the team only spot-checks the notes during review. Freebuff must follow this doc fully.
**Goal:** a reviewer or fixer can open any spot in the file, understand it and fix it WITHOUT reading the whole file. Annotations must be clean, short, true and findable.

## 1. Why
Reviewers (lead, security, QA) and the fixing builder only see the part they search for. If notes are missing, vague or stale, they must read everything - slow and costly. Good notes = cheaper reviews, fewer wrong fixes.

## 2. File layout (4-Zone contract, unchanged)
Zone 1 Receipt -> Zone 2 Markup+CSS -> Zone 3 Pure logic -> Zone 4 DOM controller.
Every zone starts and ends with a **zone marker** line, exactly:
```
/* ===== ZONE 3 START: Pure Logic Engine ===== */
/* ===== ZONE 3 END ===== */
```
(HTML parts use `<!-- ===== ZONE 2 START ... ===== -->`.) Reviewers search these markers to jump.

## 3. Section tags (searchable anchors)
Inside zones, every logical block gets one anchor line the reviewers can grep:
`// [SEC:name]` e.g. `// [SEC:parse-input]`, `// [SEC:render-output]`, `// [SEC:file-read]`.
Rules: lowercase, hyphens, unique in the file, one per block, block under ~60 lines.

## 4. Every function needs a header (JSDoc, 5 lines max)
```
/**
 * What it does in one plain sentence.
 * @param {type} name - meaning, allowed range, units.
 * @returns {type} meaning. Returns {ok:false,error} on bad input (never throws, never NaN).
 * EDGE: the cases handled (empty, huge, negative, unicode, malformed).
 * WHY: the one reason it is written this way (formula/source/limit).
 */
```
- Formulas/algorithms: cite the source in WHY (law, standard, URL, library version).
- Mark anything risky with a risk tag (section 5).

## 5. Risk and review tags (one line, grep-able)
| Tag | Use when |
|---|---|
| `// [SECURITY]` | touches user input -> DOM, files, Blob/URL, regex, parsing |
| `// [PERF]` | loop/worker/large buffer; state the size limit |
| `// [LIMIT]` | a hard cap (file count, MB, pages) and the number |
| `// [DECISION]` | a deliberate trade-off or dropped feature; say why |
| `// [TODO-REVIEW]` | builder is unsure; states the exact question |
| `// [ASSUME]` | an assumption a reviewer should verify |
| `// [MODEL]` | loads, verifies or runs a local AI model (see section 10) |
| `// [FALLBACK]` | the path taken when the model is missing, corrupt, too slow or blocked |
Builders must not leave a `[TODO-REVIEW]` unanswered at hand-off; list them in the build report.

## 6. Hard rules for notes
1. Notes explain **why and limits**, not what the code obviously does. No `// add 1 to i`.
2. One idea per note, one line if possible. No essays, no jokes, no names of people.
3. Never put secrets, personal data, or owner details in comments.
4. When code changes, the note changes in the same edit. A wrong note is a bug.
5. No commented-out dead code. Delete it (git keeps history).
6. Use `textContent`, never `innerHTML`, for user data; mark any exception `[SECURITY]` with the reason.
7. Constants (limits, sizes, magic numbers) are named at the top of their section with a unit comment.
8. Error states: each user-facing error message lives in one object (`MSG = {...}`) so reviewers see them together.
9. Every event handler in Zone 4 lists in its header: which element, which function it calls, what it shows on failure.

## 7. Build report (written by the builder next to the file)
`reports/review/<slug>-build.md`, max 40 lines:
- File size raw/gzip; zones present Y/N; function count.
- Table of all `[SECURITY]`, `[LIMIT]`, `[DECISION]`, `[TODO-REVIEW]`, `[ASSUME]` tags with line numbers.
- Features dropped/changed vs the live tool (plain words).
- Self-check: CSP meta present, zero network calls, no innerHTML, Big 5 inputs tried.

## 8. Checklist before hand-off to peer review (all must be Yes)
- [ ] Zone 1 receipt filled, SHA line says `PENDING_STAMP`
- [ ] Zone markers present for all 4 zones
- [ ] Every function has a header; every block has a `[SEC:]` anchor
- [ ] All risk tags placed; report table matches the file
- [ ] No dead code, no TODO left without `[TODO-REVIEW]`
- [ ] CSP meta present and equal to its profile (P0, P1 or P2, section 10); no other network allowance
- [ ] No file-size cap (owner 2026-12-24). Instead: size reported in the build report; AI tools state model size on the page
- [ ] AI tools only: model block complete (section 10), SHA-256 checked before use, no-AI fallback proven
- [ ] Annotation is part of the Freebuff build item (same item, same report). Annotator line = Freebuff

## 10. Local AI model rules (owner 2026-12-24: local, private, free; no size cap)
**Three CSP profiles. Pick one per file; never loosen further.**
- **P0 (no-AI tool, default):** `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'`
- **P1 (local-AI tool):** `default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'self' https://pub-5d3dfa4a6dfa419cbe8f46b3ed601a97.r2.dev https://pub-8d7449961dbf4dbd95bd5059d01eaf68.r2.dev; worker-src blob:; media-src blob:`
- **P2 (no-AI tool that needs an engine; owner 2026-12-24):** `default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none'; worker-src blob:; media-src blob:`
  Use only when the tool needs WASM, a background worker, or `blob:` video/audio; otherwise P0. Everything is inlined in the one file. Workers are built from a `blob:` URL. Hand each engine its WASM bytes (e.g. `instantiateWasm`): left alone it may try to fetch them, which is blocked. No models and no `hc-models` meta.
- `connect-src` allows `'self'` and the two HelperCove R2 model hosts (`https://pub-5d3dfa4a6dfa419cbe8f46b3ed601a97.r2.dev` and `https://pub-8d7449961dbf4dbd95bd5059d01eaf68.r2.dev`) ONLY to load model files. Never add another domain. Reviewers must confirm the only requests are to the model files listed in the manifest.

**Every AI tool ships as a PAIR:** `<slug>` (P1, the main page) and `<slug>-no-ai` (P0 or P2, the no-AI twin). Both are public and linked to each other. The no-AI version never loads a model.

**Model registry:** `manifests/models.json` (one entry per model, shared by tools). Fields, all required:
| Field | Meaning |
|---|---|
| `id` | short unique id, e.g. `whisper-tiny-en-q8` |
| `name`, `task` | human name; what it does (summarize, translate, ocr, speech-to-text, bg-removal) |
| `source_url` | exact page it came from, plus `revision` (commit/tag/hash) |
| `licence_spdx` | e.g. Apache-2.0, MIT. Must allow redistribution. Unknown/non-commercial/gated = REJECT |
| `licence_file` | path to the licence text copied into the repo |
| `files[]` | each file: `path`, `bytes`, `sha256` |
| `runtime` | library + exact version (e.g. onnxruntime-web 1.x, transformers.js 3.x), itself vendored locally, no CDN |
| `min_ram_mb`, `speed_note` | honest minimum device + rough speed; shown on the tool page |
| `quality_note` | one plain line: what it is bad at; shown on the tool page |
| `hosting` | where the files live (site /models/ folder, Cloudflare R2 bucket, or Releases asset). Never in git history over 50 MB |
| `hosting_base` | optional public base URL for the files (an R2 bucket root URL or a folder ending in `<model-id>/`); defaults to `models/<id>/` |
| `fallback_slug` | the no-AI tool to use instead |

**Tool code rules (Zone 3/4):**
1. `// [MODEL]` block: read the manifest entry, fetch each file from `'self'`, compute SHA-256 with `crypto.subtle`, compare. Mismatch = refuse to load, use fallback.
2. `// [FALLBACK]` block: model missing, corrupt, blocked, out of memory, or user declines the download -> show a clear message and a link to the no-AI version. Never a blank page or a crash.
3. Show before loading: model name, size in MB, licence, "runs only on your device". Download starts only after the user clicks. Show progress; allow cancel.
4. Run inference in a Worker (blob:) so the page stays responsive. Mark `[PERF]` with the input limit.
5. No telemetry, no remote model lists, no "check for updates". Updating a model = a new reviewed entry.
6. Output is treated as untrusted text: `textContent` only.

**Fallback check (all must be Yes, proven by test, not by reading):**
- [ ] Delete/rename the model file -> tool shows fallback message, no-AI link works, no errors.
- [ ] Flip one byte in the model file -> SHA-256 check rejects it.
- [ ] Block `connect-src` (P0 test copy) -> no-AI version still fully works.
- [ ] No request goes anywhere except the model files in the manifest (Playwright records all requests).
- [ ] Big 5 inputs pass in BOTH versions.

**Build report additions (doc 01 section 7):** model id, files, bytes, sha256, licence, runtime version, measured load time and speed on a normal laptop, fallback test results.

## 9. What reviewers do with this
Reviewers search anchors/tags first, read only that block, and write each finding as: `file : [SEC:name] : problem : fix`. Fixers edit only the named block. See doc 04 for the review process.
