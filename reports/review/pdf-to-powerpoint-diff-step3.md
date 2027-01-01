# pdf-to-powerpoint source diff (step3)
Only src/pdf-to-powerpoint.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-to-powerpoint.html
+++ after/src/pdf-to-powerpoint.html
@@ -583,5 +583,5 @@
      * @param {string} input - range text such as "1-5,8".
      * @param {number} total - page count of the PDF (>= 1).
-     * @returns {{ok:boolean,pages?:number[],error?:string}} Returns {ok:false,error} on bad input (never throws).
+     * @returns {{ok:boolean,pages?:number[],count?:number,error?:string}} Returns {ok:false,error} on bad input (never throws); pages holds at most 101 entries, count is the true unique total.
      * EDGE: empty text, an empty part ("1,,3"), non-numeric text, page 0, a reversed range, a page past the last page, duplicates.
      * WHY: build-spec parsePageRange; duplicates collapse and the list is sorted ascending.
@@ -590,6 +590,6 @@
       const text = typeof input === "string" ? input.trim() : "";
       if (!text) return { ok: false, error: MSG.noPageRange };
-      const seen = {};
-      const pages = [];
+      // [FIX S2-2/L3-2] keep intervals only and list at most MAX_PAGES + 1 pages, so a huge range never allocates a huge array.
+      const spans = [];
       const parts = text.split(",");
       for (let i = 0; i < parts.length; i++) {
@@ -601,5 +601,5 @@
           if (n === 0) return { ok: false, error: MSG.zeroPage };
           if (n > total) return { ok: false, error: fill(MSG.pastLast, { n: n, total: total }) };
-          if (!seen[n]) { seen[n] = true; pages.push(n); }
+          spans.push([n, n]);
           continue;
         }
@@ -611,10 +611,20 @@
         if (a > b) return { ok: false, error: MSG.reverseRange };
         if (b > total) return { ok: false, error: fill(MSG.pastLast, { n: b, total: total }) };
-        for (let p = a; p <= b; p++) {
-          if (!seen[p]) { seen[p] = true; pages.push(p); }
-        }
-      }
-      pages.sort(function (x, y) { return x - y; });
-      return { ok: true, pages: pages };
+        spans.push([a, b]);
+      }
+      spans.sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; });
+      const pages = [];
+      let count = 0;
+      let next = 1;
+      const listMax = LIMITS.MAX_PAGES + 1;
+      for (let i = 0; i < spans.length; i++) {
+        const from = Math.max(spans[i][0], next);
+        const to = spans[i][1];
+        if (from > to) continue;
+        count += to - from + 1;
+        for (let p = from; p <= to && pages.length < listMax; p++) pages.push(p);
+        next = to + 1;
+      }
+      return { ok: true, pages: pages, count: count };
     }
 
@@ -768,5 +778,14 @@
       t = t.replace(/\u00a0/g, " ");
       t = t.replace(/\t+/g, " ");
-      t = t.replace(/[ ]*\n[ ]*/g, "\n");
+      // [FIX S2-1] linear pass: strip spaces next to each newline without a backtracking regex.
+      const lines = t.split("\n");
+      for (let i = 0; i < lines.length; i++) {
+        let s = 0;
+        let e = lines[i].length;
+        if (i > 0) { while (s < e && lines[i].charCodeAt(s) === 32) s++; }
+        if (i < lines.length - 1) { while (e > s && lines[i].charCodeAt(e - 1) === 32) e--; }
+        lines[i] = lines[i].slice(s, e);
+      }
+      t = lines.join("\n");
       t = t.replace(/\n{3,}/g, "\n\n");
       return t.trim();
@@ -1013,4 +1032,11 @@
         if (!file) return;
         const gen = ++state.gen;
+        // [FIX L3-1/S2-3] a new file during a conversion ends that run here: its finally is skipped because gen changed.
+        if (state.converting) {
+          state.cancel = true;
+          if (state.renderTask) { try { state.renderTask.cancel(); } catch (err) { /* already done */ } }
+          state.converting = false;
+          els.cancelBtn.disabled = true;
+        }
         await closeDoc();
         if (gen !== state.gen) return;
@@ -1109,5 +1135,5 @@
         const r = parsePageRange(els.pageRange.value, total);
         if (!r.ok) return r;
-        return { ok: true, pages: r.pages, count: r.pages.length };
+        return { ok: true, pages: r.pages, count: r.count };
       }
 
```
