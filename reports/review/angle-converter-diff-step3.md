# angle-converter source diff (step3)
Only src/angle-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/angle-converter.html
+++ after/src/angle-converter.html
@@ -400,4 +400,5 @@
   const number = Number(text);
   if (!isFinite(number)) return { state: "error", value: null, message: MSG.outOfRange };
+  if (number === 0 && /[1-9]/.test(text.split(/[eE]/)[0])) return { state: "error", value: null, message: MSG.outOfRange };
   return { state: "ok", value: number === 0 ? 0 : number, message: "" };
 }
```
