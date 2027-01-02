# bingo-card-maker source diff (step3)
Only src/bingo-card-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/bingo-card-maker.html
+++ after/src/bingo-card-maker.html
@@ -813,22 +813,32 @@
     }
     /**
-     * Check that saved cards match the settings shape (count, grid size, FREE cell rules, non-empty text cells).
+     * Check that saved cards match the settings shape (count, grid size, FREE cell rules, cells taken from the entry list, no repeats inside a card).
      * @param {Array} cards - candidate card list.
      * @param {object} settings - normalised settings.
+     * @param {string[]} entries - validated entry list the cells must come from.
      * @returns {boolean} true when every card is usable as-is.
-     * EDGE: wrong length, non-string cell, FREE in wrong place (or missing when free center is on) returns false.
-     * WHY: a loaded file must not inject malformed cells into layout.
-     */
-    function validCardShape(cards, settings) {
+     * EDGE: wrong length, non-string cell, cell not in entries (so over 60 chars is impossible), repeated cell, FREE in wrong place (or missing when free center is on) returns false.
+     * WHY: a loaded file must not inject malformed or huge cells into layout, preview or PDF.
+     */
+    function validCardShape(cards, settings, entries) {
       if (!Array.isArray(cards) || cards.length !== settings.cardCount) return false;
       const size = settings.grid * settings.grid;
       const mid = cardCenterIndex(settings.grid);
+      const allowed = Object.create(null);
+      const list = Array.isArray(entries) ? entries : [];
+      for (let e = 0; e < list.length; e++) allowed[list[e]] = true;
       for (let c = 0; c < cards.length; c++) {
         const cells = cards[c];
         if (!Array.isArray(cells) || cells.length !== size) return false;
+        const used = Object.create(null);
         for (let i = 0; i < size; i++) {
-          if (typeof cells[i] !== "string" || !cells[i].trim()) return false;
-          if (i === mid && settings.freeCenter && cells[i] !== FREE_TOKEN) return false;
-          if (!settings.freeCenter && cells[i] === FREE_TOKEN) return false;
+          const cell = cells[i];
+          if (typeof cell !== "string") return false;
+          if (settings.freeCenter && i === mid) {
+            if (cell !== FREE_TOKEN) return false;
+            continue;
+          }
+          if (cell.length > LIMITS.ENTRY_LEN || !allowed[cell] || used[cell]) return false;
+          used[cell] = true;
         }
       }
@@ -872,5 +882,5 @@
       if (!v.ok) return { ok: false, error: fmt(MSG.badSettings, { reason: v.error }) };
       const s = v.settings;
-      let cards = validCardShape(obj.cards, s) ? obj.cards : null;
+      let cards = validCardShape(obj.cards, s, v.entries) ? obj.cards : null;
       let callList = validCallList(obj.callList, v.entries) ? obj.callList.slice() : null;
       if (!cards) {
```
