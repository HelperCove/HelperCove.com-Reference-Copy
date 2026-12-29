# flow-rate-converter source diff (step3)
Only src/flow-rate-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/flow-rate-converter.html
+++ after/src/flow-rate-converter.html
@@ -358,4 +358,5 @@
     const SCI_LARGE_LIMIT = 1e12;
     const SCI_FIXED_LIMIT = 1e21;
+    const SUBNORMAL_LIMIT = 2.2250738585072014e-308;
     const COPY_FEEDBACK_MS = 2500;
     const COPY_ERROR_MS = 5000;
@@ -445,5 +446,5 @@
       if (value === 0) return { ok: true, value: 0 };
       const base = value * from.factor;
-      if (base === 0) {
+      if (base === 0 || Math.abs(base) < SUBNORMAL_LIMIT) {
         const direct = value * (from.factor / to.factor);
         if (!Number.isFinite(direct)) return { ok: false, code: "overflow" };
```
