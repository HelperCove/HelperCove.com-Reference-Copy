# meal-planner source diff (step3)
Only src/meal-planner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/meal-planner.html
+++ after/src/meal-planner.html
@@ -484,4 +484,26 @@
       return Object.prototype.hasOwnProperty.call(UNIT_ALIASES, t) ? UNIT_ALIASES[t] : null;
     }
+    /**
+     * Check that a value is one of the six aisle section keys (own keys only).
+     * @param {*} key - candidate section key.
+     * @returns {boolean} true for produce, dairy, meat, pantry, frozen or other.
+     * EDGE: inherited names such as "constructor" and non-strings return false.
+     * WHY: untrusted section values must never match inherited object members.
+     */
+    function isSection(key) {
+      return typeof key === "string" && Object.prototype.hasOwnProperty.call(SECTION_NAMES, key);
+    }
+    /**
+     * Turn an untrusted value into text without ever throwing.
+     * @param {*} v - any value from parsed JSON.
+     * @returns {string} the string, the number or boolean as text, or "" for objects, arrays and null.
+     * EDGE: objects with a broken toString cannot make this throw.
+     * WHY: backup import must skip bad records instead of crashing.
+     */
+    function safeStr(v) {
+      if (typeof v === "string") return v;
+      if (typeof v === "number" || typeof v === "boolean") return String(v);
+      return "";
+    }
     // [SEC:parse-ingredient]
     // [SECURITY]
@@ -534,4 +556,5 @@
           amount = amount * mult;
           rest = rest.slice(packed[0].length);
+          if (!isFinite(amount)) return plain();
         }
       }
@@ -557,5 +580,8 @@
       const name = rest.trim();
       if (!name) return plain();
-      return { amount: roundTo(amount, LIMITS.AMOUNT_DECIMALS), unit: unit, name: name, section: section };
+      const stored = roundTo(amount, LIMITS.AMOUNT_DECIMALS);
+      // [DECISION] An amount too large to round safely is treated like no amount: a plain name with amount null.
+      if (!isFinite(stored)) return plain();
+      return { amount: stored, unit: unit, name: name, section: section };
     }
     /**
@@ -653,5 +679,5 @@
     // [ASSUME] Multipliers are rounded to 2 decimals after clamping, because the form allows two decimals.
     function clampMultiplier(value) {
-      const v = Number(value);
+      const v = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
       if (!isFinite(v)) return 1;
       const c = Math.max(LIMITS.MULT_MIN, Math.min(LIMITS.MULT_MAX, v));
@@ -667,19 +693,19 @@
     function normalizeRecipe(raw) {
       if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: MSG.titleRequired };
-      const title = String(raw.title === undefined || raw.title === null ? "" : raw.title).trim().replace(/\s+/g, " ");
+      const title = safeStr(raw.title).trim().replace(/\s+/g, " ");
       if (!title) return { ok: false, error: MSG.titleRequired };
       if (title.length > LIMITS.TITLE_MAX) return { ok: false, error: "Recipe titles can have at most 120 characters." };
-      const srvRaw = raw.servings === undefined || raw.servings === null || raw.servings === "" ? NaN : Number(raw.servings);
+      const srvRaw = typeof raw.servings === "number" || (typeof raw.servings === "string" && raw.servings !== "") ? Number(raw.servings) : NaN;
       if (!Number.isInteger(srvRaw) || srvRaw < LIMITS.SERVINGS_MIN || srvRaw > LIMITS.SERVINGS_MAX) {
         return { ok: false, error: MSG.servingsBad };
       }
       let lines = [];
-      if (Array.isArray(raw.ingredients)) lines = raw.ingredients.map((x) => String(x === undefined || x === null ? "" : x));
+      if (Array.isArray(raw.ingredients)) lines = raw.ingredients.map((x) => safeStr(x));
       else if (typeof raw.ingredients === "string") lines = raw.ingredients.split(/\r?\n/);
       lines = lines.map((s) => s.trim().replace(/\s+/g, " ")).filter((s) => s.length > 0);
       // [LIMIT]
       if (lines.length > LIMITS.INGREDIENTS_MAX) return { ok: false, error: MSG.tooManyIngredients };
-      const sectionKey = String(raw.section || "").toLowerCase();
-      const section = SECTION_NAMES[sectionKey] ? sectionKey : "other";
+      const sectionKey = safeStr(raw.section).toLowerCase();
+      const section = isSection(sectionKey) ? sectionKey : "other";
       const id = typeof raw.id === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(raw.id) ? raw.id : "";
       const recipe = {
@@ -688,7 +714,7 @@
         servings: srvRaw,
         section: section,
-        tags: String(raw.tags === undefined || raw.tags === null ? "" : raw.tags).trim().slice(0, LIMITS.TAGS_MAX),
-        notes: String(raw.notes === undefined || raw.notes === null ? "" : raw.notes).slice(0, LIMITS.NOTES_MAX),
-        steps: String(raw.steps === undefined || raw.steps === null ? "" : raw.steps).slice(0, LIMITS.STEPS_MAX),
+        tags: safeStr(raw.tags).trim().slice(0, LIMITS.TAGS_MAX),
+        notes: safeStr(raw.notes).slice(0, LIMITS.NOTES_MAX),
+        steps: safeStr(raw.steps).slice(0, LIMITS.STEPS_MAX),
         ingredients: lines
       };
@@ -707,8 +733,8 @@
      */
     function buildGroceryList(weekPlan, recipes, extras, checked) {
-      const byId = {};
+      const byId = Object.create(null);
       (recipes || []).forEach(function (r) { if (r && r.id) byId[r.id] = r; });
-      const merged = {};
-      const unitsBy = {};
+      const merged = Object.create(null);
+      const unitsBy = Object.create(null);
       const plan = weekPlan && typeof weekPlan === "object" ? weekPlan : {};
       Object.keys(plan).forEach(function (slot) {
@@ -728,7 +754,12 @@
             const key = nl + "|" + ing.unit;
             const add = ing.amount === null ? null : roundTo(ing.amount * mult, LIMITS.AMOUNT_DECIMALS);
-            if (!merged[key]) merged[key] = { amount: null, unit: ing.unit, name: ing.name, nameLower: nl, section: sec };
+            if (!merged[key]) merged[key] = { amount: null, unit: ing.unit, name: ing.name, nameLower: nl, section: sec, overflow: false };
             const m = merged[key];
-            if (add !== null) m.amount = roundTo((m.amount === null ? 0 : m.amount) + add, LIMITS.AMOUNT_DECIMALS);
+            if (add !== null && !m.overflow) {
+              const sum = roundTo((m.amount === null ? 0 : m.amount) + add, LIMITS.AMOUNT_DECIMALS);
+              // [DECISION] A total too large to hold (not finite) is shown as a plain name with no amount.
+              if (isFinite(add) && isFinite(sum)) m.amount = sum;
+              else { m.amount = null; m.overflow = true; }
+            }
             if (!unitsBy[nl]) unitsBy[nl] = [];
             if (unitsBy[nl].indexOf(ing.unit) === -1) unitsBy[nl].push(ing.unit);
@@ -748,5 +779,5 @@
         items.push({
           id: "plan:" + key, name: m.name, nameLower: m.nameLower, amount: m.amount, unit: m.unit,
-          section: SECTION_NAMES[m.section] ? m.section : "other", note: note,
+          section: isSection(m.section) ? m.section : "other", note: note,
           text: ingredientText({ amount: m.amount, unit: m.unit, name: m.name }),
           checked: !!(checked && checked["plan:" + key])
@@ -758,5 +789,5 @@
         items.push({
           id: id, name: ex.name, nameLower: String(ex.name).toLowerCase(), amount: null, unit: "",
-          section: SECTION_NAMES[ex.section] ? ex.section : "other", note: "", text: ex.name,
+          section: isSection(ex.section) ? ex.section : "other", note: "", text: ex.name,
           checked: !!(checked && checked[id])
         });
@@ -843,5 +874,5 @@
      */
     function planToText(weekPlan, recipes, meals, weekStart) {
-      const byId = {};
+      const byId = Object.create(null);
       (recipes || []).forEach(function (r) { if (r && r.id) byId[r.id] = r; });
       const slots = Array.isArray(meals) && meals.length ? meals : DEFAULT_MEALS;
@@ -909,5 +940,5 @@
       if (!data || typeof data !== "object" || Array.isArray(data) || data.app !== BACKUP_APP) return { ok: false, error: MSG.badBackup };
       const recipes = [];
-      const seenIds = {};
+      const seenIds = Object.create(null);
       let idCounter = 1;
       const rawRecipes = Array.isArray(data.recipes) ? data.recipes : [];
@@ -925,8 +956,8 @@
       let meals = [];
       if (Array.isArray(data.meals)) {
-        const seen = {};
+        const seen = Object.create(null);
         data.meals.forEach(function (m) {
           if (meals.length >= LIMITS.SLOTS_MAX) return;
-          const s = String(m === undefined || m === null ? "" : m).trim().slice(0, LIMITS.SLOT_NAME_MAX);
+          const s = safeStr(m).trim().slice(0, LIMITS.SLOT_NAME_MAX);
           if (!s || seen[s.toLowerCase()]) return;
           seen[s.toLowerCase()] = true;
@@ -937,5 +968,5 @@
       let weekStart = typeof data.weekStart === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.weekStart) ? addDays(data.weekStart, 0) : "";
       if (!weekStart) weekStart = fallbackWeek || "";
-      const plan = {};
+      const plan = Object.create(null);
       const rawPlan = data.plan && typeof data.plan === "object" && !Array.isArray(data.plan) ? data.plan : {};
       meals.forEach(function (slot) {
@@ -944,5 +975,5 @@
         for (let d = 0; d < 7; d++) {
           const cell = rowRaw[d];
-          if (cell && typeof cell === "object" && !Array.isArray(cell) && seenIds[cell.recipeId]) {
+          if (cell && typeof cell === "object" && !Array.isArray(cell) && typeof cell.recipeId === "string" && seenIds[cell.recipeId]) {
             row.push({ recipeId: cell.recipeId, mult: clampMultiplier(cell.mult === undefined ? 1 : cell.mult) });
           } else {
@@ -953,15 +984,15 @@
       });
       const extras = [];
-      const seenExtra = {};
+      const seenExtra = Object.create(null);
       let exCounter = 1;
       (Array.isArray(data.extras) ? data.extras : []).forEach(function (ex) {
         if (extras.length >= LIMITS.EXTRA_MAX || !ex || typeof ex !== "object") return;
-        const name = String(ex.name === undefined || ex.name === null ? "" : ex.name).trim().slice(0, LIMITS.EXTRA_NAME_MAX);
+        const name = safeStr(ex.name).trim().slice(0, LIMITS.EXTRA_NAME_MAX);
         if (!name) return;
         let id = typeof ex.id === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(ex.id) ? ex.id : "";
         if (!id || seenExtra[id]) { do { id = "e" + exCounter++; } while (seenExtra[id]); }
         seenExtra[id] = true;
-        const secKey = String(ex.section || "").toLowerCase();
-        extras.push({ id: id, name: name, section: SECTION_NAMES[secKey] ? secKey : "other" });
+        const secKey = safeStr(ex.section).toLowerCase();
+        extras.push({ id: id, name: name, section: isSection(secKey) ? secKey : "other" });
       });
       const checked = {};
```
