# budget-planner source diff (r4)
Only src/budget-planner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/budget-planner.html
+++ after/src/budget-planner.html
@@ -988,6 +988,27 @@
     }
 
     /**
+     * Count the starter categories that applyTemplate would add to a plan.
+     * @param {{categories:object[]}} budget - month plan to test.
+     * @param {{group:string,items:string[]}[]} [template] - category template list.
+     * @returns {number} count of categories that are not in the plan yet.
+     * EDGE: names are compared case-insensitively, like applyTemplate.
+     * WHY: the cap check must see the full batch size before any row is added.
+     */
+    function templateAddCount(budget, template = CATEGORY_TEMPLATES) {
+      const existing = new Set((budget && budget.categories ? budget.categories : []).map((c) => c.name.toLowerCase()));
+      let n = 0;
+      for (const g of template) {
+        for (const name of g.items) {
+          if (existing.has(name.toLowerCase())) continue;
+          existing.add(name.toLowerCase());
+          n++;
+        }
+      }
+      return n;
+    }
+
+    /**
      * Add the starter categories that are not in the plan yet.
      * @param {{categories:object[]}} budget - month plan to extend in place.
      * @param {{group:string,items:string[]}[]} [template] - category template list.
@@ -1268,6 +1289,18 @@
       importResult: null,
       lastBatchId: null
     };
+
+    /**
+     * Count planned income and category rows across all months.
+     * @returns {number} total planned rows in memory.
+     * EDGE: missing months count as zero.
+     * WHY: every plan-growth path shares one MAX_BACKUP_ROWS cap so planned sums stay exact (100000 x 9e10 < 2^53).
+     */
+    function plannedRowCount() {
+      let n = 0;
+      for (const bb of state.budgets.values()) n += bb.income.length + bb.categories.length;
+      return n;
+    }
 
     // [SEC:dom-helpers]
     /**
@@ -2023,6 +2056,11 @@
           setStatus(MSG.monthHasPlan(monthLabel(state.month)), "err");
           return;
         }
+        const copiedRows = src.income.length + src.categories.length;
+        if (copiedRows > 0 && plannedRowCount() + copiedRows > MAX_BACKUP_ROWS) {
+          setStatus(MSG.plannedFull, "err");
+          return;
+        }
         state.budgets.set(state.month, copyMonthBudget(src, state.month));
         renderAll();
         setStatus(MSG.copiedPlan(monthLabel(prev)), "ok");
@@ -2061,13 +2099,19 @@
      */
     function bindBudgetEvents() {
       $("applyTemplate").addEventListener("click", () => {
-        let b = state.budgets.get(state.month);
+        const current = state.budgets.get(state.month);
+        const willAdd = templateAddCount(current);
+        if (willAdd > 0 && plannedRowCount() + willAdd > MAX_BACKUP_ROWS) {
+          setStatus(MSG.plannedFull, "err");
+          return;
+        }
+        let b = current;
         if (!b) { b = createMonthBudget(state.month); state.budgets.set(state.month, b); }
         const added = applyTemplate(b);
         renderAll();
         setStatus(added ? MSG.starterAdded(added) : MSG.starterAlready, added ? "ok" : "");
       });
-      const plannedRowsFull = () => { let n = 0; for (const bb of state.budgets.values()) n += bb.income.length + bb.categories.length; return n >= MAX_BACKUP_ROWS; };
+      const plannedRowsFull = () => plannedRowCount() >= MAX_BACKUP_ROWS;
       $("incomeForm").addEventListener("submit", (e) => {
         e.preventDefault();
         if (plannedRowsFull()) { setStatus(MSG.plannedFull, "err"); return; }
```
