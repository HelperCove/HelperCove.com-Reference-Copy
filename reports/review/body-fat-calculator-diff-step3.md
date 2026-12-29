# body-fat-calculator source diff (step3)
Only src/body-fat-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/body-fat-calculator.html
+++ after/src/body-fat-calculator.html
@@ -332,5 +332,7 @@
     const DEU_MIN = 2;                 // BMI-based estimate below this gets a note (%)
     const DEU_MAX = 70;                // BMI-based estimate above this gets a note (%)
-    const STATUS_MS = 4000;            // copy status message stays on screen this long (ms)
+    const MAX_INPUT_LEN = 24;          // longest raw number text accepted (characters)
+    const ROUND_SAFE_MAX = 1e15;       // at or above this a double has no decimals, so rounding is skipped
+    const STATUS_MS = 4000;           // copy status message stays on screen this long (ms)
     // [LIMIT] ACE general body-fat chart cut-offs in percent; the first max above the value wins
     // [ASSUME] categories use the unrounded US Navy value, same as the live tool
@@ -404,6 +406,9 @@
     function toNumber(value) {
       if (typeof value === "number") return isFinite(value) ? value : NaN;
-      const raw = String(value == null ? "" : value).replace(/,/g, "").trim();
-      if (raw === "" || !/^[+]?(\d+\.?\d*|\.\d+)$/.test(raw)) return NaN;
+      const text = String(value == null ? "" : value);
+      // [SECURITY] length cap before any regex work; the pattern below is linear (no repeated adjacent digit groups)
+      if (text.length > MAX_INPUT_LEN) return NaN;
+      const raw = text.replace(/,/g, "").trim();
+      if (raw === "" || !/^\+?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)) return NaN;
       return Number(raw);
     }
@@ -476,4 +481,6 @@
      */
     function round1(value) {
+      if (!isFinite(value)) return NaN;
+      if (Math.abs(value) >= ROUND_SAFE_MAX) return value; // [SECURITY] no x10 overflow on huge values
       return Math.round((value + Number.EPSILON) * 10) / 10;
     }
@@ -614,4 +621,7 @@
         return { ok: false, errors: { waist: MSG.errOutOfRange }, notes: [] };
       }
+      if (!isFinite(round1(navyRaw)) || !isFinite(round1(bmiRaw)) || !isFinite(round1(deuRaw)) || !isFinite(round1(leanRaw))) {
+        return { ok: false, errors: { waist: MSG.errOutOfRange }, notes: [] };
+      }
       if (age < 20) notes.push(MSG.noteYoung);
       if (deuRaw < DEU_MIN || deuRaw > DEU_MAX) notes.push(MSG.noteDeuRange);
@@ -801,5 +811,8 @@
         const hasFt = els.heightFt && String(els.heightFt.value).trim() !== "";
         const hasIn = els.heightIn && String(els.heightIn.value).trim() !== "";
-        height = hasFt || hasIn ? ft * 12 + inch : "";
+        // [SECURITY] each part must be finite and inside its own limits (ft 1-8 whole, in 0-11) before combining
+        const ftOk = !hasFt || (isFinite(ft) && ft >= 1 && ft <= 8 && Math.floor(ft) === ft);
+        const inOk = !hasIn || (isFinite(inch) && inch >= 0 && inch <= 11);
+        height = hasFt || hasIn ? (ftOk && inOk ? ft * 12 + inch : NaN) : "";
       }
       return {
```
