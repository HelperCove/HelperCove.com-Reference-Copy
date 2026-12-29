# 03 - Scope: HelperCove.com v2 (rewritten 2026-12-24)

## 1. What v2 is now
Take the existing live site (100 tools) and make every tool **local, private and free**. Tools run in the visitor's browser. No ads, no accounts, no trackers, no third-party requests. **No file-size limit.** Where AI helps, a small AI model runs on the visitor's own device, loaded from our own files. Every AI tool also has a no-AI twin for people who prefer none.

## 2. Repos (4)
| Purpose | Reference Copy (annotated /src + reports) | Download Copy (clean /dist, stamped) |
|---|---|---|
| Website | HelperCove/HelperCove.com-Reference-Copy | HelperCove/HelperCove.com-Download-Copy |
| Desktop app | HelperCove/HelperCoveDesktop-Reference-Copy | HelperCove/HelperCoveDesktop-Download-Copy |
Old `helpercove-v2-blueprint` = read-only reference. Local working copies: `v2-workspace\<repo>`.

## 3. In scope
- Plan A (owner pick, 2026-12-27): the top-100 demand list in `shared-docs/specs/top-100-demand.tsv`.
- Closed v2 pages: 100 tool pages = 73 of the 100 demand rows + 25 off-list extras + 2 extra AI twins (published extras).
- Missing demand rows: 27. Build 22 of them through the pipeline: ranks 11 Sign PDF, 12 Resume Builder, 17 Graphing Calculator, 21 Grammar Checker, 29 MP4 to MP3, 30 Split PDF, 31 PDF to JPG, 32 PDF to Excel, 33 Excel to PDF, 34 Photo Editor, 35 HEIC to JPG, 39 Protect PDF, 41 Text to Speech, 49 PowerPoint to PDF, 51 PDF Image Extractor, 55 Screen Recorder, 56 Video Compressor, 57 Trim Video, 58 Video to GIF, 59 Video Converter, 60 Audio Converter, 89 Audio Cutter. `hc-next-batch/make_batch.py` is pinned to the demand list and lists all 22 as candidates with their CSP profile and doc 08 wave (A plain P0: 17, 21; B lib inline P0: 12, 33, 34, 35, 49; C P2 WASM/worker/media: the other 15).
- Deferred (5 rows, no local fit, do not build): 18 Link Shortener, 19 Currency Converter, 22 Paraphrasing, 23 Translate, 24 Plagiarism. They stay out until a local design is proved.
- Target after plan A: 122 v2 tool pages = 95 demand rows + 27 extras.
- AI candidates (owner picks per tool): OCR, speech-to-text, real background removal, grammar (P1 + no-AI twin). Everything else stays no-AI.
- Per tool: build+annotate (Freebuff), lead, security, QA, fixes, recheck, stamp, receipt, final sign-off.
- Site pieces: zero-ad homepage with search, status ledger, support box, "Inspect Annotated Source" link next to each Download button (-> /src on the Reference repo), CI.

## 4. Rules
- CSP profiles P0 (no-AI, `connect-src 'none'`), P1 (AI, `connect-src 'self'` and the HelperCove R2 model host) and P2 (no-AI engines, `connect-src 'none'`) in doc 01 section 10. No other loosening.
- Models: registry, licence, SHA-256, fallback in doc 01 section 10. Gated / non-commercial / unknown licence = rejected.
- Big 5 bad inputs pass; keyboard accessible; light/dark contrast; no NaN/Infinity.
- Honest labelling: each AI tool says model name, size, licence, and what small models are bad at.

## 5. Progress
- 100 v2 tool pages closed PASS (batches 01-21); 73 of the top-100 demand rows covered; 22 in scope (plan A); 5 deferred.
- Top 10 rebuilt under the old rules on branch `v2-top10` (blueprint repo). Kept as a pilot that proved the pipeline. They are NOT final: Remove Background should be revisited with a real local model; others get the "final peer review" owner asked for (look for robustness gains now that the cap is gone).
- Remaining: 22 tools in doc 08 wave order.

## 6. Out of scope for now
Translations of the site UI; marketing, socials, link building; micro tools (later); Creative Studios.

## 7. Open decisions (owner)
1. Which tools get an AI twin (first candidates: OCR, speech-to-text, bg-removal, paraphrase, translate).
2. Model hosting (decided): large models use Cloudflare R2; small models stay in the site `/models/` folder.
3. Offline download of AI tools: zip with model + tiny launcher? (browsers block `file://` fetches).
4. Push top-10 into the new repos as-is, or re-run them through the new pipeline first.

## 8. Next steps
1. Pipeline dry run (this doc set + repos + scripts).
2. Go-pass on a few tools (1 no-AI, 1 AI pair).
3. ONLY THEN the batch 11-25 TODO (owner: wait).
