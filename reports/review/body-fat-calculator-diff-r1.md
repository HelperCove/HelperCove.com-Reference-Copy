# body-fat-calculator source diff (r1)
Only src/body-fat-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/body-fat-calculator.html
+++ after/src/body-fat-calculator.html
@@ -333,5 +333,6 @@
     const DEU_MAX = 70;                // BMI-based estimate above this gets a note (%)
     const MAX_INPUT_LEN = 24;          // longest raw number text accepted (characters)
-    const ROUND_SAFE_MAX = 1e15;       // at or above this a double has no decimals, so rounding is skipped
+    const INCH_STEP = 0.5;             // declared step of the inches field (half-inch increments)
+    const ROUND_SAFE_MAX = 1e15;      // at or above this a double has no decimals, so rounding is skipped
     const STATUS_MS = 4000;           // copy status message stays on screen this long (ms)
     // [LIMIT] ACE general body-fat chart cut-offs in percent; the first max above the value wins
@@ -813,5 +814,5 @@
         // [SECURITY] each part must be finite and inside its own limits (ft 1-8 whole, in 0-11) before combining
         const ftOk = !hasFt || (isFinite(ft) && ft >= 1 && ft <= 8 && Math.floor(ft) === ft);
-        const inOk = !hasIn || (isFinite(inch) && inch >= 0 && inch <= 11);
+        const inOk = !hasIn || (isFinite(inch) && inch >= 0 && inch <= 11 && Math.round(inch / INCH_STEP) * INCH_STEP === inch);
         height = hasFt || hasIn ? (ftOk && inOk ? ft * 12 + inch : NaN) : "";
       }
```
