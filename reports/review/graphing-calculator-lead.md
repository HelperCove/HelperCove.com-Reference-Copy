# graphing-calculator — Step 3 lead findings (BLIND_AUDIT, Sonnet)
Read: build report, [SEC:] grep (55 anchors, tag table scope OK), blocks parse-clean..compile, share. Not read yet: DOM controller, canvas, CSS (Design B), security report.

| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | High | [SEC:eval-call] 818-835 | `fromRad` is a number (const at 821) but asin/acos/atan call it as a function: TypeError, caught as generic "could not evaluate"; curves return null. Also the value was derived from the input v, not from the result. | Make `fromRad` a function of the result (`r => deg ? r*180/Math.PI : r`). | Open |
| L3-2 | Low | [SEC:parse-token] 580 | Tokenizer has no length cap; MAX_EXPR_LEN is applied to stored/shared text only. Recursion depth is bounded by what a user types, so no crash found. | Accept. | Open |

Notes: parser is recursive descent, no eval/new Function; share hash validated and re-parsed; finite checks present (finalizeValue). Build self-check never exercised asin/acos/atan, which is how L3-1 passed.
