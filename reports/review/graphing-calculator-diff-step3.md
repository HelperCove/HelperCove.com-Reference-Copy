# graphing-calculator source diff (step3)
Only src/graphing-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/graphing-calculator.html
+++ after/src/graphing-calculator.html
@@ -405,5 +405,6 @@
     const TRACE_MAX_DX = 2;               // pixel columns checked on each side of the pointer
     const MAX_EXPR_LEN = 200;             // [LIMIT] stored function or share-link expression length
-    const MAX_RESULT_LEN = 80;            // [LIMIT] stored history result length
+    const SHARE_HASH_MAX = 4000;          // [LIMIT] total encoded share hash length
+    const MAX_RESULT_LEN = 80;           // [LIMIT] stored history result length
     const DPR_MAX = 2;                    // [PERF] cap on canvas device pixel ratio
     const DRAW_DELAY_MS = 120;            // redraw debounce for typing in a function box
@@ -442,4 +443,5 @@
       // [SEC:messages-errors]
       errEnter: "Enter an expression.",
+      errTooLong: "That expression is too long. Keep it under 200 characters.",
       errUnexpectedChar: (ch) => 'Unexpected character "' + ch + '".',
       errUnexpectedEnd: "Unexpected end of expression.",
@@ -799,5 +801,6 @@
     function parseExpression(src, options) {
       const allowX = Boolean(options && options.allowX === true);
-      const p = { tokens: tokenize(src), pos: 0, allowX };
+      if (String(src == null ? "" : src).length > MAX_EXPR_LEN) throw new CalcError(MSG.errTooLong);
+      const p ={ tokens: tokenize(src), pos: 0, allowX };
       if (p.tokens[0].type === "eof") throw new CalcError(MSG.errEnter);
       const ast = parseExpr(p);
@@ -819,5 +822,5 @@
       const deg = angle !== "RAD";
       const toRad = deg ? (v * Math.PI) / 180 : v;
-      const fromRad = deg ? (v * 180) / Math.PI : v;
+      const fromRad = (r) => (deg ? (r * 180) / Math.PI : r);
       switch (name) {
         case "sin": return Math.sin(toRad);
@@ -1502,6 +1505,6 @@
      */
     function parseShareHash(hash) {
-      if (typeof hash !== "string") return null;
-      const m = /(?:^|[#&?])graph=([^&]+)/.exec(hash);
+      if (typeof hash !== "string" || hash.length > SHARE_HASH_MAX) return null;
+      const m =/(?:^|[#&?])graph=([^&]+)/.exec(hash);
       if (!m) return null;
       let obj;
```
