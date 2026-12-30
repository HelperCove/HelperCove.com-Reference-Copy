# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30
Scope: spec, build report, named source blocks and targeted static searches; no browser or gate run.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:constants]+261; reports/review/brick-calculator-build.md:9-19 | Tag table omits most of the 30 SEC anchors; only 4 anchors appear in prose, preventing complete block review under the required read scope. | Supply a complete anchor/range map through the authorized lead handoff, then review omitted blocks. | Open |
| S2-2 | Low | [SEC:parse-input]+393-397 | Text inputs have no maxlength and parser has no raw-size guard; arbitrarily large pasted strings reach trim, regex and Number on the UI thread. Regex is linear, not ReDoS. | Define a documented named input-size limit and shared message; enforce before parsing and at the inputs. | Open |
Checked: literal CSP matches the stated P0 profile; targeted scans found no network/storage APIs or HTML/code execution sinks; clipboard output and download filename are fixed in code.
Checked: inspected defaults, limits, conversion factors, count epsilon, finite price guard, half-up display helper and textContent result/error writes; object writes use fixed field keys.
Labels, aria-describedby, live regions, form submit and Escape wiring found statically; browser behavior and complete omitted-block/spec-copy review remain UNVERIFIED.
Fixes: none.
Verdict: FAIL 2
