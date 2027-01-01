# pace-calculator source diff (step3)
Only src/pace-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pace-calculator.html
+++ after/src/pace-calculator.html
@@ -299,4 +299,5 @@
     const MAX_MINUTES = 59;
     const MAX_SECONDS = 59;
+    const MAX_FIELD_CHARS = 24; // [LIMIT] longest field text that is parsed; longer text is rejected before any regex or Number()
     const DEBOUNCE_MS = 200;
     const SPEED_DECIMALS = 2;
@@ -324,4 +325,5 @@
       secondsRange: "Seconds must be 0–59",
       distanceRange: "Distance must be between 0 and 1000",
+      tooExtreme: "These values give a result that is too large to show. Use a larger distance.",
       timeZero: "Enter a time",
       paceZero: "Enter a pace",
@@ -433,4 +435,5 @@
       // [DECISION] An empty field counts as 0 so "Enter a time" or "Enter a pace" can explain a blank form.
       if (t === "") return { ok: true, value: 0 };
+      if (t.length > MAX_FIELD_CHARS) return { ok: false, error: MSG.numbersOnly };
       if (!/^\d+$/.test(t)) return { ok: false, error: MSG.numbersOnly };
       const n = Number(t);
@@ -484,5 +487,6 @@
       const t = String(raw == null ? "" : raw).trim();
       if (t === "") return { ok: false, error: MSG.distanceRange };
-      if (!/^(\d+\.?\d*|\.\d+)$/.test(t)) return { ok: false, error: MSG.numbersOnly };
+      if (t.length > MAX_FIELD_CHARS) return { ok: false, error: MSG.distanceRange };
+      if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)) return { ok: false, error: MSG.numbersOnly };
       const v = Number(t);
       if (!(v > 0) || v > MAX_DISTANCE) return { ok: false, error: MSG.distanceRange };
@@ -534,4 +538,15 @@
         timeSec: outTime
       };
+    }
+
+    /**
+     * Check that every number in a compute() result is finite.
+     * @param {object} r - result of compute().
+     * @returns {boolean} true when all values are finite numbers.
+     * EDGE: a tiny distance can overflow the pace to Infinity; that must not reach the display.
+     * WHY: prevents "Infinity:NaN:NaN" output without inventing a minimum distance.
+     */
+    function resultIsFinite(r) {
+      return ["distanceKm", "distanceMi", "paceSecPerKm", "paceSecPerMi", "paceSecPerUnit", "speedKmh", "speedMph", "timeSec"].every(function (k) { return Number.isFinite(r[k]); });
     }
 
@@ -807,6 +822,15 @@
           return;
         }
+        const r = compute(v.mode, v.distance, v.unit, v.timeSec, v.paceSec);
+        if (!resultIsFinite(r)) {
+          $("result-body").hidden = true;
+          $("result-empty").hidden = false;
+          clearSplits();
+          lastSummary = "";
+          setStatus(MSG.tooExtreme, "err");
+          return;
+        }
         setStatus("", "");
-        renderResult(v, compute(v.mode, v.distance, v.unit, v.timeSec, v.paceSec));
+        renderResult(v, r);
       }
 
```
