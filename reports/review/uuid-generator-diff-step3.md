# uuid-generator source diff (step3)
Only src/uuid-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/uuid-generator.html
+++ after/src/uuid-generator.html
@@ -291,5 +291,10 @@
       noteV7: "UUID v7 is sortable by creation time (48-bit Unix ms prefix). Newer IDs sort after older ones in databases. IDs were generated locally; they are not stored or sent.",
       noteV4: "UUID v4 is random. Each ID came from your browser's cryptographic random generator. Generated IDs are not stored or sent.",
-      copyRow: (n) => `Copy UUID ${n}`
+      copyRow: (n) => `Copy UUID ${n}`,
+      copyLabel: "Copy",
+      themeToLight: "Switch to light theme",
+      themeToDark: "Switch to dark theme",
+      themeBtnLight: "Light",
+      themeBtnDark: "Dark"
     };
 
@@ -608,5 +613,5 @@
         const li = document.createElement("li");
         li.appendChild(node("code", "", value));
-        const btn = node("button", "", "Copy");
+        const btn = node("button", "", MSG.copyLabel);
         btn.type = "button";
         btn.setAttribute("aria-label", MSG.copyRow(i + 1));
@@ -779,6 +784,6 @@
     function applyTheme(theme) {
       document.documentElement.dataset.theme = theme;
-      document.getElementById("themeBtn").setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
-      document.getElementById("themeLabel").textContent = theme === "dark" ? "Light" : "Dark";
+      document.getElementById("themeBtn").setAttribute("aria-label", theme === "dark" ? MSG.themeToLight : MSG.themeToDark);
+      document.getElementById("themeLabel").textContent = theme === "dark" ? MSG.themeBtnLight : MSG.themeBtnDark;
     }
 
```
