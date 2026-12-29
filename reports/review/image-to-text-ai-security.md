# Step 2 SECURITY / BLIND_AUDIT — image-to-text-ai

- Date/model: 2026-12-25; Codex (GPT-6). Verdict: FAIL 3; fixes: none.
- Scope: source, brief facts/rules, refreshed build tags; no other review file, network, build, source edits, commit or push.

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:web-only]+L1122-L1125; [SEC:model-load-handler]+L705-L715 | On file://, every a[data-home] loses href, including #fallback-link (L178); model loading stays enabled without a file-protocol guard. Saved copies lose the required working twin fallback. | Preserve a reachable hc-fallback twin link on file:// and disable AI/model loading there. | Open |
| S2-2 | Med | [SEC:output-text]+L528 | Unanchored /[ \t]+$/ retries whitespace suffixes quadratically on a long whitespace prefix followed by non-whitespace, blocking the main thread on untrusted OCR output. | Trim trailing ASCII spaces/tabs with one backward scan. | Open |
| S2-3 | Low | [SEC:ocr-scale]+L414-L418 | Independent Math.round calls can exceed OCR_MAX_PIXELS: 3001 x 3999 remains 12,000,999 pixels despite the 12,000,000 cap. | Floor target dimensions or enforce the area cap after rounding. | Open |

- Static checks: L30 matches P1 with connect-src self only and worker-src blob only; hc-models/hc-fallback are present (L31-L32). L385-L389 checks size and SHA-256 before retaining bytes; L715-L743 gates engine/state on successful verification; L496-L505 uses a blob worker and in-memory language data with cache disabled.
- Local isolated Node fixtures (no requests): valid bytes accepted; missing, wrong-sized and same-size tampered bytes rejected without returned files; fetch targets stayed within the supplied fixture entry. The file: DOM stub confirmed fallback href removal.
- ReDoS evidence: outputText on 10k/20k/40k spaces plus X took 89/358/1082 ms here; OCR boundary example reproduced. These are isolated function checks, not browser/model integration tests.
- Coverage: scanned all 24 source [SEC:] anchors; refresh claims 15 and its tag list omits some anchors, so it was not trusted as exhaustive scope. No forbidden HTML/eval/document.write sinks or attacker-controlled prototype writes found in page code. Theme is memory-only (L1076-L1112).
- Limits/export: source passes 50 MiB/64 MP to HCImg (L805-L812), prepares scaled PNG (L879-L898), and delegates ASCII filename sanitization (L556-L558), exporting text/plain (L1003-L1005).
- Unverified: injected MODEL_TABLE and HCImg bodies are placeholders in src (L272/L319); actual manifest paths/hashes, vendor worker fetch behavior, decoder limits, filename sanitizer and real-browser fallback/OCR remain unverified. No other files were opened to resolve these dependencies.

## Step 7 SECURITY / RE_VERIFY — round 1 (2026-12-25, Codex GPT-6)

Scope: only S2-1/L3-1, S2-2/L3-2 and S2-3/L3-3 fixed security blocks and their direct hooks from `image-to-text-ai-fixes.md`. Local isolated Node/DOM-stub checks; no browser, network, build, source edits, commits or pushes.

| ID | Severity | Where (current source lines) | Recheck result / remaining fix | Current status |
|---|---|---|---|---|
| S2-1 / L3-1 | High | [SEC:web-only]+L1129-L1140; [SEC:model-load-handler]+L711-L713; #fallback-link L178; model controls L657-L661 | Fallback retains image-to-text.html without data-home; file mode sets its message, disables the model button and refuses direct load invocation before setup. HTTP(S) controls remain enabled. Isolated checks passed; actual navigation was not rerun. | Fixed |
| S2-2 / L3-2 | Med | [SEC:output-text]+L525-L534 | Space/tab backward scan resolves the original L528 case, but trailing /\n+$/ at current L534 remains quadratic for A + many newlines + X. Replace trailing-newline regex with a backward index scan while preserving cleanup semantics. | Open |
| S2-3 / L3-3 | Low | [SEC:ocr-scale]+L411-L423 | Floor dimensions keep 3001 x 3999 at 3000 x 3998 = 11,994,000 pixels. 12,089 valid boundary/extreme-dimension cases respected 12 MP and 6,000 px caps; 4 invalid-dimension cases rejected. | Fixed |

Evidence: original whitespace-prefix case at 10k/20k/40k took 0.90/0.15/0.10 ms; internal-newline case took 149.15/552.81/2307.49 ms (roughly 4x time per doubling). Text semantics checked for CRLF, leading/trailing blank lines, trailing spaces/tabs, markup, non-ASCII whitespace and invalid results. S2-2 is reopened within the rechecked output-text block; no broader audit performed.
Fixes: none. Next blocker: linear trailing-newline trimming for S2-2, followed by another scoped recheck. Source SHA-256 unchanged during verification: 357554ab792b86e82f8cb877278305a8a9c12b7bf5ec6030791fe6796b740c30.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 (2026-12-25, Codex GPT-6)

Scope: only the newly fixed S2-2/L3-2 [SEC:output-text] block, current source L525-L539, as requested by the Step 6 fix notes. S2-1/S2-3 were not rerun; their round 1 Fixed statuses remain current.

| ID | Severity | Where | Recheck result | Current status |
|---|---|---|---|---|
| S2-2 / L3-2 | Med | [SEC:output-text]+L525-L539 | L536-L537 use forward/backward empty-line scans instead of newline regexes; per-line space/tab trimming remains a backward scan. Only fixed-pattern CRLF replacement remains. Inspected work is linear in input length; the reopened quadratic case is resolved. | Fixed |

Evidence: 37,449 bounded strings matched the original cleanup semantics; 7 invalid results and 5 explicit CRLF, blank-line, space/tab, markup, lone-CR and Unicode-whitespace cases passed. Internal A + 10k/20k/40k newlines + X median of 7 after warmup: 0.583/1.020/1.842 ms (round 1: 149.15/552.81/2307.49 ms).
Additional scoped inputs passed: 100k-space prefix + X (0.057 ms); 100k trailing space/tab pairs (2.977 ms); 100k leading and trailing newlines (12.963 ms); 100k whitespace-only lines (8.260 ms); 100k internal blank lines (11.440 ms).
Fixes: none; isolated Node function checks only. No browser, model integration, network, build, source edits, commits or pushes. Source SHA-256 unchanged: 1d4f6b566d4dd2f59fa1b4ca8be66219b287aa98b76736ea14f0336e7e1eaf2d.
Handoff: zero open security findings among S2-1 through S2-3; rebuild/recheck the gate and stamped output after the Step 6 source edit before downstream sign-off. Prior gate/QA results were not rerun here.
CLEAN
