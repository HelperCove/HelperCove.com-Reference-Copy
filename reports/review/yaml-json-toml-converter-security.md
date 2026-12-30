# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:parse-yaml-flow]+699; [SEC:parse-yaml]+825; [SEC:parse-toml-value]+1064; [SEC:compute]+1588 | Recursive parsing precedes sanitize; 10,000 nested arrays under 1 MB cause stack overflow and a generic error in YAML and TOML instead of the named depth error. | Enforce MAX_DEPTH during recursive descent and MAX_ITEMS before collection growth; retain line-number errors. | Open |
| S2-2 | Med | [SEC:constants]+239; target selector line 155 | Default target is YAML; spec explicitly requires JSON. | Restore JSON as the selected target and honor the same-format error. | Open |
| S2-3 | Low | [SEC:constants]+228 and remaining anchors; build report Tags table | Tags table lists risk annotations but no SEC anchor ranges; all 19 anchors exist, but the prescribed read scope is incomplete. | Supply ranges for all 19 SEC anchors in the authorized review workflow. | Open |
Static checks: CSP contains connect-src 'none'; no matched HTML execution, network or storage sinks; inspected status uses textContent, output uses value, download uses fixed converted extension and revoked Blob URL.
Node VM checks: deep YAML/TOML return generic errors; JSON __proto__ key remains data through null-prototype sanitization.
Limits: source inspected in bounded blocks around named tags and findings; incomplete tag ranges prevent claiming exhaustive parser, regex, accessibility or spec verification. No browser checks or network requests run.
Verdict: FAIL 3
