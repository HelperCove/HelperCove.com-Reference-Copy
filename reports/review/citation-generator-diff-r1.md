# citation-generator source diff (r1)
Only src/citation-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/citation-generator.html
+++ after/src/citation-generator.html
@@ -412,8 +412,8 @@
     volume: normText(src.volume), issue: normText(src.issue), pages: normText(src.pages),
     publisher: normText(src.publisher), place: normText(src.place),
-    year: normText(src.year).slice(0, 12), month: normText(src.month).slice(0, 12), day: normText(src.day).slice(0, 12),
+    year: normText(src.year), month: normText(src.month), day: normText(src.day),
     url: normText(src.url), doi: normText(src.doi),
     noDate: src.noDate === true || src.noDate === "on",
-    accYear: normText(src.accYear).slice(0, 12), accMonth: normText(src.accMonth).slice(0, 12), accDay: normText(src.accDay).slice(0, 12)
+    accYear: normText(src.accYear), accMonth: normText(src.accMonth), accDay: normText(src.accDay)
   };
 }
@@ -429,6 +429,6 @@
   const t = String(value === null || value === undefined ? "" : value).trim();
   if (!/^\d+$/.test(t)) return 0;
-  const n = parseInt(t, 10);
-  return (n >= 1 && n <= 12) ? n : 0;
+  const n = Number(t);
+  return (isFinite(n) && n >= 1 && n <= 12) ? n : 0;
 }
 
@@ -443,6 +443,6 @@
   const t = String(value === null || value === undefined ? "" : value).trim();
   if (!/^\d+$/.test(t)) return 0;
-  const n = parseInt(t, 10);
-  return (n >= 1 && n <= 31) ? n : 0;
+  const n = Number(t);
+  return (isFinite(n) && n >= 1 && n <= 31) ? n : 0;
 }
 
@@ -1994,4 +1994,18 @@
         }
         kind.input.addEventListener("change", function () { syncKind(); inputChanged(); });
+        let lastRole = role.input.value;
+        role.input.addEventListener("change", function () {
+          if (lastRole === "author" && role.input.value !== "author") {
+            const others = Array.prototype.slice.call($("contribList").querySelectorAll(".contrib-row")).filter(function (r) {
+              return r !== row && r._parts && r._parts.role.value === "author";
+            });
+            if (!others.length) {
+              role.input.value = "author";
+              status(MSG.lastAuthor, "err");
+              return;
+            }
+          }
+          lastRole = role.input.value;
+        });
         row._parts = { role: role.input, kind: kind.input, first: first.input, middle: middle.input, last: last.input, suffix: suffix.input, org: org.input };
         syncKind();
```
