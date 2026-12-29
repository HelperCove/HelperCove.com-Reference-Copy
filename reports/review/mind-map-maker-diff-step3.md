# mind-map-maker source diff (step3)
Only src/mind-map-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/mind-map-maker.html
+++ after/src/mind-map-maker.html
@@ -374,4 +374,5 @@
       addedChild: "Child node added. Use Rename or F2 to type a name.",
       addedSibling: "Sibling node added.",
+      depthLimit: "This map has reached the " + MAX_DEPTH + "-level limit. Add a sibling instead of a child.",
       nodeLimit: "This map has reached the " + MAX_NODES + "-node limit. Delete a node before adding more.",
       rootNoDelete: "The central topic cannot be deleted. Select a branch first.",
@@ -589,5 +590,5 @@
      * @param {string} parentId - parent node id.
      * @param {object} [opts] - optional text, color and id.
-     * @returns {object|null} the new node, {limit:true} at the node cap, or null when parent is missing.
+     * @returns {object|null} the new node, {limit:true} at the node cap, {limit:true,depth:true} at the level cap, or null when parent is missing.
      * EDGE: adding under the root picks the next free branch color and the large font.
      * WHY: one function keeps the node shape and caps the same for all callers.
@@ -598,4 +599,7 @@
       if (!parent) return null;
       if (countNodes(root) >= MAX_NODES) return { limit: true };
+      let parentDepth = 0;
+      for (let p = findParent(root, parent.id); p; p = findParent(root, p.id)) parentDepth += 1;
+      if (parentDepth + 1 > MAX_DEPTH) return { limit: true, depth: true };
       const isRoot = parent.id === root.id;
       const node = {
@@ -1811,11 +1815,12 @@
     // [SEC:node-actions]
     /**
-     * Tell the user the node cap was reached.
+     * Tell the user the node cap or the depth cap was reached.
+     * @param {string} [kind] - "depth" for the level cap, otherwise the node cap.
      * @returns {void}
      * EDGE: none.
      * WHY: add child and add sibling share one cap message.
      */
-    function announceLimit() {
-      setStatus(MSG.nodeLimit, "warn");
+    function announceLimit(kind) {
+      setStatus(kind === "depth" ? MSG.depthLimit : MSG.nodeLimit, "warn");
     }
 
@@ -1834,5 +1839,5 @@
         state.undoStack.pop();
         updateHistoryButtons();
-        if (result && result.limit) announceLimit();
+        if (result && result.limit) announceLimit(result.depth ? "depth" : "");
         return;
       }
```
