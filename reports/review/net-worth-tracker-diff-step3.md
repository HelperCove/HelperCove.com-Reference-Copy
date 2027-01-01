# net-worth-tracker source diff (step3)
Only src/net-worth-tracker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/net-worth-tracker.html
+++ after/src/net-worth-tracker.html
@@ -366,4 +366,6 @@
     // [LIMIT] longest item label in characters.
     const LABEL_MAX = 60;
+    // [LIMIT] largest sum of absolute item cents in one month; keeps every total and change exact in JS numbers (half of Number.MAX_SAFE_INTEGER).
+    const MAX_TOTAL_CENTS = Math.floor(Number.MAX_SAFE_INTEGER / 2);
     // [ASSUME] The spec limits in this block (200 items, 60 chars, $10 trillion) are the source of truth.
     // [DECISION] Saved months live in memory only; no localStorage, IndexedDB or sessionStorage per the v2 storage rule.
@@ -387,5 +389,5 @@
     const OTHER_CATEGORY = "other";
     /** Donut and history bar colors (chart decoration only). */
-    const CHART_COLORS = ["#1f6fe0", "#1f9d55", "#c2410c", "#c02626", "#0e7c86", "#6d4bd8"];
+    const CHART_COLORS = ["#1f6fe0", "#1f9d55", "#c2410c", "#c02626", "#0e7c86", "#7a5b00"];
     /** Every user-facing message, in one place for review. */
     const MSG = {
@@ -396,4 +398,5 @@
       badAmount: "Enter a valid amount.",
       tooLarge: "Amount is too large.",
+      loadedPrefix: "Loaded ",
       negativeOtherOnly: "Negative values are only allowed in the Other category.",
       badMonth: "Choose a valid month.",
@@ -659,4 +662,20 @@
     }
 
+    // [SEC:sum-abs]
+    /**
+     * Add up the absolute cents of every item in a list.
+     * @param {Array<{valueCents:number}>} items - items with integer cents.
+     * @returns {number} sum of absolute values; items without integer cents are skipped.
+     * EDGE: each term is at most MAX_ABS_CENTS and there are at most MAX_ITEMS terms, so the sum is a safe size to compare.
+     * WHY: totals and month changes stay exact only while this sum is at most MAX_TOTAL_CENTS.
+     */
+    function sumAbsCents(items) {
+      let sum = 0;
+      (Array.isArray(items) ? items : []).forEach(function (it) {
+        if (it && Number.isInteger(it.valueCents)) sum += Math.abs(it.valueCents);
+      });
+      return sum;
+    }
+
     // [SEC:validate-snapshot]
     /**
@@ -684,4 +703,5 @@
         });
       });
+      if (errors.length === 0 && sumAbsCents(items) > MAX_TOTAL_CENTS) errors.push(MSG.tooLarge);
       return errors;
     }
@@ -823,5 +843,5 @@
      * @param {number} index - item position, used to build a fallback id.
      * @returns {{id:string,kind:string,category:string,label:string,valueCents:number}|null} clean item or null.
-     * EDGE: label is trimmed to LABEL_MAX; negative values only in category other; bad cents fail.
+     * EDGE: label is trimmed and dropped when longer than LABEL_MAX; negative values only in category other; bad cents fail.
      * WHY: imported files are untrusted data and must not put bad values into the tracker.
      */
@@ -831,6 +851,6 @@
       if (categoryIdsForKind(raw.kind).indexOf(raw.category) === -1) return null;
       if (typeof raw.label !== "string") return null;
-      const label = raw.label.trim().slice(0, LABEL_MAX);
-      if (!label) return null;
+      const label = raw.label.trim();
+      if (!label || label.length > LABEL_MAX) return null;
       if (typeof raw.valueCents !== "number" || !Number.isInteger(raw.valueCents)) return null;
       if (Math.abs(raw.valueCents) > MAX_ABS_CENTS) return null;
@@ -872,5 +892,5 @@
           if (it) items.push(it);
         }
-        if (items.length === 0) return;
+        if (items.length === 0 || sumAbsCents(items) > MAX_TOTAL_CENTS) return;
         seen.add(s.month);
         snapshots.push({ month: s.month, items: items });
@@ -1101,5 +1121,5 @@
         legend.appendChild(li);
       });
-      if (start < 100) stops.push(CHART_COLORS[0] + " " + start + "% 100%");
+      if (start < 100) stops.push(CHART_COLORS[(rows.length - 1) % CHART_COLORS.length] + " " + start + "% 100%");
       donut.style.background = "conic-gradient(" + stops.join(", ") + ")";
     }
@@ -1389,5 +1409,5 @@
       state.draft.items = snap ? cloneItems(snap.items) : [];
       renderEdit();
-      setMessage(document.getElementById("edit-msg"), snap ? "Loaded " + val + "." : "", "");
+      setMessage(document.getElementById("edit-msg"), snap ? MSG.loadedPrefix + val + "." : "", "");
     }
 
```
