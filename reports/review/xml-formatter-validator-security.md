# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:serialize-pretty]+854; [SEC:serialize-min]+889; [SEC:json-element]+1040; [SEC:render-queue]+1300 | No depth/output budget: 5,000 nested elements (35,000 chars) throw uncaught RangeError in format/minify/json; indentation can amplify output quadratically. | Enforce named depth/output limits with MSG errors before recursion, or use bounded iterative serializers; render failures safely. | Open |
| S2-2 | Med | [SEC:parse-element]+560,597; [SEC:json-element]+1049,1065,1079; [SEC:json-convert]+1110-1111 | XML-controlled __proto__ keys invoke inherited setters: root/child JSON keys disappear or change the local object prototype, and duplicate __proto__ attributes validate successfully. No global prototype mutation demonstrated. | Use null-prototype dictionaries or own data-property definitions for every XML-keyed map; retain duplicate detection. | Open |
| S2-3 | Low | [SEC:constants]+255 through [SEC:web-only]+1554 | Build report tag table contains none of the 39 SEC anchors or their block ranges, so its prescribed read scope is incomplete. | Supply a complete anchor/range table in the lead handoff without rewriting the builder report. | Open |

Static checks: CSP matches template P0 exactly; no network/storage or executable markup sinks found; output uses value/textContent; fixed text download name; clipboard output only. Labels, live status and keyboard handlers inspected. No number inputs/unit formulas; integer counts use finite-guarded Intl.NumberFormat; character references reject non-finite values.
Verification: Node executed existing engine blocks only; all three nested-input actions threw RangeError; __proto__ root/child JSON became {}; duplicate __proto__ attributes returned ok:true. No browser/network tests run.
Fixes: none.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
| Finding | Recheck evidence | Current status |
| :--- | :--- | :--- |
| S2-2 / L3-1 / L3-2 | Node assertions preserve root/child __proto__ JSON keys and empty-prefix attribute; duplicate __proto__ attributes rejected; null-prototype maps confirmed at lines 561, 1050, 1111. | Fixed |
| S2-1 / L3-3 (recursion exception) | [SEC:compute]+1141-1152 returns MSG.err.tooDeep for 5,000 nested elements in format/minify/json without escaping exception. | Fixed |
| S2-3 / L3-4 | Round 1 fixes tail provides full anchor inventory; documentation workaround retained. | Accepted |
| S2-1 (output size), Med | [SEC:serialize-pretty]+845 and [SEC:compute]+1141-1152: 800 nested a elements plus 1,000 b leaves, indent 4, succeeds with 5,769,000 output chars from 9,600 input chars (1,351 ms in Node). RangeError catch is not an output budget. Prior acceptance reopened. | Open |
Required fix: named depth/output budgets with MSG errors checked before large string construction; preserve existing deep-input and prototype-key behavior. Focused Node recheck only; no browser/network tests. Fixes: none.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
| Finding | Recheck evidence | Current status |
| :--- | :--- | :--- |
| S2-1 (output size), Med | [SEC:serialize-pretty]+873-879 omits escaped text in text-only branch. Format of root CDATA containing 1,100,000 ampersands: 1,100,019 input chars -> successful 5,500,008 output chars, above MAX_OUTPUT_CHARS=5,000,000. | Open |
Previous nesting reproduction now returns tooBig. Budget reset works; 5,000-depth actions return handled errors (format/json tooBig, minify tooDeep). Successful JSON control: 8,200 input -> 1,937,015 output chars. Required fix: budget escaped text in every branch before allocation and cover actual serialized size. Requested diff lacks round 2 changes; affected current blocks inspected directly. Focused Node checks only; no source edits or browser/network tests. Fixes: none.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-26
| Finding | Recheck evidence | Current status |
| :--- | :--- | :--- |
| S2-1 (output size), Med | [SEC:serialize-pretty]+878-889: root and mixed CDATA with 1,100,000 ampersands return tooBig and empty output; prior nesting reproduction also returns tooBig. Normal text-only/mixed escaping matches exact expected output; permitted large input produces 3,500,008 chars below 5M. | Fixed |
Focused Node assertions also confirm handled 5,000-depth failures and budget reset. Escaped node text is built before charging its escaped size, but checked before joining/accumulating output; individual expansion remains bounded by input cap. Requested diff remains stale; changed source block inspected directly. No browser/full gate/receipt tests or source edits. Fixes: none. Earlier S2-2 Fixed and S2-3 Accepted remain unchanged.
CLEAN
